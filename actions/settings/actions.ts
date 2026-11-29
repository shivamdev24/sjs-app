"use server";

import "server-only";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import prisma from "@/lib/prisma";
import {
  getCurrentUser,
  destroySession,
  SESSION_COOKIE,
} from "@/lib/auth/session";
import { enforceRateLimit } from "@/lib/auth/rate-limit";

export type PasswordActionState = {
  success: boolean;
  message: string;
  fieldErrors?: {
    currentPassword?: string[];
    newPassword?: string[];
    confirmPassword?: string[];
  };
};

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: z
      .string()
      .min(8, "Password must contain at least 8 characters.")
      .max(128, "Password is too long."),
    confirmPassword: z.string().min(1, "Confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "Choose a password different from your current password.",
    path: ["newPassword"],
  });

export async function changePasswordAction(
  _previousState: PasswordActionState,
  formData: FormData,
): Promise<PasswordActionState> {
  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
    };
  }

  const parsed = passwordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const limit = await enforceRateLimit(
      `change-password:${user.id}`,
      5,
      15 * 60,
    );

    if (!limit.allowed) {
      return {
        success: false,
        message: "Too many attempts. Please try again later.",
      };
    }

    const account = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        passwordHash: true,
        isActive: true,
      },
    });

    if (!account || !account.isActive) {
      return {
        success: false,
        message: "Your account is unavailable.",
      };
    }

    const validPassword = await bcrypt.compare(
      parsed.data.currentPassword,
      account.passwordHash,
    );

    if (!validPassword) {
      return {
        success: false,
        message: "Your current password is incorrect.",
        fieldErrors: {
          currentPassword: ["Current password is incorrect."],
        },
      };
    }

    const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
    const passwordHash = await bcrypt.hash(
      parsed.data.newPassword,
      Math.min(14, Math.max(10, rounds)),
    );

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    return {
      success: true,
      message: "Your password has been changed successfully.",
    };
  } catch (error) {
    console.error("Password change failed:", error);

    return {
      success: false,
      message: "Unable to change your password. Please try again.",
    };
  }
}

export async function settingsLogoutAction(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await destroySession(token);
  }

  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}
