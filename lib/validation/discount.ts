import { z } from "zod";

const discountFields = {
  name: z.string().trim().min(2, "Name must contain at least 2 characters."),
  code: z
    .string()
    .trim()
    .min(3, "Discount code must contain at least 3 characters.")
    .max(30, "Discount code cannot exceed 30 characters.")
    .transform((value) => value.toUpperCase()),

  description: z.string().trim().nullable().optional(),

  discountType: z.enum(["PERCENTAGE", "FIXED"]),

  value: z.coerce
    .number()
    .positive("Discount value must be greater than zero."),

  minOrderAmount: z.coerce.number().min(0).nullable().optional(),

  maxDiscount: z.coerce.number().positive().nullable().optional(),

  usageLimit: z.coerce.number().int().positive().nullable().optional(),

  startDate: z.coerce.date(),

  endDate: z.coerce.date(),

  isActive: z.boolean().default(true),
};

function validateDiscount(
  data: {
    discountType?: "PERCENTAGE" | "FIXED";
    value?: number;
    maxDiscount?: number | null;
    startDate?: Date;
    endDate?: Date;
  },
  ctx: z.RefinementCtx,
) {
  if (
    data.discountType === "PERCENTAGE" &&
    data.value !== undefined &&
    data.value > 100
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["value"],
      message: "Percentage discount cannot exceed 100.",
    });
  }

  if (data.discountType === "FIXED" && data.maxDiscount != null) {
    ctx.addIssue({
      code: "custom",
      path: ["maxDiscount"],
      message: "Maximum discount is only applicable to percentage discounts.",
    });
  }

  if (data.startDate && data.endDate && data.endDate <= data.startDate) {
    ctx.addIssue({
      code: "custom",
      path: ["endDate"],
      message: "End date must be later than start date.",
    });
  }
}

export const createDiscountSchema = z
  .object(discountFields)
  .superRefine(validateDiscount);

export const updateDiscountSchema = z
  .object(discountFields)
  .partial()
  .superRefine(validateDiscount);

export type CreateDiscountInput = z.infer<typeof createDiscountSchema>;

export type UpdateDiscountInput = z.infer<typeof updateDiscountSchema>;
