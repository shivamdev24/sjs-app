"use server";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const PROFILE_PATH = "/dashboard/profile";

async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

// Get authenticated user
export async function getProfile() {
  return await requireUser();
}

// Update personal information
export async function updatePersonalInformation(formData: FormData) {
  const user = await requireUser();

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!name || name.length > 100) {
    throw new Error("Please enter a valid name.");
  }

  if (phone.length > 20) {
    throw new Error("Phone number is too long.");
  }

  await prisma.userProfile.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      name,
      phone: phone || null,
    },
    update: {
      name,
      phone: phone || null,
    },
  });

  revalidatePath(PROFILE_PATH);
  redirect(PROFILE_PATH);
}

// Update profile address
export async function updateProfileAddress(formData: FormData) {
  const user = await requireUser();

  const city = String(formData.get("city") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const postalCode = String(formData.get("postalCode") ?? "").trim();

  const existingProfile = await prisma.userProfile.findUnique({
    where: { userId: user.id },
    select: { id: true },
  });

  const addressData = {
    city: city || null,
    state: state || null,
    country: country || null,
    postalCode: postalCode || null,
  };

  if (existingProfile) {
    await prisma.userProfile.update({
      where: { userId: user.id },
      data: addressData,
    });
  } else {
    const account = await prisma.user.findUnique({
      where: { id: user.id },
      select: { username: true },
    });

    await prisma.userProfile.create({
      data: {
        userId: user.id,
        name: account?.username || "User",
        ...addressData,
      },
    });
  }

  revalidatePath(PROFILE_PATH);
  redirect(PROFILE_PATH);
}
