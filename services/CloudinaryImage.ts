import "server-only";

import cloudinary from "@/lib/cloudinary";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const IMAGE_FOLDERS = ["profiles", "products", "services", "banners"] as const;

export type ImageFolder = (typeof IMAGE_FOLDERS)[number];

export type UploadedImage = {
  url: string;
  publicId: string;
};

function validateImage(file: File): void {
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Please select an image.");
  }

  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error("Image must be smaller than 5 MB.");
  }

  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Only JPEG, PNG, WebP, and AVIF images are allowed.");
  }
}

function validateFolder(folder: ImageFolder): void {
  if (!IMAGE_FOLDERS.includes(folder)) {
    throw new Error("Invalid image folder.");
  }
}

async function uploadToCloudinary(
  file: File,
  folder: ImageFolder,
): Promise<UploadedImage> {
  const buffer = Buffer.from(await file.arrayBuffer());

  const result = await new Promise<UploadedImage>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, uploaded) => {
        if (error) {
          reject(error);
          return;
        }

        if (!uploaded) {
          reject(new Error("Cloudinary returned no upload result."));
          return;
        }

        resolve({
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
        });
      },
    );

    stream.on("error", reject);
    stream.end(buffer);
  });

  return result;
}

/**
 * Create a new image.
 */
export async function uploadImage(
  file: File,
  folder: ImageFolder,
): Promise<UploadedImage> {
  validateFolder(folder);
  validateImage(file);

  return uploadToCloudinary(file, folder);
}

/**
 * Replace an existing image.
 *
 * Uploads the replacement first, then deletes the previous image.
 * If deleting the previous image fails, attempts to clean up
 * the newly uploaded image and throws an error.
 *
 * If previousPublicId is omitted, this behaves like a new upload.
 */
export async function updateImage(
  file: File,
  folder: ImageFolder,
  previousPublicId?: string | null,
): Promise<UploadedImage> {
  validateFolder(folder);
  validateImage(file);

  const newImage = await uploadToCloudinary(file, folder);

  if (!previousPublicId || previousPublicId === newImage.publicId) {
    return newImage;
  }

  try {
    await deleteImage(previousPublicId);
  } catch (error) {
    // Best-effort cleanup to avoid leaving an unused upload.
    try {
      await deleteImage(newImage.publicId);
    } catch {
      // Log this failure in production for manual cleanup.
    }

    throw error;
  }

  return newImage;
}

/**
 * Delete an image using its Cloudinary public ID.
 */
export async function deleteImage(publicId: string): Promise<void> {
  if (typeof publicId !== "string" || !publicId.trim()) {
    throw new Error("A valid image public ID is required.");
  }

  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
  });

  if (result.result !== "ok" && result.result !== "not found") {
    throw new Error("Unable to delete the image from Cloudinary.");
  }
}
