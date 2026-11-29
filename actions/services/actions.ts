"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import {
  createService,
  updateService,
  setServiceActive,
  deleteService,
  ServiceNotFoundError,
  DuplicateServiceSlugError,
  InvalidServiceCategoryError,
} from "@/services/Service";

import {
  createServiceSchema,
  updateServiceSchema,
} from "@/lib/validation/Services";

import { uploadImage, deleteImage } from "@/services/CloudinaryImage";

type ActionResult = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

function getErrorMessage(error: unknown): string {
  if (error instanceof DuplicateServiceSlugError) {
    return "A service with this slug already exists.";
  }

  if (error instanceof InvalidServiceCategoryError) {
    return "Please select a valid service category.";
  }

  if (error instanceof ServiceNotFoundError) {
    return "Service not found.";
  }

  if (error instanceof z.ZodError) {
    return "Please check the form fields.";
  }

  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
}

function parseFormData(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    description: String(formData.get("description") ?? ""),
    image: undefined,
    price: formData.get("price"),
    pricingType: String(formData.get("pricingType") ?? "STARTING_FROM"),
    duration: formData.get("duration"),
    categoryId: String(formData.get("categoryId") ?? ""),
    isActive: formData.get("isActive") === "true",
    isFeatured: formData.get("isFeatured") === "true",
  };
}

function getImageFile(formData: FormData): File | null {
  const file = formData.get("image");

  if (!(file instanceof File) || file.size === 0) {
    return null;
  }

  return file;
}

function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Only JPEG, PNG, WebP, and AVIF images are allowed.";
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return "Image size must not exceed 5MB.";
  }

  return null;
}

async function cleanupUploadedImage(publicId: string) {
  try {
    await deleteImage(publicId);
  } catch (error) {
    console.error("Failed to delete uploaded service image:", error);
  }
}

// ---------------------------------------------------------------------------
// Create Service
// ---------------------------------------------------------------------------

export async function createServiceAction(
  _prevState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  let uploadedImage: { url: string; publicId: string } | null = null;

  try {
    const file = getImageFile(formData);

    if (!file) {
      return {
        success: false,
        message: "Service image is required.",
        errors: {
          image: ["Please select a service image."],
        },
      };
    }

    const imageError = validateImageFile(file);

    if (imageError) {
      return {
        success: false,
        message: imageError,
        errors: {
          image: [imageError],
        },
      };
    }

    const parsed = createServiceSchema.safeParse(parseFormData(formData));

    if (!parsed.success) {
      return {
        success: false,
        message: "Please correct the highlighted fields.",
        errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    uploadedImage = await uploadImage(file, "services");

    await createService({
      ...parsed.data,
      image: uploadedImage.url,
    });

    revalidatePath("/admin/services");
    revalidatePath("/");

    return {
      success: true,
      message: "Service created successfully.",
    };
  } catch (error) {
    if (uploadedImage) {
      await cleanupUploadedImage(uploadedImage.publicId);
    }

    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
}

// ---------------------------------------------------------------------------
// Update Service
// ---------------------------------------------------------------------------

export async function updateServiceAction(
  _prevState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  let uploadedImage: { url: string; publicId: string } | null = null;

  try {
    const id = String(formData.get("id") ?? "");

    if (!id) {
      return {
        success: false,
        message: "Service ID is required.",
      };
    }

    const parsed = updateServiceSchema.safeParse({
      ...parseFormData(formData),
      id,
    });

    if (!parsed.success) {
      return {
        success: false,
        message: "Please correct the highlighted fields.",
        errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const file = getImageFile(formData);

    if (file) {
      const imageError = validateImageFile(file);

      if (imageError) {
        return {
          success: false,
          message: imageError,
          errors: {
            image: [imageError],
          },
        };
      }

      uploadedImage = await uploadImage(file, "services");
    }

    const { id: serviceId, ...data } = parsed.data;

    await updateService(serviceId, {
      ...data,
      ...(uploadedImage ? { image: uploadedImage.url } : {}),
    });

    revalidatePath("/admin/services");
    revalidatePath(`/admin/services/${serviceId}/edit`);
    revalidatePath("/");

    return {
      success: true,
      message: "Service updated successfully.",
    };
  } catch (error) {
    if (uploadedImage) {
      await cleanupUploadedImage(uploadedImage.publicId);
    }

    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
}

// ---------------------------------------------------------------------------
// Toggle Service Status
// ---------------------------------------------------------------------------

export async function toggleServiceStatusAction(
  id: string,
  isActive: boolean,
): Promise<ActionResult> {
  try {
    await setServiceActive(id, isActive);

    revalidatePath("/admin/services");

    return {
      success: true,
      message: isActive
        ? "Service activated successfully."
        : "Service deactivated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
}

// ---------------------------------------------------------------------------
// Delete Service
// ---------------------------------------------------------------------------

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  try {
    await deleteService(id);

    revalidatePath("/admin/services");

    return {
      success: true,
      message: "Service deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
}
