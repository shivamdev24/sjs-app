"use server";

import "server-only";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import { uploadImage, deleteImage } from "@/services/CloudinaryImage";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

function getBoolean(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function getSortOrder(formData: FormData) {
  const value = Number(getString(formData, "sortOrder"));

  if (!Number.isInteger(value) || value < 0) {
    return 0;
  }

  return value;
}

function validateLink(link: string) {
  if (!link) return null;

  // Internal links: /products, /services, etc.
  if (link.startsWith("/") && !link.startsWith("//")) {
    return link;
  }

  try {
    const url = new URL(link);

    if (url.protocol === "https:") {
      return link;
    }
  } catch {
    return null;
  }

  return null;
}

function validateBanner(formData: FormData) {
  const title = getString(formData, "title");
  const description = getString(formData, "description");
  const buttonText = getString(formData, "buttonText");
  const rawButtonLink = getString(formData, "buttonLink");

  if (!title) {
    throw new Error("Banner title is required.");
  }

  if (title.length > 150) {
    throw new Error("Banner title must be under 150 characters.");
  }

  if (description.length > 1000) {
    throw new Error("Description must be under 1000 characters.");
  }

  if (buttonText.length > 50) {
    throw new Error("Button text must be under 50 characters.");
  }

  const buttonLink = validateLink(rawButtonLink);

  if (rawButtonLink && !buttonLink) {
    throw new Error("Button link must be a valid HTTPS URL or internal path.");
  }

  return {
    title,
    description: description || null,
    buttonText: buttonText || null,
    buttonLink,
    isActive: getBoolean(formData, "isActive"),
    sortOrder: getSortOrder(formData),
  };
}

function revalidateBannerPages() {
  revalidatePath("/");
  revalidatePath("/admin/banners");
}

function getImageFile(formData: FormData) {
  const file = formData.get("image");

  if (!(file instanceof File) || file.size === 0) {
    return null;
  }

  return file;
}

// CREATE BANNER
export async function createBanner(formData: FormData) {
  await requireBannerAdmin();

  const data = validateBanner(formData);
  const file = getImageFile(formData);

  if (!file) {
    throw new Error("Banner image is required.");
  }

  const uploadedImage = await uploadImage(file, "banners");

  try {
    await prisma.banner.create({
      data: {
        ...data,
        image: uploadedImage.url,
        imagePublicId: uploadedImage.publicId,
      },
    });
  } catch (error) {
    // If DB creation fails, remove the uploaded image.
    try {
      await deleteImage(uploadedImage.publicId);
    } catch (cleanupError) {
      console.error("Cloudinary cleanup failed:", cleanupError);
    }

    throw error;
  }

  revalidateBannerPages();

  redirect("/admin/banners");
}

// UPDATE BANNER
export async function updateBanner(id: string, formData: FormData) {
  await requireBannerAdmin();

  const data = validateBanner(formData);
  const file = getImageFile(formData);

  const existingBanner = await prisma.banner.findUnique({
    where: { id },
    select: {
      id: true,
      imagePublicId: true,
    },
  });

  if (!existingBanner) {
    throw new Error("Banner not found.");
  }

  let uploadedImage: {
    url: string;
    publicId: string;
  } | null = null;

  if (file) {
    uploadedImage = await uploadImage(file, "banners");
  }

  try {
    await prisma.banner.update({
      where: { id },
      data: {
        ...data,

        ...(uploadedImage
          ? {
              image: uploadedImage.url,
              imagePublicId: uploadedImage.publicId,
            }
          : {}),
      },
    });
  } catch (error) {
    // DB update failed. Delete the newly uploaded image.
    if (uploadedImage) {
      try {
        await deleteImage(uploadedImage.publicId);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError);
      }
    }

    throw error;
  }

  // Delete the old image only after the DB update succeeds.
  if (
    uploadedImage &&
    existingBanner.imagePublicId &&
    existingBanner.imagePublicId !== uploadedImage.publicId
  ) {
    try {
      await deleteImage(existingBanner.imagePublicId);
    } catch (error) {
      console.error("Old banner image cleanup failed:", error);
    }
  }

  revalidateBannerPages();

  redirect("/admin/banners");
}

// TOGGLE ACTIVE STATUS
export async function toggleBannerStatus(id: string, isActive: boolean) {
  await requireBannerAdmin();

  await prisma.banner.update({
    where: { id },
    data: { isActive },
  });

  revalidateBannerPages();
}

// DELETE BANNER
export async function deleteBanner(id: string) {
  await requireBannerAdmin();

  const banner = await prisma.banner.findUnique({
    where: { id },
    select: {
      id: true,
      imagePublicId: true,
    },
  });

  if (!banner) {
    throw new Error("Banner not found.");
  }

  // Delete DB record first.
  await prisma.banner.delete({
    where: { id },
  });

  // Delete Cloudinary image afterward.
  if (banner.imagePublicId) {
    try {
      await deleteImage(banner.imagePublicId);
    } catch (error) {
      console.error("Banner image cleanup failed:", error);
    }
  }

  revalidateBannerPages();
}
