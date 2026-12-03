"use server";

import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth/session";

import {
  createProductSchema,
  updateProductSchema,
} from "@/lib/validation/product";
import {
  createProduct as createProductService,
  updateProduct as updateProductService,
  setProductActive as setProductActiveService,
  setProductFeatured as setProductFeaturedService,
  deleteProduct as deleteProductService,
  ProductNotFoundError,
  DuplicateProductSlugError,
  DuplicateProductSkuError,
  InvalidProductCategoryError,
  getProductById,
  getProductHome,
} from "@/services/Product";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ActionResult = {
  success: boolean;
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
  code?: string;
};

// ---------------------------------------------------------------------------
// Authorization
// ---------------------------------------------------------------------------

async function authorizeProductMutation(): Promise<boolean> {
  const user = await getCurrentUser();

  if (!user) {
    return false;
  }

  return ["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role);
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function revalidateProductPaths(id?: string) {
  revalidatePath("/admin/products");
  revalidatePath("/products");

  if (id) {
    revalidatePath(`/admin/products/${id}/edit`);
    revalidatePath(`/products/${id}`);
  }
}

function getErrorResult(error: unknown): ActionResult {
  if (error instanceof ProductNotFoundError) {
    return {
      success: false,
      message: error.message,
      code: "NOT_FOUND",
    };
  }

  if (error instanceof DuplicateProductSlugError) {
    return {
      success: false,
      message: error.message,
      code: "DUPLICATE_SLUG",
    };
  }

  if (error instanceof DuplicateProductSkuError) {
    return {
      success: false,
      message: error.message,
      code: "DUPLICATE_SKU",
    };
  }

  if (error instanceof InvalidProductCategoryError) {
    return {
      success: false,
      message: "Please select a valid product category.",
      code: "INVALID_CATEGORY",
    };
  }

  console.error("Product action error:", error);

  return {
    success: false,
    message: "An unexpected error occurred.",
    code: "INTERNAL_ERROR",
  };
}

function getNumberOrNull(value: FormDataEntryValue | null) {
  if (value === null || value === "") {
    return null;
  }

  return Number(value);
}

// ---------------------------------------------------------------------------
// CREATE
// ---------------------------------------------------------------------------
import type { ProductActionState } from "@/lib/validation/product";
import { saveImageWithDatabase } from "@/services/ImageDatabase";

export async function createProductAction(
  _previousState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  if (!(await authorizeProductMutation())) {
    return {
      success: false,
      message: "You are not authorized to manage products.",
      fieldErrors: {},
    };
  }

  // Extract the uploaded image separately from normal form fields.
  const imageEntry = formData.get("image");

  if (
    imageEntry !== null &&
    typeof imageEntry === "string" &&
    imageEntry !== ""
  ) {
    return {
      success: false,
      message: "Invalid image upload.",
      fieldErrors: {
        image: ["Please select a valid image file."],
      },
    };
  }

  const imageFile =
    imageEntry instanceof File && imageEntry.size > 0 ? imageEntry : null;

  // Validate normal product fields.
  const rawData = {
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    sku: formData.get("sku") || undefined,
    description: formData.get("description") || undefined,
    price: formData.get("price"),
    compareAtPrice: formData.get("compareAtPrice"),
    stock: formData.get("stock"),
    weight: formData.get("weight"),
    categoryId: formData.get("categoryId"),
    isActive: formData.has("isActive")
      ? formData.get("isActive") === "on"
      : true,
    isFeatured: formData.get("isFeatured") === "on",
  };

  const parsed = createProductSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the validation errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    if (imageFile) {
      // Upload image first, then create product.
      await saveImageWithDatabase(
        imageFile,
        "products",
        null,
        async (uploadedImage) => {
          await createProductService({
            ...parsed.data,
            image: uploadedImage.url,
            imagePublicId: uploadedImage.publicId,
          });
        },
      );
    } else {
      // Create product without an image.
      await createProductService(parsed.data);
    }

    revalidateProductPaths();

    return {
      success: true,
      message: "Product created successfully.",
      fieldErrors: {},
    };
  } catch (error) {
    const result = getErrorResult(error);

    return {
      ...result,
      fieldErrors: result.fieldErrors ?? {},
    };
  }
}

// ---------------------------------------------------------------------------
// UPDATE
// ---------------------------------------------------------------------------

export async function updateProductAction(
  previousState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  if (!(await authorizeProductMutation())) {
    return {
      success: false,
      message: "Error message",
      fieldErrors: {},
    };
  }

  const rawData = {
    id: formData.get("id"),
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,

    sku: formData.get("sku") || null,
    description: formData.get("description") || null,
    image: formData.get("image") || null,

    price: formData.get("price"),
    compareAtPrice: getNumberOrNull(formData.get("compareAtPrice")),
    stock: formData.get("stock"),
    weight: getNumberOrNull(formData.get("weight")),

    categoryId: formData.get("categoryId"),

    isActive: formData.get("isActive") === "on",
    isFeatured: formData.get("isFeatured") === "on",
  };

  const parsed = updateProductSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the validation errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const { id, ...data } = parsed.data;

    await updateProductService(id, data);

    revalidateProductPaths(id);

    return {
      success: true,
      message: "Product updated successfully.",
      fieldErrors: {},
    };
  } catch (error) {
    const result = getErrorResult(error);

    return {
      ...result,
      fieldErrors: result.fieldErrors ?? {},
    };
  }
}

// ---------------------------------------------------------------------------
// ACTIVATE / DEACTIVATE
// ---------------------------------------------------------------------------

export async function setProductActiveAction(
  id: string,
  isActive: boolean,
): Promise<ActionResult> {
  if (!(await authorizeProductMutation())) {
    return {
      success: false,
      message: "You are not authorized to manage products.",
      code: "FORBIDDEN",
    };
  }

  if (!id?.trim() || typeof isActive !== "boolean") {
    return {
      success: false,
      message: "Invalid product status request.",
      code: "VALIDATION_ERROR",
    };
  }

  try {
    await setProductActiveService(id, isActive);

    revalidateProductPaths(id);

    return {
      success: true,
      message: `Product ${isActive ? "activated" : "deactivated"} successfully.`,
    };
  } catch (error) {
    return getErrorResult(error);
  }
}

// ---------------------------------------------------------------------------
// FEATURED / UNFEATURED
// ---------------------------------------------------------------------------

export async function setProductFeaturedAction(
  id: string,
  isFeatured: boolean,
): Promise<ActionResult> {
  if (!(await authorizeProductMutation())) {
    return {
      success: false,
      message: "You are not authorized to manage products.",
      code: "FORBIDDEN",
    };
  }

  if (!id?.trim() || typeof isFeatured !== "boolean") {
    return {
      success: false,
      message: "Invalid featured status request.",
      code: "VALIDATION_ERROR",
    };
  }

  try {
    await setProductFeaturedService(id, isFeatured);

    revalidateProductPaths(id);

    return {
      success: true,
      message: `Product ${isFeatured ? "featured" : "removed from featured"} successfully.`,
    };
  } catch (error) {
    return getErrorResult(error);
  }
}

// ---------------------------------------------------------------------------
// DELETE
// ---------------------------------------------------------------------------

export async function deleteProductAction(id: string): Promise<ActionResult> {
  if (!(await authorizeProductMutation())) {
    return {
      success: false,
      message: "You are not authorized to manage products.",
      code: "FORBIDDEN",
    };
  }

  if (!id?.trim()) {
    return {
      success: false,
      message: "Product ID is required.",
      code: "VALIDATION_ERROR",
    };
  }

  try {
    await deleteProductService(id);

    revalidateProductPaths();

    return {
      success: true,
      message: "Product deleted successfully.",
    };
  } catch (error) {
    return getErrorResult(error);
  }
}

// ---------------------------------------------------------------------------
// GET PRODUCT FOR DIRECT BUY CHECKOUT
// ---------------------------------------------------------------------------

export async function getBuyNowProductAction(id: string) {
  if (!id || typeof id !== "string" || !id.trim()) {
    return {
      success: false as const,
      message: "Invalid product.",
      product: null,
    };
  }

  try {
    const product = await getProductById(id.trim());

    if (!product.isActive) {
      return {
        success: false as const,
        message: "This product is currently unavailable.",
        product: null,
      };
    }

    if (product.stock < 1) {
      return {
        success: false as const,
        message: "This product is out of stock.",
        product: null,
      };
    }

    return {
      success: true as const,
      message: "Product loaded successfully.",
      product: {
        id: product.id,
        name: product.name,
        image: product.image,
        price: Number(product.price),
        compareAtPrice:
          product.compareAtPrice === null
            ? null
            : Number(product.compareAtPrice),
        stock: product.stock,
        slug: product.slug,
      },
    };
  } catch (error) {
    if (error instanceof ProductNotFoundError) {
      return {
        success: false as const,
        message: "Product not found.",
        product: null,
      };
    }

    console.error("Buy now product fetch error:", error);

    return {
      success: false as const,
      message: "Unable to load this product.",
      product: null,
    };
  }
}

export async function getNowProduct() {
  try {
    const products = await getProductHome();

    if (products.length === 0) {
      return {
        success: false as const,
        message: "No available products found.",
        products: [],
      };
    }

    return {
      success: true as const,
      message: "Products loaded successfully.",
      products: products.map((product) => ({
        id: product.id,
        name: product.name,
        image: product.image,
        price: Number(product.price),
        compareAtPrice:
          product.compareAtPrice === null
            ? null
            : Number(product.compareAtPrice),
        stock: product.stock,
        slug: product.slug,
        isFeatured: product.isFeatured,
        category: product.category.name,
        sku: product.sku,
        shortDescription: product.description ?? "",
      })),
    };
  } catch (error) {
    console.error("Homepage products fetch error:", error);

    return {
      success: false as const,
      message: "Unable to load products.",
      products: [],
    };
  }
}
