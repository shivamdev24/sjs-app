import { z } from "zod";

export const createServiceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Service name must be at least 2 characters.")
    .max(100, "Service name is too long."),

  slug: z
    .string()
    .trim()
    .max(120, "Slug is too long.")
    .optional()
    .or(z.literal("")),

  description: z
    .string()
    .trim()
    .max(2000, "Description is too long.")
    .optional()
    .or(z.literal("")),

  image: z.string().trim().optional().or(z.literal("")),

  price: z.coerce.number().min(0, "Price cannot be negative."),

  pricingType: z.enum(["FIXED", "STARTING_FROM"]).default("STARTING_FROM"),

  duration: z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z.coerce
      .number()
      .int("Duration must be a whole number.")
      .positive("Duration must be greater than zero.")
      .optional(),
  ),

  categoryId: z.string().min(1, "Please select a category."),

  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
});

export const updateServiceSchema = createServiceSchema.partial().extend({
  id: z.string().min(1, "Service ID is required."),
});

export type CreateServiceSchemaInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceSchemaInput = z.infer<typeof updateServiceSchema>;
