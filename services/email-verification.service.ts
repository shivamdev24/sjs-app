import prisma from "@/lib/prisma";

import "server-only";

import { AuthTokenType } from "@/generated/prisma/client";
import { createAuthToken } from "@/lib/auth/token";

import { hashToken, TOKEN_PATTERN } from "@/lib/auth/token";

export async function createEmailVerification(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      emailVerified: true,
      isActive: true,
    },
  });

  if (!user || !user.isActive) {
    throw new Error("User not found or inactive.");
  }

  if (user.emailVerified) {
    throw new Error("Email is already verified.");
  }

  const { token, expiresAt } = await createAuthToken(
    user.id,
    AuthTokenType.EMAIL_VERIFICATION,
  );

  const appUrl = process.env.APP_URL;

  if (!appUrl) {
    throw new Error("APP_URL is not configured.");
  }

  const verificationUrl = new URL("/verify-email", appUrl);
  verificationUrl.searchParams.set("token", token);

  return {
    email: user.email,
    verificationUrl: verificationUrl.toString(),
    expiresAt,
  };
}
export type VerifyEmailResult =
  | { success: true }
  | { success: false; reason: "invalid" | "expired" | "inactive" };

const INVALID: VerifyEmailResult = { success: false, reason: "invalid" };

export async function verifyEmail(
  rawToken: string,
): Promise<VerifyEmailResult> {
  if (!TOKEN_PATTERN.test(rawToken)) return INVALID;

  const tokenHash = hashToken(rawToken);

  return prisma.$transaction(async (tx): Promise<VerifyEmailResult> => {
    const now = new Date();

    const authToken = await tx.authToken.findUnique({
      where: { tokenHash },
      select: {
        id: true,
        userId: true,
        type: true,
        expiresAt: true,
        usedAt: true,
      },
    });

    if (
      !authToken ||
      authToken.type !== AuthTokenType.EMAIL_VERIFICATION ||
      authToken.usedAt !== null
    ) {
      return INVALID;
    }

    if (authToken.expiresAt <= now) {
      return { success: false, reason: "expired" };
    }

    // Check the account before consuming the token, so a deactivated user's
    // link stays unused.
    const user = await tx.user.findUnique({
      where: { id: authToken.userId },
      select: { isActive: true, emailVerified: true },
    });
    if (!user) return INVALID;
    if (!user.isActive) return { success: false, reason: "inactive" };

    // Single-use guard. If two clicks race, the second update waits for the
    // row lock, then matches zero rows because usedAt is already set.
    const consumed = await tx.authToken.updateMany({
      where: { id: authToken.id, usedAt: null, expiresAt: { gt: now } },
      data: { usedAt: now },
    });
    if (consumed.count !== 1) return INVALID;

    // Already verified by an earlier link: treat this click as success.
    if (!user.emailVerified) {
      await tx.user.update({
        where: { id: authToken.userId },
        data: { emailVerified: now },
      });
    }

    return { success: true };
  });
}
