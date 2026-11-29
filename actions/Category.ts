"use server";

import {
  createCategory as createCategoryService,
  updateCategory as updateCategoryService,
  setCategoryActive as setCategoryActiveService,
  deleteCategory as deleteCategoryService,
  CategoryNotFoundError,
  DuplicateSlugError,
  InvalidParentError,
  CategoryHasChildrenError,
  CategoryHasItemsError,
} from "@/services/Categories";

import { updateCategorySchema } from "@/lib/validation/Cateogries";

import { createCategorySchema } from "@/lib/validation/Cateogries";

import type { Category } from "@/generated/prisma/client";
import { revalidatePath } from "next/cache";

export type ActionResult<T> =
  | { success: true; data: T; message?: string }
  | { success: false; error: string; code?: string };

function success<T>(data: T, message?: string): ActionResult<T> {
  return { success: true, data, ...(message ? { message } : {}) };
}

function failure(error: unknown): ActionResult<never> {
  if (error instanceof CategoryNotFoundError) {
    return { success: false, error: error.message, code: "NOT_FOUND" };
  }

  if (error instanceof DuplicateSlugError) {
    return { success: false, error: error.message, code: "DUPLICATE_SLUG" };
  }

  if (error instanceof InvalidParentError) {
    return { success: false, error: error.message, code: "INVALID_PARENT" };
  }

  if (error instanceof CategoryHasChildrenError) {
    return { success: false, error: error.message, code: "HAS_CHILDREN" };
  }

  if (error instanceof CategoryHasItemsError) {
    return { success: false, error: error.message, code: "HAS_ITEMS" };
  }

  console.error("Category mutation error:", error);

  return {
    success: false,
    error: "An unexpected error occurred.",
    code: "INTERNAL_ERROR",
  };
}

function revalidateCategoryPaths() {
  revalidatePath("/admin/categories");
  revalidatePath("/categories");
}

// CREATE

export async function createCategoryAction(formData: FormData) {
  const rawData = {
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    type: formData.get("type"),
    parentId: formData.get("parentId") || undefined,
    isActive: formData.get("isActive") === "on",
  };

  const parsed = createCategorySchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await createCategoryService(parsed.data);

    revalidatePath("/admin/categories");
    revalidatePath("/categories");

    return {
      success: true,
      message: "Category created successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Unable to create category.",
    };
  }
}

// export async function createCategoryAction(
//   input: CreateCategoryInput,
// ): Promise<ActionResult<Category>> {
//   try {
//     if (!input.name?.trim()) {
//       return {
//         success: false,
//         error: "Category name is required.",
//         code: "VALIDATION_ERROR",
//       };
//     }

//     const category = await createCategoryService({
//       ...input,
//       name: input.name.trim(),
//     });

//     revalidateCategoryPaths();

//     return success(category, "Category created successfully.");
//   } catch (error) {
//     return failure(error);
//   }
// }

// UPDATE

export async function updateCategoryAction(formData: FormData) {
  const rawData = {
    id: formData.get("id"),
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    type: formData.get("type"),
    parentId: formData.get("parentId") || null,
    isActive: formData.get("isActive") === "on",
  };

  const parsed = updateCategorySchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const { id, ...data } = parsed.data;

    await updateCategoryService(id, data);

    revalidatePath("/admin/categories");
    revalidatePath("/categories");
    revalidatePath(`/admin/categories/${id}/edit`);

    return {
      success: true,
      message: "Category updated successfully.",
    };
  } catch (error) {
    console.error("Update category error:", error);

    return {
      success: false,
      message: "Unable to update category.",
    };
  }
}

// export async function updateCategoryAction(
//   id: string,
//   input: UpdateCategoryInput,
// ): Promise<ActionResult<Category>> {
//   try {
//     if (!id?.trim()) {
//       return {
//         success: false,
//         error: "Category ID is required.",
//         code: "VALIDATION_ERROR",
//       };
//     }

//     if (input.name !== undefined && !input.name.trim()) {
//       return {
//         success: false,
//         error: "Category name cannot be empty.",
//         code: "VALIDATION_ERROR",
//       };
//     }

//     const category = await updateCategoryService(id, {
//       ...input,
//       ...(input.name !== undefined ? { name: input.name.trim() } : {}),
//     });

//     revalidateCategoryPaths();

//     return success(category, "Category updated successfully.");
//   } catch (error) {
//     return failure(error);
//   }
// }

// ACTIVATE / DEACTIVATE

export async function setCategoryActiveAction(
  id: string,
  isActive: boolean,
): Promise<ActionResult<Category>> {
  try {
    if (!id?.trim()) {
      return {
        success: false,
        error: "Category ID is required.",
        code: "VALIDATION_ERROR",
      };
    }

    if (typeof isActive !== "boolean") {
      return {
        success: false,
        error: "Invalid active status.",
        code: "VALIDATION_ERROR",
      };
    }

    const category = await setCategoryActiveService(id, isActive);

    revalidateCategoryPaths();

    return success(
      category,
      `Category ${isActive ? "activated" : "deactivated"} successfully.`,
    );
  } catch (error) {
    return failure(error);
  }
}

// DELETE

export async function deleteCategoryAction(
  id: string,
): Promise<ActionResult<{ id: string }>> {
  try {
    if (!id?.trim()) {
      return {
        success: false,
        error: "Category ID is required.",
        code: "VALIDATION_ERROR",
      };
    }

    await deleteCategoryService(id);

    revalidateCategoryPaths();

    return success({ id }, "Category deleted successfully.");
  } catch (error) {
    return failure(error);
  }
}
