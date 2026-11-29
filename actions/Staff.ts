"use server";

import "server-only";

import bcrypt from "bcryptjs";
import { encryptStaffPassword } from "@/lib/security/staff-password";
import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { Role } from "@/generated/prisma/client";

type ActionResult = {
  success: boolean;
  message: string;
  code?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  temporaryPassword?: string;
};

type StaffRole = "STAFF" | "ADMIN";

async function getAuthorizedUser() {
  const user = await getCurrentUser();

  if (!user || !user.isActive) {
    return null;
  }

  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    return null;
  }

  return user;
}

function canManageRole(actorRole: Role, targetRole: Role): boolean {
  if (targetRole === Role.SUPER_ADMIN) {
    return false;
  }

  if (actorRole === Role.SUPER_ADMIN) {
    return targetRole === Role.ADMIN || targetRole === Role.STAFF;
  }

  return actorRole === Role.ADMIN && targetRole === Role.STAFF;
}

function getAssignableRole(
  actorRole: Role,
  requestedRole: StaffRole,
): Role | null {
  if (requestedRole === "STAFF") {
    return Role.STAFF;
  }

  if (requestedRole === "ADMIN" && actorRole === Role.SUPER_ADMIN) {
    return Role.ADMIN;
  }

  return null;
}

function generateTemporaryPassword() {
  const digits = randomInt(100000, 999999);

  return `SJSTeam${digits}`;
}

function revalidateStaffPaths(id?: string) {
  revalidatePath("/admin/staff");

  if (id) {
    revalidatePath(`/admin/staff/${id}/edit`);
  }
}

function getErrorResult(error: unknown): ActionResult {
  if (error instanceof Error && error.message === "EMAIL_EXISTS") {
    return {
      success: false,
      message: "An account with this email already exists.",
      code: "EMAIL_EXISTS",
    };
  }

  console.error("Staff action error:", error);

  return {
    success: false,
    message: "An unexpected error occurred.",
    code: "INTERNAL_ERROR",
  };
}

// ------------------------------------------------------
// CREATE STAFF
// ------------------------------------------------------

export async function createStaffAction(
  formData: FormData,
): Promise<ActionResult> {
  const actor = await getAuthorizedUser();

  if (!actor) {
    return {
      success: false,
      message: "You are not authorized to manage staff.",
      code: "FORBIDDEN",
    };
  }

  // Personal information
  const name = String(formData.get("name") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim();
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();

  // Address information
  const city = String(formData.get("city") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const postalCode = String(formData.get("postalCode") ?? "").trim();

  // Account settings
  const requestedRole = String(formData.get("role") ?? "STAFF") as StaffRole;

  const isActiveValue = String(formData.get("isActive") ?? "true");

  if (!name || name.length < 2 || name.length > 100) {
    return {
      success: false,
      message: "Full name must contain between 2 and 100 characters.",
      code: "VALIDATION_ERROR",
      fieldErrors: {
        name: ["Full name must contain between 2 and 100 characters."],
      },
    };
  }

  if (
    !username ||
    username.length < 2 ||
    username.length > 50 ||
    !/^[a-zA-Z0-9._-]+$/.test(username)
  ) {
    return {
      success: false,
      message: "Please enter a valid username.",
      code: "VALIDATION_ERROR",
      fieldErrors: {
        username: [
          "Username must be 2-50 characters and contain only letters, numbers, dots, underscores, or hyphens.",
        ],
      },
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
      code: "VALIDATION_ERROR",
      fieldErrors: {
        email: ["Please enter a valid email address."],
      },
    };
  }

  if (phone.length > 20 || postalCode.length > 20) {
    return {
      success: false,
      message: "Phone number or postal code is too long.",
      code: "VALIDATION_ERROR",
    };
  }

  if (!["true", "false"].includes(isActiveValue)) {
    return {
      success: false,
      message: "Invalid account status.",
      code: "VALIDATION_ERROR",
    };
  }

  const isActive = isActiveValue === "true";

  // Verify role assignment on the server.
  const role = getAssignableRole(actor.role, requestedRole);

  if (!role) {
    return {
      success: false,
      message: "You cannot assign this role.",
      code: "FORBIDDEN",
    };
  }

  try {
    // Check duplicate email or username.
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
      select: {
        email: true,
        username: true,
      },
    });

    if (existingUser) {
      const duplicateEmail = existingUser.email === email;

      return {
        success: false,
        message: duplicateEmail
          ? "An account with this email already exists."
          : "This username is already taken.",
        code: duplicateEmail ? "EMAIL_EXISTS" : "USERNAME_EXISTS",
      };
    }

    // Generate password securely on the server.
    const temporaryPassword = generateTemporaryPassword();

    const passwordEncrypted = encryptStaffPassword(temporaryPassword);

    const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);

    const passwordHash = await bcrypt.hash(
      temporaryPassword,
      Math.min(14, Math.max(10, rounds)),
    );

    // Create user and profile together.
    await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
        passwordEncrypted,
        role,
        isActive,

        // Email is not considered verified until verification succeeds.
        emailVerified: null,

        // Require password change after first login.
        mustChangePassword: true,

        profile: {
          create: {
            name,
            email,
            phone: phone || null,
            city: city || null,
            state: state || null,
            country: country || null,
            postalCode: postalCode || null,
          },
        },
      },
    });

    revalidateStaffPaths();

    return {
      success: true,
      message: "Staff account created successfully.",
      temporaryPassword,
    };
  } catch (error) {
    // Handle unique constraint conflicts, including concurrent requests.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "This email or username is already registered.",
        code: "DUPLICATE_ACCOUNT",
      };
    }

    return getErrorResult(error);
  }
}

// ------------------------------------------------------
// UPDATE STAFF
// ------------------------------------------------------

export async function updateStaffAction(
  formData: FormData,
): Promise<ActionResult> {
  const actor = await getAuthorizedUser();

  if (!actor) {
    return {
      success: false,
      message: "You are not authorized to manage staff.",
      code: "FORBIDDEN",
    };
  }

  // ------------------------------------
  // Extract and normalize form values
  // ------------------------------------

  const id = String(formData.get("id") ?? "").trim();

  const username = String(formData.get("username") ?? "").trim();

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  const phone = String(formData.get("phone") ?? "").trim();

  const requestedRole = String(formData.get("role") ?? "STAFF") as StaffRole;

  const isActiveValue = String(formData.get("isActive") ?? "true");
  const emailVerifiedValue = String(formData.get("emailVerified") ?? "false");
  const mustChangePasswordValue = String(
    formData.get("mustChangePassword") ?? "false",
  );

  const generatePassword = formData.get("generatePassword") === "true";

  const customPassword = String(formData.get("password") ?? "");

  // ------------------------------------
  // Validate input
  // ------------------------------------

  if (!id) {
    return {
      success: false,
      message: "Invalid staff account ID.",
      code: "VALIDATION_ERROR",
    };
  }

  if (
    username.length < 2 ||
    username.length > 50 ||
    !/^[a-zA-Z0-9._-]+$/.test(username)
  ) {
    return {
      success: false,
      message: "Please enter a valid username.",
      code: "VALIDATION_ERROR",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
      code: "VALIDATION_ERROR",
    };
  }

  if (phone.length > 20) {
    return {
      success: false,
      message: "Phone number cannot exceed 20 characters.",
      code: "VALIDATION_ERROR",
    };
  }

  if (
    !["true", "false"].includes(isActiveValue) ||
    !["true", "false"].includes(emailVerifiedValue) ||
    !["true", "false"].includes(mustChangePasswordValue)
  ) {
    return {
      success: false,
      message: "Invalid account settings.",
      code: "VALIDATION_ERROR",
    };
  }

  if (generatePassword && customPassword.length > 0) {
    return {
      success: false,
      message: "Choose either a generated or custom password.",
      code: "VALIDATION_ERROR",
    };
  }

  if (
    !generatePassword &&
    customPassword.length > 0 &&
    (customPassword.length < 8 || customPassword.length > 128)
  ) {
    return {
      success: false,
      message: "Password must contain between 8 and 128 characters.",
      code: "VALIDATION_ERROR",
    };
  }

  // ------------------------------------
  // Resolve role permissions
  // ------------------------------------

  const newRole = getAssignableRole(actor.role, requestedRole);

  if (!newRole) {
    return {
      success: false,
      message: "You cannot assign this role.",
      code: "FORBIDDEN",
    };
  }

  const isActive = isActiveValue === "true";
  const emailVerified = emailVerifiedValue === "true";
  const mustChangePassword = mustChangePasswordValue === "true";

  try {
    // ------------------------------------
    // Find target account
    // ------------------------------------

    const target = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        role: true,
      },
    });

    if (!target) {
      return {
        success: false,
        message: "Staff account not found.",
        code: "NOT_FOUND",
      };
    }

    if (!canManageRole(actor.role, target.role)) {
      return {
        success: false,
        message: "You cannot manage this account.",
        code: "FORBIDDEN",
      };
    }

    if (actor.role === Role.ADMIN && newRole !== Role.STAFF) {
      return {
        success: false,
        message: "Only SUPER_ADMIN can assign ADMIN.",
        code: "FORBIDDEN",
      };
    }

    // ------------------------------------
    // Check duplicate email and username
    // ------------------------------------

    const duplicate = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
        NOT: { id },
      },
      select: {
        email: true,
        username: true,
      },
    });

    if (duplicate) {
      if (duplicate.email === email) {
        return {
          success: false,
          message: "An account with this email already exists.",
          code: "EMAIL_EXISTS",
        };
      }

      return {
        success: false,
        message: "This username is already taken.",
        code: "USERNAME_EXISTS",
      };
    }

    // ------------------------------------
    // Handle password
    // ------------------------------------

    const temporaryPassword = generatePassword
      ? generateTemporaryPassword()
      : undefined;

    const passwordToUpdate = temporaryPassword ?? customPassword;

    let passwordData = {};

    if (passwordToUpdate) {
      const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);

      const passwordHash = await bcrypt.hash(
        passwordToUpdate,
        Math.min(14, Math.max(10, rounds)),
      );

      const passwordEncrypted = encryptStaffPassword(passwordToUpdate);

      passwordData = {
        passwordHash,
        passwordEncrypted,
        mustChangePassword: true,
      };
    }

    // ------------------------------------
    // Update account and profile
    // ------------------------------------

    await prisma.user.update({
      where: { id },

      data: {
        username,
        email,
        role: newRole,
        isActive,

        // Preserve the original verification date
        // when already verified.
        ...(emailVerified
          ? {
              emailVerified: new Date(),
            }
          : {
              emailVerified: null,
            }),

        // Password changes always require a new
        // password at the next login.
        ...passwordData,

        // Only apply the requested setting when
        // no password reset is taking place.
        ...(!passwordToUpdate ? { mustChangePassword } : {}),

        profile: {
          upsert: {
            create: {
              phone: phone || null,
            },
            update: {
              phone: phone || null,
            },
          },
        },
      },
    });

    // ------------------------------------
    // Revalidate cache
    // ------------------------------------

    revalidateStaffPaths(id);

    return {
      success: true,
      message: "Staff account updated successfully.",
      ...(temporaryPassword ? { temporaryPassword } : {}),
    };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "Email or username is already registered.",
        code: "DUPLICATE_ACCOUNT",
      };
    }

    return getErrorResult(error);
  }
}

// ------------------------------------------------------
// ACTIVATE / DEACTIVATE
// ------------------------------------------------------

export async function setStaffActiveAction(
  id: string,
  isActive: boolean,
): Promise<ActionResult> {
  const actor = await getAuthorizedUser();

  if (!actor) {
    return {
      success: false,
      message: "You are not authorized to manage staff.",
      code: "FORBIDDEN",
    };
  }

  if (!id?.trim() || typeof isActive !== "boolean") {
    return {
      success: false,
      message: "Invalid staff status request.",
      code: "VALIDATION_ERROR",
    };
  }

  try {
    const target = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        role: true,
      },
    });

    if (!target) {
      return {
        success: false,
        message: "Staff account not found.",
        code: "NOT_FOUND",
      };
    }

    if (!canManageRole(actor.role, target.role)) {
      return {
        success: false,
        message: "You cannot manage this account.",
        code: "FORBIDDEN",
      };
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { id },
        data: { isActive },
      }),

      ...(isActive
        ? []
        : [
            prisma.session.updateMany({
              where: {
                userId: id,
                revokedAt: null,
              },
              data: {
                revokedAt: new Date(),
              },
            }),
          ]),
    ]);

    revalidateStaffPaths(id);

    return {
      success: true,
      message: `Staff account ${
        isActive ? "activated" : "deactivated"
      } successfully.`,
    };
  } catch (error) {
    return getErrorResult(error);
  }
}

// ------------------------------------------------------
// HARD DELETE
// ------------------------------------------------------

// Reads a Prisma error code without instanceof
function getPrismaErrorCode(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code: unknown }).code;
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

export async function deleteStaffAction(id: string): Promise<ActionResult> {
  const actor = await getAuthorizedUser();

  if (!actor) {
    return {
      success: false,
      message: "You are not authorized to manage staff.",
      code: "FORBIDDEN",
    };
  }

  if (!id?.trim()) {
    return {
      success: false,
      message: "Invalid staff ID.",
      code: "VALIDATION_ERROR",
    };
  }

  try {
    const target = await prisma.user.findUnique({
      where: { id },
      select: { id: true, role: true },
    });

    if (!target) {
      return {
        success: false,
        message: "Staff account not found.",
        code: "NOT_FOUND",
      };
    }

    if (!canManageRole(actor.role, target.role)) {
      return {
        success: false,
        message: "You cannot manage this account.",
        code: "FORBIDDEN",
      };
    }

    // Sessions are deleted in the same transaction. If the user delete
    // fails (e.g. P2003), the session deletion is rolled back too.
    await prisma.$transaction([
      prisma.session.deleteMany({
        where: { userId: id },
      }),
      prisma.user.delete({
        where: { id },
      }),
    ]);

    revalidateStaffPaths(id);

    return {
      success: true,
      message: "Staff account deleted permanently.",
    };
  } catch (error) {
    const code = getPrismaErrorCode(error);

    // Record was removed between the lookup and the delete
    if (code === "P2025") {
      return {
        success: false,
        message: "Staff account not found.",
        code: "NOT_FOUND",
      };
    }

    // Other tables still reference this user (shifts, payroll, etc.)
    if (code === "P2003") {
      return {
        success: false,
        message:
          "This staff member has related records and can't be permanently deleted.",
        code: "HAS_RELATED_RECORDS",
      };
    }

    return getErrorResult(error);
  }
}
