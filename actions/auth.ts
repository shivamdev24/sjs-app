"use server";

import "server-only";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import {
  createSession,
  destroySession,
  SESSION_COOKIE,
  sessionCookieOptions,
  getCurrentUser,
} from "@/lib/auth/session";
import { enforceRateLimit } from "@/lib/auth/rate-limit";
import { loginSchema, registerSchema } from "@/lib/validation/auth";
import { redirect } from "next/navigation";

import { z } from "zod";
import { requestPasswordReset } from "@/services/password-reset-email.service";
import { resetPassword } from "@/services/password-reset.service";

/** Shape suitable for React's useActionState(). Never return hashes or session tokens. */
export type AuthActionState = {
  ok: boolean;
  message: string;
  fieldErrors?: { email?: string[]; password?: string[] };
};

const initialError: AuthActionState = {
  ok: false,
  message: "Please check the submitted details.",
};

function readCredentials(formData: FormData) {
  return {
    username: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };
}

function readRegisterInput(formData: FormData) {
  return {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };
}

/** Public action: new accounts always receive USER role; never accept a role from the form. */
export async function registerUserAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse(readRegisterInput(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the submitted details.",
      fieldErrors: parsed.error.flatten()
        .fieldErrors as AuthActionState["fieldErrors"],
    };
  }

  let stage = "rate limit";

  try {
    const limit = await enforceRateLimit(
      `register:${parsed.data.email}`,
      5,
      15 * 60,
    );

    if (!limit.allowed) {
      return {
        ok: false,
        message: "Too many attempts. Try again later.",
      };
    }

    stage = "password hashing";

    const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
    const passwordHash = await bcrypt.hash(
      parsed.data.password,
      Math.min(14, Math.max(10, rounds)),
    );

    stage = "database user creation";

    const user = await prisma.user.create({
      data: {
        email: parsed.data.email,
        passwordHash,
        role: "USER",
        isActive: true,
        profile: {
          create: {
            name: parsed.data.name,
            email: parsed.data.email,
          },
        },
      },
      select: { id: true },
    });

    stage = "session creation";

    const token = await createSession(user.id);

    stage = "session cookie";

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());

    return {
      ok: true,
      message: "Account created successfully.",
    };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        ok: false,
        message: "An account with this email already exists. Please log in.",
      };
    }

    console.log(`[Registration] Failed during ${stage}:`, error);

    return {
      ok: false,
      message: "Unable to complete registration right now.",
    };
  }
}

/**
 * Authenticated, ADMIN-only action: creates a STAFF account.
 * Role is hardcoded to "STAFF" — never read from client input.
 * Logs the new user in (sets a session cookie for the NEW account), per
 * current product decision; consider switching to a pending-invite flow
 * where the new user sets their own password instead.
 */
export async function createStaffAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const actor = await getCurrentUser();

  if (!actor || (actor.role !== "ADMIN" && actor.role !== "SUPER_ADMIN")) {
    return { ok: false, message: "Not authorized." };
  }

  const parsed = registerSchema.safeParse(readCredentials(formData));
  if (!parsed.success) {
    return {
      ...initialError,
      fieldErrors: parsed.error.flatten()
        .fieldErrors as AuthActionState["fieldErrors"],
    };
  }

  try {
    const limit = await enforceRateLimit(
      `create-staff:${actor.id}`,
      20,
      15 * 60,
    );
    if (!limit.allowed)
      return { ok: false, message: "Too many attempts. Try again later." };

    const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
    const passwordHash = await bcrypt.hash(
      parsed.data.password,
      Math.min(14, Math.max(10, rounds)),
    );
    const newUser = await prisma.user.create({
      data: {
        email: parsed.data.email,
        passwordHash,
        passwordEncrypted: parsed.data.password,
        role: "STAFF",
        isActive: true,
      },
      select: { id: true },
    });

    console.info(`Staff account ${newUser.id} created by admin ${actor.id}`);

    const token = await createSession(newUser.id);
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());
    return { ok: true, message: "Staff account created successfully." };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return { ok: false, message: "Unable to register with those details." };
    }
    console.error("Staff creation action failed:", error);
    return { ok: false, message: "Unable to complete registration right now." };
  }
}

/**
 * Authenticated, ADMIN-only action: creates another ADMIN account.
 * Role is hardcoded to "ADMIN" — never read from client input.
 * Same auto-login behavior and caveat as createStaffAction above.
 */
export async function createAdminAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const actor = await getCurrentUser();

  if (!actor || actor.role !== "SUPER_ADMIN") {
    return { ok: false, message: "Not authorized." };
  }

  const parsed = registerSchema.safeParse(readCredentials(formData));
  if (!parsed.success) {
    return {
      ...initialError,
      fieldErrors: parsed.error.flatten()
        .fieldErrors as AuthActionState["fieldErrors"],
    };
  }

  try {
    const limit = await enforceRateLimit(
      `create-admin:${actor.id}`,
      20,
      15 * 60,
    );
    if (!limit.allowed)
      return { ok: false, message: "Too many attempts. Try again later." };

    const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
    const passwordHash = await bcrypt.hash(
      parsed.data.password,
      Math.min(14, Math.max(10, rounds)),
    );
    const newUser = await prisma.user.create({
      data: {
        email: parsed.data.email,
        passwordHash,
        passwordEncrypted: parsed.data.password,
        role: "ADMIN",
      },
      select: { id: true },
    });

    console.info(`Admin account ${newUser.id} created by admin ${actor.id}`);

    const token = await createSession(newUser.id);
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());
    return { ok: true, message: "Admin account created successfully." };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return { ok: false, message: "Unable to register with those details." };
    }
    console.error("Admin creation action failed:", error);
    return { ok: false, message: "Unable to complete registration right now." };
  }
}

/** Public action: identical error for unknown email, wrong password, and inactive accounts. */
// export async function loginAction(
//   _previousState: AuthActionState,
//   formData: FormData,
// ): Promise<AuthActionState> {
//   const parsed = loginSchema.safeParse(readCredentials(formData));
//   if (!parsed.success) {
//     return {
//       ok: false,
//       message: "Invalid email or password.",
//       fieldErrors: parsed.error.flatten()
//         .fieldErrors as AuthActionState["fieldErrors"],
//     };
//   }

//   try {
//     const limit = await enforceRateLimit(
//       `login:${parsed.data.email}`,
//       10,
//       15 * 60,
//     );
//     if (!limit.allowed)
//       return { ok: false, message: "Too many attempts. Try again later." };

//     const user = await prisma.user.findUnique({
//       where: { email: parsed.data.email },
//     });
//     const validPassword = user
//       ? await bcrypt.compare(parsed.data.password, user.passwordHash)
//       : false;

//     console.log("valiPass", validPassword);

//     if (!user || !validPassword || user.isActive !== true) {
//       return { ok: false, message: "Invalid email or password." };
//     }

//     // Rotate session on successful login. Remove any existing session cookie first.
//     const cookieStore = await cookies();

//     const oldToken = cookieStore.get(SESSION_COOKIE)?.value;

//     if (oldToken) await destroySession(oldToken);
//     const token = await createSession(user.id);
//     cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());
//     console.info("Login diagnostic:", {
//       userFound: Boolean(user),
//       isActive: user?.isActive,
//       emailVerified: Boolean(user?.emailVerified),
//       role: user?.role,
//       passwordValid: validPassword,
//     });
//     return { ok: false, message: "Unable to sign in right now." };
//   } catch {
//     console.error("Login action failed");
//     return { ok: false, message: "Unable to sign in right now." };
//   }
// }

export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse(readCredentials(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: "Invalid email or password.",
      fieldErrors: parsed.error.flatten()
        .fieldErrors as AuthActionState["fieldErrors"],
    };
  }

  let destination = "/dashboard";

  try {
    const { email, password } = parsed.data;

    const limit = await enforceRateLimit(`login:${email}`, 10, 15 * 60);

    if (!limit.allowed) {
      return {
        ok: false,
        message: "Too many attempts. Try again later.",
      };
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    const validPassword = user
      ? await bcrypt.compare(password, user.passwordHash)
      : false;

    console.info("Login diagnostic:", {
      userFound: Boolean(user),
      isActive: user?.isActive,
      emailVerified: Boolean(user?.emailVerified),
      role: user?.role,
      passwordValid: validPassword,
    });

    if (!user || !validPassword || user.isActive !== true) {
      return {
        ok: false,
        message: "Invalid email or password.",
      };
    }

    const cookieStore = await cookies();
    const oldToken = cookieStore.get(SESSION_COOKIE)?.value;

    if (oldToken) {
      await destroySession(oldToken);
    }

    const token = await createSession(user.id);

    cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());

    const callbackUrl = formData.get("callbackUrl");

    // Accept only safe, same-site relative paths.
    if (
      typeof callbackUrl === "string" &&
      callbackUrl.startsWith("/") &&
      !callbackUrl.startsWith("//") &&
      !callbackUrl.includes("\\")
    ) {
      destination = callbackUrl;
    } else if (["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role)) {
      destination = "/admin";
    }
  } catch (error) {
    console.error(
      "Login action failed:",
      error instanceof Error ? error.message : "Unknown error",
    );

    return {
      ok: false,
      message: "Unable to sign in right now.",
    };
  }

  // Keep redirect outside try/catch: Next.js redirect() throws internally.
  redirect(destination);
}

/** Authenticated action: revoke the server-side session before clearing its cookie. */
export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) await destroySession(token);
  cookieStore.delete(SESSION_COOKIE);
}

/** Example protected action pattern. Each business action must make its own authorization decision. */

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email address is too long.")
    .transform((value) => value.toLowerCase()),
});

export async function forgotPasswordAction(input: unknown) {
  const parsed = forgotPasswordSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid email address.",
    };
  }

  return requestPasswordReset(parsed.data.email);
}

// Add this below forgotPasswordAction.

export async function resetPasswordAction(input: unknown) {
  return resetPassword(input);
}

import { createEmailVerification } from "@/services/email-verification.service";
import { sendVerificationEmail } from "@/lib/email";

export async function resendVerificationAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = z
    .object({
      email: z
        .string()
        .trim()
        .email()
        .transform((value) => value.toLowerCase()),
    })
    .safeParse({
      email: formData.get("email"),
    });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Enter a valid email address.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email },
    select: {
      id: true,
      emailVerified: true,
      isActive: true,
    },
  });
  console.log("email user", user);

  // Use a generic response to avoid revealing account existence.
  const genericMessage =
    "If your account exists and needs verification, a verification email will be sent.";
  const genMessage = "USer is null.";

  if (!user) {
    return { ok: true, message: genMessage };
  }
  try {
    const verification = await createEmailVerification(user.id);

    console.log("verification", verification);
    const verifyemail = await sendVerificationEmail(
      verification.email,
      verification.verificationUrl,
    );
    console.log("verifyemail", verifyemail);

    if (!user || !user.isActive || user.emailVerified) {
      return { ok: true, message: genericMessage };
    }
  } catch (error) {
    console.error("Resending verification email failed:", error);

    return {
      ok: false,
      message:
        "Unable to send the verification email right now. Please try again later.",
    };
  }

  return { ok: true, message: genericMessage };
}
