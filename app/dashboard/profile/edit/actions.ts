"use server";

import "server-only";

import { z } from "zod";
import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

export type ProfileField =
  | "name"
  | "username"
  | "phone"
  | "city"
  | "state"
  | "country"
  | "postalCode";

export type ProfileActionState = {
  success: boolean;
  message: string;
  fieldErrors?: Partial<Record<ProfileField, string[]>>;
};

const optionalText = (max: number) =>
  z.string().trim().max(max, `Maximum ${max} characters allowed.`);

const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(100, "Name is too long."),

  username: optionalText(30),

  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long.")
    .refine(
      (value) => !value || /^[+()\d\s-]{7,20}$/.test(value),
      "Enter a valid phone number.",
    ),

  city: optionalText(80),
  state: optionalText(80),
  country: optionalText(80),
  postalCode: optionalText(15),
});

function emptyToNull(value: string): string | null {
  return value.trim() || null;
}

export async function updateProfileAction(
  _previousState: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
    };
  }

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    username: formData.get("username"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    state: formData.get("state"),
    country: formData.get("country"),
    postalCode: formData.get("postalCode"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;

  try {
    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: {
          username: emptyToNull(data.username),
        },
      }),

      prisma.userProfile.upsert({
        where: { userId: user.id },
        create: {
          userId: user.id,
          name: data.name,
          email: user.email,
          phone: emptyToNull(data.phone),
          city: emptyToNull(data.city),
          state: emptyToNull(data.state),
          country: emptyToNull(data.country),
          postalCode: emptyToNull(data.postalCode),
        },
        update: {
          name: data.name,
          email: user.email,
          phone: emptyToNull(data.phone),
          city: emptyToNull(data.city),
          state: emptyToNull(data.state),
          country: emptyToNull(data.country),
          postalCode: emptyToNull(data.postalCode),
        },
      }),
    ]);

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/profile");
    revalidatePath("/dashboard/profile/edit");
    revalidatePath("/dashboard/settings");

    return {
      success: true,
      message: "Your profile has been updated successfully.",
    };
  } catch (error) {
    console.error("Profile update failed:", error);

    return {
      success: false,
      message: "Unable to update your profile. Please try again.",
    };
  }
}
