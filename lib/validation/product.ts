import { z } from "zod";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const optionalNumber = z.preprocess(
  (value) =>
    value === "" || value === null || value === undefined
      ? undefined
      : Number(value),
  z.number().finite().optional(),
);

const optionalString = z.preprocess(
  (value) =>
    typeof value === "string" && value.trim() === "" ? undefined : value,
  z.string().trim().optional(),
);

// ---------------------------------------------------------------------------
// Create Product
// ---------------------------------------------------------------------------

export const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Product name must be at least 2 characters.")
    .max(150),

  slug: z
    .string()
    .trim()
    .max(160)
    .optional()
    .transform((value) => (value ? slugify(value) : undefined)),

  sku: optionalString.pipe(z.string().max(100).optional()),

  description: optionalString.pipe(z.string().max(5000).optional()),

  image: optionalString.pipe(
    z.string().url("Enter a valid image URL.").optional(),
  ),

  price: z.preprocess(
    (value) => Number(value),
    z.number().finite().positive("Price must be greater than zero."),
  ),

  compareAtPrice: optionalNumber.pipe(
    z.number().finite().positive().optional(),
  ),

  stock: z.preprocess(
    (value) => Number(value),
    z.number().int().min(0, "Stock cannot be negative."),
  ),

  weight: optionalNumber.pipe(z.number().finite().positive().optional()),

  categoryId: z.string().trim().cuid("Please select a valid category."),

  isActive: z.boolean().default(true),

  isFeatured: z.boolean().default(false),
  metaTitle: z
    .string()
    .trim()
    .max(60, "Meta title cannot exceed 60 characters")
    .optional()
    .or(z.literal("")),

  metaDescription: z
    .string()
    .trim()
    .max(160, "Meta description cannot exceed 160 characters")
    .optional()
    .or(z.literal("")),
});

// ---------------------------------------------------------------------------
// Update Product
// ---------------------------------------------------------------------------

export const updateProductSchema = createProductSchema.partial().extend({
  id: z.string().trim().cuid("Invalid product ID."),
  sku: z.string().trim().max(100).nullable().optional(),
  description: z.string().trim().max(5000).nullable().optional(),
  image: z.string().trim().url().nullable().optional(),
  compareAtPrice: z.number().finite().positive().nullable().optional(),
  weight: z.number().finite().positive().nullable().optional(),
});

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type CreateProductInput = z.infer<typeof createProductSchema>;

export type UpdateProductInput = z.infer<typeof updateProductSchema>;

export type ProductActionState = {
  success: boolean;
  message: string;
  fieldErrors: Record<string, string[] | undefined>;
};

export const initialProductState: ProductActionState = {
  success: false,
  message: "",
  fieldErrors: {},
};
