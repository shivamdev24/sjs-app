import { z } from "zod";

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const categoryTypeEnum = z.enum(["PRODUCT", "SERVICE", "BOTH"]);

export const createCategorySchema = z.object({
  name: z.string().trim().min(2).max(100),

  slug: z
    .string()
    .trim()
    .max(120)
    .optional()
    .transform((value) => (value ? slugify(value) : undefined)),

  description: z.string().trim().max(2000).optional(),

  type: categoryTypeEnum.default("BOTH"),

  parentId: z.string().trim().cuid().optional(),

  isActive: z.boolean().default(true),
});

export const updateCategorySchema = createCategorySchema.partial().extend({
  id: z.string().trim().cuid(),
  parentId: z.string().trim().cuid().nullable().optional(),
});

export type CategoryActionState = {
  ok: boolean;
  message: string;
  fieldErrors?: {
    name?: string[];
    slug?: string[];
    parentId?: string[];
  };
};

export const initialCategoryState: CategoryActionState = {
  ok: false,
  message: "",
};
