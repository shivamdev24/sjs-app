// "use server";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { revalidatePath } from "next/cache";
// import { redirect } from "next/navigation";

// const PROFILE_PATH = "/dashboard/profile";

// async function requireUser() {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   return user;
// }

// // Get authenticated user
// export async function getProfile() {
//   return await requireUser();
// }

// // Update personal information
// export async function updatePersonalInformation(formData: FormData) {
//   const user = await requireUser();

//   const name = String(formData.get("name") ?? "").trim();
//   const phone = String(formData.get("phone") ?? "").trim();

//   if (!name || name.length > 100) {
//     throw new Error("Please enter a valid name.");
//   }

//   if (phone.length > 20) {
//     throw new Error("Phone number is too long.");
//   }

//   await prisma.userProfile.upsert({
//     where: { userId: user.id },
//     create: {
//       userId: user.id,
//       name,
//       phone: phone || null,
//     },
//     update: {
//       name,
//       phone: phone || null,
//     },
//   });

//   revalidatePath(PROFILE_PATH);
//   redirect(PROFILE_PATH);
// }

// // Update profile address
// export async function updateProfileAddress(formData: FormData) {
//   const user = await requireUser();

//   const city = String(formData.get("city") ?? "").trim();
//   const state = String(formData.get("state") ?? "").trim();
//   const country = String(formData.get("country") ?? "").trim();
//   const postalCode = String(formData.get("postalCode") ?? "").trim();

//   const existingProfile = await prisma.userProfile.findUnique({
//     where: { userId: user.id },
//     select: { id: true },
//   });

//   const addressData = {
//     city: city || null,
//     state: state || null,
//     country: country || null,
//     postalCode: postalCode || null,
//   };

//   if (existingProfile) {
//     await prisma.userProfile.update({
//       where: { userId: user.id },
//       data: addressData,
//     });
//   } else {
//     const account = await prisma.user.findUnique({
//       where: { id: user.id },
//       select: { username: true },
//     });

//     await prisma.userProfile.create({
//       data: {
//         userId: user.id,
//         name: account?.username || "User",
//         ...addressData,
//       },
//     });
//   }

//   revalidatePath(PROFILE_PATH);
//   redirect(PROFILE_PATH);
// }

"use server";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { AddressType } from "@/generated/prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Role } from "@/generated/prisma/client";

const PROFILE_PATH = "/dashboard/profile";

function getProfilePath(role: Role) {
  return role === "USER" ? "/dashboard/profile" : "/admin/profile";
}

async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

async function ensureUserProfile(userId: string) {
  const account = await prisma.user.findUnique({
    where: { id: userId },
    select: { username: true },
  });

  return prisma.userProfile.upsert({
    where: { userId },
    create: {
      userId,
      name: account?.username || "User",
    },
    update: {},
    select: { id: true },
  });
}

function getAddressData(formData: FormData) {
  const type = String(formData.get("type") ?? "").trim();
  const line1 = String(formData.get("line1") ?? "").trim();
  const line2 = String(formData.get("line2") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const postalCode = String(formData.get("postalCode") ?? "").trim();

  if (!Object.values(AddressType).includes(type as AddressType)) {
    throw new Error("Please select a valid address type.");
  }

  if (!line1 || !city || !state || !country || !postalCode) {
    throw new Error("Please complete all required address fields.");
  }

  if (
    line1.length > 200 ||
    line2.length > 200 ||
    city.length > 100 ||
    state.length > 100 ||
    country.length > 100 ||
    postalCode.length > 20
  ) {
    throw new Error("One or more address fields are too long.");
  }

  return {
    type: type as AddressType,
    line1,
    line2: line2 || null,
    city,
    state,
    country,
    postalCode,
  };
}

// Get authenticated user
export async function getProfile() {
  return requireUser();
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

  const profilePath = getProfilePath(user.role);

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

  revalidatePath(profilePath);
  redirect(profilePath);
}

// Update default profile address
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

  const profilePath = getProfilePath(user.role);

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

  revalidatePath(profilePath);
  redirect(profilePath);
}

// Create a saved address
export async function createSavedAddress(formData: FormData) {
  const user = await requireUser();
  const profile = await ensureUserProfile(user.id);
  const addressData = getAddressData(formData);

  const profilePath = getProfilePath(user.role);
  await prisma.address.create({
    data: {
      userId: profile.id,
      ...addressData,
    },
  });

  revalidatePath(profilePath);
  redirect(profilePath);
}

// Update an existing saved address
export async function updateSavedAddress(formData: FormData) {
  const user = await requireUser();

  const addressId = String(formData.get("addressId") ?? "").trim();

  const profilePath = getProfilePath(user.role);

  if (!addressId) {
    throw new Error("Invalid address.");
  }

  const profile = await prisma.userProfile.findUnique({
    where: { userId: user.id },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("Profile not found.");
  }

  const existingAddress = await prisma.address.findFirst({
    where: {
      id: addressId,
      userId: profile.id,
    },
    select: { id: true },
  });

  if (!existingAddress) {
    throw new Error("Address not found or access denied.");
  }

  const addressData = getAddressData(formData);

  await prisma.address.update({
    where: { id: existingAddress.id },
    data: addressData,
  });

  revalidatePath(profilePath);
  redirect(profilePath);
}

// Delete a saved address
export async function deleteSavedAddress(formData: FormData) {
  const user = await requireUser();

  const addressId = String(formData.get("addressId") ?? "").trim();

  if (!addressId) {
    throw new Error("Invalid address.");
  }

  const profile = await prisma.userProfile.findUnique({
    where: { userId: user.id },
    select: { id: true },
  });

  const profilePath = getProfilePath(user.role);

  if (!profile) {
    throw new Error("Profile not found.");
  }

  const existingAddress = await prisma.address.findFirst({
    where: {
      id: addressId,
      userId: profile.id,
    },
    select: { id: true },
  });

  if (!existingAddress) {
    throw new Error("Address not found or access denied.");
  }

  await prisma.address.delete({
    where: { id: existingAddress.id },
  });

  revalidatePath(profilePath);
  redirect(profilePath);
}
