import {
  uploadImage,
  deleteImage,
  type ImageFolder,
} from "@/services/CloudinaryImage";

export async function saveImageWithDatabase(
  file: File,
  folder: ImageFolder,
  previousPublicId: string | null,
  saveToDatabase: (image: { url: string; publicId: string }) => Promise<void>,
) {
  const uploaded = await uploadImage(file, folder);

  try {
    await saveToDatabase(uploaded);
  } catch (error) {
    try {
      await deleteImage(uploaded.publicId);
    } catch (cleanupError) {
      console.error("Image cleanup failed:", {
        publicId: uploaded.publicId,
        cleanupError,
      });
    }

    throw error;
  }

  // Database update succeeded. Now remove the old image.
  if (previousPublicId && previousPublicId !== uploaded.publicId) {
    try {
      await deleteImage(previousPublicId);
    } catch (cleanupError) {
      console.error("Old image cleanup failed:", {
        publicId: previousPublicId,
        cleanupError,
      });
    }
  }

  return uploaded;
}
