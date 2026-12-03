// "use server";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { revalidatePath } from "next/cache";
// import { redirect } from "next/navigation";

// export async function saveMatrimonialProfile(formData: FormData) {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   const fullName = String(formData.get("fullName") || "").trim();
//   const gender = String(formData.get("gender") || "").trim();
//   const dateOfBirth = String(formData.get("dateOfBirth") || "");

//   if (!fullName || !gender || !dateOfBirth) {
//     throw new Error("Please complete all required fields.");
//   }

//   if (!["Male", "Female", "Other"].includes(gender)) {
//     throw new Error("Invalid gender selection.");
//   }

//   const dob = new Date(`${dateOfBirth}T00:00:00`);

//   if (
//     Number.isNaN(dob.getTime()) ||
//     dob >= new Date() ||
//     dob < new Date("1900-01-01")
//   ) {
//     throw new Error("Please enter a valid date of birth.");
//   }

//   const heightValue = String(formData.get("heightCm") || "");
//   const heightCm = heightValue ? Number(heightValue) : null;

//   if (
//     heightCm !== null &&
//     (!Number.isInteger(heightCm) || heightCm < 50 || heightCm > 250)
//   ) {
//     throw new Error("Please enter a valid height.");
//   }

//   const profileImage = String(formData.get("profileImage") || "").trim();

//   if (profileImage) {
//     try {
//       const url = new URL(profileImage);

//       if (!["http:", "https:"].includes(url.protocol)) {
//         throw new Error();
//       }
//     } catch {
//       throw new Error("Please enter a valid profile image URL.");
//     }
//   }

//   const profileData = {
//     fullName,
//     gender,
//     dateOfBirth: dob,

//     religion: String(formData.get("religion") || "").trim() || null,
//     caste: String(formData.get("caste") || "").trim() || null,
//     motherTongue: String(formData.get("motherTongue") || "").trim() || null,

//     heightCm,
//     maritalStatus: String(formData.get("maritalStatus") || "").trim() || null,

//     education: String(formData.get("education") || "").trim() || null,
//     occupation: String(formData.get("occupation") || "").trim() || null,
//     annualIncome: String(formData.get("annualIncome") || "").trim() || null,

//     city: String(formData.get("city") || "").trim() || null,
//     state: String(formData.get("state") || "").trim() || null,
//     country: String(formData.get("country") || "").trim() || null,

//     aboutMe: String(formData.get("aboutMe") || "").trim() || null,

//     partnerPreferences: {
//       preferredAgeRange: String(formData.get("preferredAgeRange") || "").trim(),
//       preferredCity: String(formData.get("preferredCity") || "").trim(),
//       preferredEducation: String(
//         formData.get("preferredEducation") || "",
//       ).trim(),
//       notes: String(formData.get("partnerNotes") || "").trim(),
//     },

//     profileImage: profileImage || null,
//   };

//   await prisma.matrimonialProfile.create({
//     data: {
//       userId: user.id,
//       ...profileData,
//       status: "ACTIVE",
//     },
//   });

//   revalidatePath("/dashboard/matrimonial");
//   revalidatePath("/dashboard/matrimonial/matrimonial-profiles");

//   redirect("/dashboard/matrimonial/matrimonial-profiles");
// }

// import { calculateAge } from "@/lib/matrimonial/format";
// import {
//   GENDER_OPTIONS,
//   MARITAL_STATUS_OPTIONS,
// } from "@/lib/matrimonial/profile-fields";

// export type ProfileFormState = {
//   error?: string;
//   fields?: Record<string, string>;
// };

// function readField(formData: FormData, key: string): string {
//   const value = formData.get(key);
//   return typeof value === "string" ? value.trim() : "";
// }

// function readOptional(formData: FormData, key: string): string | null {
//   return readField(formData, key) || null;
// }

// async function assertOwner(profileId: string): Promise<boolean> {
//   const user = await getCurrentUser();
//   if (!user) return false;

//   const profile = await prisma.matrimonialProfile.findUnique({
//     where: { id: profileId },
//     select: { userId: true },
//   });

//   return profile?.userId === user.id;
// }

// export async function updateProfileAction(
//   profileId: string,
//   _prevState: ProfileFormState,
//   formData: FormData,
// ): Promise<ProfileFormState> {
//   if (!(await assertOwner(profileId))) {
//     return { error: "You can only edit your own profile." };
//   }

//   // Keep the submitted values so the form can show them again after an error.
//   const fields: Record<string, string> = {};
//   formData.forEach((value, key) => {
//     if (typeof value === "string") fields[key] = value;
//   });
//   const fail = (error: string): ProfileFormState => ({ error, fields });

//   const fullName = readField(formData, "fullName");
//   const gender = readField(formData, "gender");
//   const dateOfBirthInput = readField(formData, "dateOfBirth");
//   const heightInput = readField(formData, "heightCm");
//   const maritalStatus = readField(formData, "maritalStatus");
//   const aboutMe = readOptional(formData, "aboutMe");

//   // Store as UTC midnight, matching the UTC-based age and date helpers.
//   const dateOfBirth = new Date(`${dateOfBirthInput}T00:00:00.000Z`);
//   const heightCm = heightInput ? Number(heightInput) : null;

//   if (!fullName || fullName.length > 100) {
//     return fail("Full name is required (up to 100 characters).");
//   }
//   if (!(GENDER_OPTIONS as readonly string[]).includes(gender)) {
//     return fail("Please select a gender.");
//   }
//   if (Number.isNaN(dateOfBirth.getTime()) || dateOfBirth > new Date()) {
//     return fail("Please enter a valid date of birth in the past.");
//   }
//   if (calculateAge(dateOfBirth) < 18) {
//     return fail(
//       "Matrimonial profiles must belong to someone aged 18 or older.",
//     );
//   }
//   if (
//     heightCm !== null &&
//     (!Number.isInteger(heightCm) || heightCm < 100 || heightCm > 250)
//   ) {
//     return fail(
//       "Height must be a whole number of centimetres between 100 and 250.",
//     );
//   }
//   if (
//     maritalStatus &&
//     !(MARITAL_STATUS_OPTIONS as readonly string[]).includes(maritalStatus)
//   ) {
//     return fail("Please select a valid marital status.");
//   }
//   if (aboutMe && aboutMe.length > 2000) {
//     return fail("About me must be 2000 characters or fewer.");
//   }

//   try {
//     await prisma.matrimonialProfile.update({
//       where: { id: profileId },
//       data: {
//         fullName,
//         gender,
//         dateOfBirth,
//         heightCm,
//         maritalStatus: maritalStatus || null,
//         religion: readOptional(formData, "religion"),
//         caste: readOptional(formData, "caste"),
//         motherTongue: readOptional(formData, "motherTongue"),
//         education: readOptional(formData, "education"),
//         occupation: readOptional(formData, "occupation"),
//         annualIncome: readOptional(formData, "annualIncome"),
//         city: readOptional(formData, "city"),
//         state: readOptional(formData, "state"),
//         country: readOptional(formData, "country"),
//         aboutMe,
//         partnerPreferences: {
//           preferredAgeRange: readField(formData, "preferredAgeRange"),
//           preferredCity: readField(formData, "preferredCity"),
//           preferredEducation: readField(formData, "preferredEducation"),
//           notes: readField(formData, "notes"),
//         },
//       },
//     });
//   } catch (error) {
//     console.error("Failed to update matrimonial profile", error);
//     return fail("We couldn't save your changes. Please try again.");
//   }

//   revalidatePath("/dashboard/matrimonial/");
//   revalidatePath(`/dashboard/matrimonial/matrimonial-profiles/`);
//   redirect(`/dashboard/matrimonial/matrimonial-profiles/`);
// }

// export async function deleteProfileAction(
//   profileId: string,
// ): Promise<ProfileFormState> {
//   if (!(await assertOwner(profileId))) {
//     return { error: "You can only delete your own profile." };
//   }

//   try {
//     await prisma.matrimonialProfile.delete({ where: { id: profileId } });
//   } catch (error) {
//     console.error("Failed to delete matrimonial profile", error);
//     return { error: "We couldn't delete your profile. Please try again." };
//   }

//   revalidatePath("/dashboard/matrimonial/matrimonial-profiles");
//   redirect("/dashboard/matrimonial/matrimonial-profiles");
// }

"use server";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { uploadImage, deleteImage } from "@/services/CloudinaryImage";

import { calculateAge } from "@/lib/matrimonial/format";
import {
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
} from "@/lib/matrimonial/profile-fields";

export type ProfileFormState = {
  error?: string;
  fields?: Record<string, string>;
};

function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readOptional(formData: FormData, key: string): string | null {
  return readField(formData, key) || null;
}

function readImageFile(formData: FormData): File | null {
  const value = formData.get("profileImage");

  if (!(value instanceof File) || value.size === 0) {
    return null;
  }

  return value;
}

async function assertOwner(profileId: string): Promise<boolean> {
  const user = await getCurrentUser();

  if (!user) return false;

  const profile = await prisma.matrimonialProfile.findUnique({
    where: { id: profileId },
    select: { userId: true },
  });

  return profile?.userId === user.id;
}

/**
 * Create or update the current user's matrimonial profile.
 */
export async function saveMatrimonialProfile(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const fullName = readField(formData, "fullName");
  const gender = readField(formData, "gender");
  const dateOfBirthInput = readField(formData, "dateOfBirth");

  if (!fullName || !gender || !dateOfBirthInput) {
    throw new Error("Please complete all required fields.");
  }

  if (!["Male", "Female", "Other"].includes(gender)) {
    throw new Error("Invalid gender selection.");
  }

  const dob = new Date(`${dateOfBirthInput}T00:00:00.000Z`);

  if (
    Number.isNaN(dob.getTime()) ||
    dob >= new Date() ||
    dob < new Date("1900-01-01")
  ) {
    throw new Error("Please enter a valid date of birth.");
  }

  if (calculateAge(dob) < 18) {
    throw new Error(
      "Matrimonial profiles must belong to someone aged 18 or older.",
    );
  }

  const heightValue = readField(formData, "heightCm");
  const heightCm = heightValue ? Number(heightValue) : null;

  if (
    heightCm !== null &&
    (!Number.isInteger(heightCm) || heightCm < 100 || heightCm > 250)
  ) {
    throw new Error("Please enter a valid height.");
  }

  const existingProfile = await prisma.matrimonialProfile.findFirst({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      profileImage: true,
      profileImagePublicId: true,
    },
  });

  const imageFile = readImageFile(formData);

  let uploadedImage: Awaited<ReturnType<typeof uploadImage>> | null = null;

  try {
    if (imageFile) {
      uploadedImage = await uploadImage(imageFile, "profiles");
    }

    const profileData = {
      fullName,
      gender,
      dateOfBirth: dob,

      religion: readOptional(formData, "religion"),
      caste: readOptional(formData, "caste"),
      motherTongue: readOptional(formData, "motherTongue"),

      heightCm,
      maritalStatus: readOptional(formData, "maritalStatus"),

      education: readOptional(formData, "education"),
      occupation: readOptional(formData, "occupation"),
      annualIncome: readOptional(formData, "annualIncome"),

      city: readOptional(formData, "city"),
      state: readOptional(formData, "state"),
      country: readOptional(formData, "country"),

      aboutMe: readOptional(formData, "aboutMe"),

      partnerPreferences: {
        preferredAgeRange: readField(formData, "preferredAgeRange"),
        preferredCity: readField(formData, "preferredCity"),
        preferredEducation: readField(formData, "preferredEducation"),
        notes: readField(formData, "partnerNotes"),
      },

      ...(uploadedImage
        ? {
            profileImage: uploadedImage.url,
            profileImagePublicId: uploadedImage.publicId,
          }
        : {}),
    };

    if (existingProfile) {
      await prisma.matrimonialProfile.update({
        where: { id: existingProfile.id },
        data: profileData,
      });
    } else {
      await prisma.matrimonialProfile.create({
        data: {
          userId: user.id,
          ...profileData,
          status: "ACTIVE",
        },
      });
    }
  } catch (error) {
    // Remove the newly uploaded image if saving the profile fails.
    if (uploadedImage) {
      try {
        await deleteImage(uploadedImage.publicId);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up newly uploaded matrimonial image",
          cleanupError,
        );
      }
    }

    console.error("Failed to save matrimonial profile", error);

    throw new Error(
      error instanceof Error
        ? error.message
        : "Unable to save your matrimonial profile.",
    );
  }

  // Delete the old photo only after the database save succeeds.
  if (
    uploadedImage &&
    existingProfile?.profileImagePublicId &&
    existingProfile.profileImagePublicId !== uploadedImage.publicId
  ) {
    try {
      await deleteImage(existingProfile.profileImagePublicId);
    } catch (error) {
      console.error("Failed to delete previous matrimonial image", error);
    }
  }

  revalidatePath("/dashboard/matrimonial");
  revalidatePath("/dashboard/matrimonial/matrimonial-profiles");

  redirect("/dashboard/matrimonial/matrimonial-profiles");
}

/**
 * Update an existing matrimonial profile.
 */
export async function updateProfileAction(
  profileId: string,
  _prevState: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  if (!(await assertOwner(profileId))) {
    return { error: "You can only edit your own profile." };
  }

  const fields: Record<string, string> = {};

  formData.forEach((value, key) => {
    if (typeof value === "string") {
      fields[key] = value;
    }
  });

  const fail = (error: string): ProfileFormState => ({
    error,
    fields,
  });

  const fullName = readField(formData, "fullName");
  const gender = readField(formData, "gender");
  const dateOfBirthInput = readField(formData, "dateOfBirth");
  const heightInput = readField(formData, "heightCm");
  const maritalStatus = readField(formData, "maritalStatus");
  const aboutMe = readOptional(formData, "aboutMe");

  const dateOfBirth = new Date(`${dateOfBirthInput}T00:00:00.000Z`);

  const heightCm = heightInput ? Number(heightInput) : null;

  if (!fullName || fullName.length > 100) {
    return fail("Full name is required (up to 100 characters).");
  }

  if (!(GENDER_OPTIONS as readonly string[]).includes(gender)) {
    return fail("Please select a gender.");
  }

  if (Number.isNaN(dateOfBirth.getTime()) || dateOfBirth > new Date()) {
    return fail("Please enter a valid date of birth in the past.");
  }

  if (calculateAge(dateOfBirth) < 18) {
    return fail(
      "Matrimonial profiles must belong to someone aged 18 or older.",
    );
  }

  if (
    heightCm !== null &&
    (!Number.isInteger(heightCm) || heightCm < 100 || heightCm > 250)
  ) {
    return fail(
      "Height must be a whole number of centimetres between 100 and 250.",
    );
  }

  if (
    maritalStatus &&
    !(MARITAL_STATUS_OPTIONS as readonly string[]).includes(maritalStatus)
  ) {
    return fail("Please select a valid marital status.");
  }

  if (aboutMe && aboutMe.length > 2000) {
    return fail("About me must be 2000 characters or fewer.");
  }

  const existingProfile = await prisma.matrimonialProfile.findUnique({
    where: { id: profileId },
    select: {
      profileImagePublicId: true,
    },
  });

  if (!existingProfile) {
    return fail("Matrimonial profile not found.");
  }

  const imageFile = readImageFile(formData);

  let uploadedImage: Awaited<ReturnType<typeof uploadImage>> | null = null;

  try {
    if (imageFile) {
      uploadedImage = await uploadImage(imageFile, "profiles");
    }

    await prisma.matrimonialProfile.update({
      where: { id: profileId },
      data: {
        fullName,
        gender,
        dateOfBirth,
        heightCm,
        maritalStatus: maritalStatus || null,

        religion: readOptional(formData, "religion"),
        caste: readOptional(formData, "caste"),
        motherTongue: readOptional(formData, "motherTongue"),

        education: readOptional(formData, "education"),
        occupation: readOptional(formData, "occupation"),
        annualIncome: readOptional(formData, "annualIncome"),

        city: readOptional(formData, "city"),
        state: readOptional(formData, "state"),
        country: readOptional(formData, "country"),

        aboutMe,

        partnerPreferences: {
          preferredAgeRange: readField(formData, "preferredAgeRange"),
          preferredCity: readField(formData, "preferredCity"),
          preferredEducation: readField(formData, "preferredEducation"),
          notes: readField(formData, "partnerNotes"),
        },

        ...(uploadedImage
          ? {
              profileImage: uploadedImage.url,
              profileImagePublicId: uploadedImage.publicId,
            }
          : {}),
      },
    });
  } catch (error) {
    if (uploadedImage) {
      try {
        await deleteImage(uploadedImage.publicId);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up newly uploaded matrimonial image",
          cleanupError,
        );
      }
    }

    console.error("Failed to update matrimonial profile", error);

    return fail(
      error instanceof Error
        ? error.message
        : "We couldn't save your changes. Please try again.",
    );
  }

  if (
    uploadedImage &&
    existingProfile.profileImagePublicId &&
    existingProfile.profileImagePublicId !== uploadedImage.publicId
  ) {
    try {
      await deleteImage(existingProfile.profileImagePublicId);
    } catch (error) {
      console.error("Failed to delete previous matrimonial image", error);
    }
  }

  revalidatePath("/dashboard/matrimonial");
  revalidatePath("/dashboard/matrimonial/matrimonial-profiles");
  revalidatePath(`/dashboard/matrimonial/profile/${profileId}`);

  redirect("/dashboard/matrimonial/matrimonial-profiles");
}

/**
 * Delete a matrimonial profile and its Cloudinary image.
 */
export async function deleteProfileAction(
  profileId: string,
): Promise<ProfileFormState> {
  if (!(await assertOwner(profileId))) {
    return { error: "You can only delete your own profile." };
  }

  const profile = await prisma.matrimonialProfile.findUnique({
    where: { id: profileId },
    select: {
      profileImagePublicId: true,
    },
  });

  try {
    await prisma.matrimonialProfile.delete({
      where: { id: profileId },
    });
  } catch (error) {
    console.error("Failed to delete matrimonial profile", error);
    return {
      error: "We couldn't delete your profile. Please try again.",
    };
  }

  if (profile?.profileImagePublicId) {
    try {
      await deleteImage(profile.profileImagePublicId);
    } catch (error) {
      console.error("Failed to delete matrimonial profile image", error);
    }
  }

  revalidatePath("/dashboard/matrimonial/matrimonial-profiles");

  redirect("/dashboard/matrimonial/matrimonial-profiles");
}
