"use server";

import { revalidatePath } from "next/cache";

import {
  createDiscount,
  updateDiscount,
  deleteDiscount,
} from "@/services/Discounts";

import {
  createDiscountSchema,
  updateDiscountSchema,
} from "@/lib/validation/discount";

import {
  DiscountNotFoundError,
  DuplicateDiscountCodeError,
} from "@/services/Discounts";

// CREATE DISCOUNT
export async function createDiscountAction(input: unknown) {
  try {
    const validated = createDiscountSchema.safeParse(input);

    if (!validated.success) {
      return {
        success: false,
        message: "Validation failed.",
        fieldErrors: validated.error.flatten().fieldErrors,
      };
    }

    const discount = await createDiscount(validated.data);

    revalidatePath("/admin/discount");

    return {
      success: true,
      message: "Discount created successfully.",
      data: discount,
    };
  } catch (error) {
    console.error("CREATE DISCOUNT ERROR:", error);

    if (error instanceof DuplicateDiscountCodeError) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message: "Failed to create discount.",
    };
  }
}

// UPDATE DISCOUNT
export async function updateDiscountAction(id: string, input: unknown) {
  try {
    const validated = updateDiscountSchema.safeParse(input);

    if (!validated.success) {
      return {
        success: false,
        message: "Validation failed.",
        fieldErrors: validated.error.flatten().fieldErrors,
      };
    }

    const discount = await updateDiscount(id, validated.data);

    revalidatePath("/admin/discount");
    revalidatePath(`/admin/discount/${id}`);

    return {
      success: true,
      message: "Discount updated successfully.",
      data: discount,
    };
  } catch (error) {
    console.error("UPDATE DISCOUNT ERROR:", error);

    if (error instanceof DiscountNotFoundError) {
      return {
        success: false,
        message: error.message,
      };
    }

    if (error instanceof DuplicateDiscountCodeError) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message: "Failed to update discount.",
    };
  }
}

// DELETE DISCOUNT
export async function deleteDiscountAction(id: string) {
  try {
    await deleteDiscount(id);

    revalidatePath("/admin/discount");

    return {
      success: true,
      message: "Discount deleted successfully.",
    };
  } catch (error) {
    console.error("DELETE DISCOUNT ERROR:", error);

    if (error instanceof DiscountNotFoundError) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message: "Failed to delete discount.",
    };
  }
}
