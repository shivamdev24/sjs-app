// import "server-only";
// import { createHash, randomBytes } from "node:crypto";
// import { cache } from "react";
// import { cookies } from "next/headers";
// import { redis } from "@/lib/redis/client";
// import prisma from "@/lib/prisma";
// import { Role } from "@/generated/prisma/client";
// import { redirect } from "next/navigation";

// export const SESSION_COOKIE = "astro_session";
// export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 28; // 28 days

// export type AuthUser = {
//   id: string;
//   username: string | null;
//   email: string;
//   role: Role;
//   isActive: boolean;
//   emailVerified: Date | null;
// };

// // Cookies are read inside the function, never at module scope. Module code
// // runs at build time and is shared across requests. cache() makes repeated
// // calls within one request share a single lookup.
// export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
//   const cookieStore = await cookies();
//   const token = cookieStore.get(SESSION_COOKIE)?.value;

//   if (!token || token.length > 256) return null;

//   const sessionKey = `auth:session:${digest(token)}`;

//   try {
//     const userId = await redis.get(sessionKey);
//     if (!userId) return null;

//     const user = await prisma.user.findUnique({
//       where: { id: userId },
//       select: {
//         id: true,
//         username: true,
//         email: true,
//         role: true,
//         isActive: true,
//         emailVerified: true,
//       },
//     });

//     // Deleted or deactivated accounts lose access. Revoke the session so it
//     // can't return if the account is reactivated later.
//     if (!user || !user.isActive) {
//       await redis.del(sessionKey);
//       return null;
//     }
//     if (!user.emailVerified) {
//       await redis.del(sessionKey);
//       console.log("User email not verified, redirecting to verify-email page");
//       redirect(`/verify-email?email=${encodeURIComponent(user.email)}`);
//     }

//     // Unverified users are returned so the guard can redirect them.
//     return user;
//   } catch (error) {
//     // Fail closed, but don't delete the session. A transient Redis or database
//     // outage shouldn't log everyone out.
//     console.error(
//       "Current-user verification failed:",
//       error instanceof Error ? error.message : "Unknown error",
//     );
//     return null;
//   }
// });

// function digest(token: string): string {
//   return createHash("sha256").update(token).digest("hex");
// }

// export async function createSession(userId: string): Promise<string> {
//   const token = randomBytes(32).toString("base64url");
//   const key = `auth:session:${digest(token)}`;
//   const result = await redis.set(key, userId, "EX", SESSION_TTL_SECONDS, "NX");

//   if (result !== "OK") {
//     throw new Error("Session token collision; please retry");
//   }
//   return token;
// }

// export async function destroySession(token: string): Promise<void> {
//   await redis.del(`auth:session:${digest(token)}`);
// }

// export function sessionCookieOptions() {
//   return {
//     httpOnly: true,
//     secure:
//       process.env.COOKIE_SECURE === "true" ||
//       process.env.NODE_ENV === "production",
//     sameSite: "lax" as const,
//     path: "/",
//     maxAge: SESSION_TTL_SECONDS,
//   };
// }

import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { redis } from "@/lib/redis/client";
import prisma from "@/lib/prisma";
import { Role } from "@/generated/prisma/client";

export const SESSION_COOKIE = "astro_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 28; // 28 days

export type AuthUser = {
  id: string;
  username: string | null;
  email: string;
  role: Role;
  isActive: boolean;
  emailVerified: Date | null;
};

export type SessionState =
  | { status: "anonymous" }
  | { status: "inactive" }
  | { status: "unverified"; user: AuthUser }
  | { status: "active"; user: AuthUser };

// Reports what the session is. It never redirects, so each caller decides what
// to do. Cookies are read inside the function, never at module scope.
export const getSessionState = cache(async (): Promise<SessionState> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token || token.length > 256) return { status: "anonymous" };

  const sessionKey = `auth:session:${digest(token)}`;

  try {
    const userId = await redis.get(sessionKey);
    if (!userId) return { status: "anonymous" };

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        isActive: true,
        emailVerified: true,
      },
    });

    // Deleted accounts are treated as logged out.
    if (!user) {
      await redis.del(sessionKey);
      return { status: "anonymous" };
    }

    // Revoke sessions for deactivated accounts so they can't return if the
    // account is reactivated later.
    if (!user.isActive) {
      await redis.del(sessionKey);
      return { status: "inactive" };
    }

    // Keep the session. It works again once the user verifies.
    if (!user.emailVerified) return { status: "unverified", user };

    return { status: "active", user };
  } catch (error) {
    // Fail closed, but keep the session. A transient outage shouldn't log
    // everyone out.
    console.error(
      "Session verification failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { status: "anonymous" };
  }
});

// Use in layouts and pages that require a verified, active user. redirect()
// runs outside any try/catch, so it isn't swallowed.
export const requireActiveUser = cache(async (): Promise<AuthUser> => {
  const state = await getSessionState();

  if (state.status === "active") return state.user;

  if (state.status === "unverified") {
    redirect(`/verify-email?email=${encodeURIComponent(state.user.email)}`);
  }

  if (state.status === "inactive") {
    redirect("/login?reason=inactive");
  }

  redirect("/login");
});

// Verified, active users only, without redirects. For components that just
// need to know whether someone is signed in.
export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  const state = await getSessionState();
  return state.status === "active" ? state.user : null;
});

function digest(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  const key = `auth:session:${digest(token)}`;
  const result = await redis.set(key, userId, "EX", SESSION_TTL_SECONDS, "NX");

  if (result !== "OK") {
    throw new Error("Session token collision; please retry");
  }
  return token;
}

export async function destroySession(token: string): Promise<void> {
  await redis.del(`auth:session:${digest(token)}`);
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure:
      process.env.COOKIE_SECURE === "true" ||
      process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
