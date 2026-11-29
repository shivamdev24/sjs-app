import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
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

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token || token.length > 256) {
    return null;
  }

  try {
    // Look up the session in Redis.
    const userId = await redis.get(`auth:session:${digest(token)}`);

    if (!userId) {
      return null;
    }

    // Read current user details from Prisma.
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

    if (!user || !user.isActive) {
      await destroySession(token);
      return null;
    }

    return user;
  } catch (error) {
    console.error(
      "Current-user verification failed:",
      error instanceof Error ? error.message : "Unknown error",
    );

    return null;
  }
}

function digest(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  const key = `auth:session:${digest(token)}`;
  const result = await redis.set(key, userId, "EX", SESSION_TTL_SECONDS, "NX");
  console.log("redis result", result);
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
