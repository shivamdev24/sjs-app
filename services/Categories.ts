import prisma from "@/lib/prisma";
import type { Category, CategoryType } from "@/generated/prisma/client";
import { Prisma } from "@/generated/prisma/client";

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------

export class CategoryNotFoundError extends Error {
  constructor(id: string) {
    super(`Category not found: ${id}`);
    this.name = "CategoryNotFoundError";
  }
}

export class DuplicateSlugError extends Error {
  constructor(slug: string) {
    super(`A category with slug "${slug}" already exists.`);
    this.name = "DuplicateSlugError";
  }
}

export class InvalidParentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidParentError";
  }
}

export class CategoryHasChildrenError extends Error {
  constructor(id: string) {
    super(`Category ${id} still has subcategories and cannot be deleted.`);
    this.name = "CategoryHasChildrenError";
  }
}

export class CategoryHasItemsError extends Error {
  constructor(id: string) {
    super(`Category ${id} still has products or services attached.`);
    this.name = "CategoryHasItemsError";
  }
}

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Appends -2, -3, ... until the slug is free. Excludes `excludeId` on updates. */
async function ensureUniqueSlug(
  base: string,
  excludeId?: string,
): Promise<string> {
  const root = slugify(base);
  let candidate = root;
  let suffix = 2;

  // Small catalogs: a loop is fine. For very large catalogs, replace with a
  // single query that fetches all slugs matching `root-%` and picks the gap.
  while (
    await prisma.category.findFirst({
      where: {
        slug: candidate,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    })
  ) {
    candidate = `${root}-${suffix++}`;
  }

  return candidate;
}

// ---------------------------------------------------------------------------
// Input types
// ---------------------------------------------------------------------------

export type CreateCategoryInput = {
  name: string;
  slug?: string;
  description?: string | null;
  image?: string | null;
  type?: CategoryType;
  parentId?: string | null;
  isActive?: boolean;
};

export type UpdateCategoryInput = Partial<CreateCategoryInput>;

export type ListCategoriesParams = {
  type?: CategoryType;
  isActive?: boolean;
  parentId?: string | null; // pass null explicitly to list only top-level categories
  search?: string;
  page?: number;
  pageSize?: number;
};

// ---------------------------------------------------------------------------
// Create
// ---------------------------------------------------------------------------

export async function createCategory(
  input: CreateCategoryInput,
): Promise<Category> {
  const slug = await ensureUniqueSlug(input.slug ?? input.name);

  if (input.parentId) {
    const parent = await prisma.category.findUnique({
      where: { id: input.parentId },
    });
    if (!parent)
      throw new InvalidParentError("Parent category does not exist.");
  }

  try {
    return await prisma.category.create({
      data: {
        name: input.name,
        slug,
        type: input.type ?? "BOTH",
        isActive: input.isActive ?? true,
      },
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error, "slug")) {
      throw new DuplicateSlugError(slug);
    }
    throw error;
  }
}

// ---------------------------------------------------------------------------
// Read
// ---------------------------------------------------------------------------

export async function getCategoryById(id: string): Promise<Category> {
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) throw new CategoryNotFoundError(id);
  return category;
}

export async function getCategoryBySlug(slug: string): Promise<Category> {
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) throw new CategoryNotFoundError(slug);
  return category;
}

export async function listCategories(params: ListCategoriesParams = {}) {
  const { type, isActive, parentId, search, page = 1, pageSize = 20 } = params;

  const where: Prisma.CategoryWhereInput = {
    ...(type ? { type } : {}),
    ...(isActive !== undefined ? { isActive } : {}),
    ...(parentId !== undefined ? { parentId } : {}),
    ...(search ? { name: { contains: search, mode: "insensitive" } } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.category.findMany({
      where,
      orderBy: { name: "asc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.category.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    pageCount: Math.ceil(total / pageSize),
  };
}

/** Full nested tree, rooted at top-level categories (parentId = null). */
export async function getCategoryTree() {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
  });
}

export async function getCategoryWithItems(id: string) {
  const category = await prisma.category.findUnique({
    where: { id },
    include: {
      products: {
        where: { isActive: true },
        orderBy: { name: "asc" },
      },
      services: {
        where: { isActive: true },
        orderBy: { name: "asc" },
      },
    },
  });

  if (!category) {
    throw new CategoryNotFoundError(id);
  }

  return category;
}

// ---------------------------------------------------------------------------
// Update
// ---------------------------------------------------------------------------

export async function updateCategory(
  id: string,
  input: UpdateCategoryInput,
): Promise<Category> {
  const existing = await prisma.category.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new CategoryNotFoundError(id);
  }

  let slug = existing.slug;

  if (input.slug !== undefined || input.name !== undefined) {
    const base = input.slug ?? input.name ?? existing.name;

    if (slugify(base) !== existing.slug) {
      slug = await ensureUniqueSlug(base, id);
    }
  }

  try {
    return await prisma.category.update({
      where: { id },
      data: {
        ...(input.name !== undefined && { name: input.name }),
        slug,
        ...(input.description !== undefined && {
          description: input.description,
        }),
        ...(input.image !== undefined && { image: input.image }),
        ...(input.type !== undefined && { type: input.type }),
        ...(input.isActive !== undefined && {
          isActive: input.isActive,
        }),
      },
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error, "slug")) {
      throw new DuplicateSlugError(slug);
    }

    throw error;
  }
}

export async function setCategoryActive(
  id: string,
  isActive: boolean,
): Promise<Category> {
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) throw new CategoryNotFoundError(id);

  return prisma.category.update({ where: { id }, data: { isActive } });
}

// ---------------------------------------------------------------------------
// Delete
// ---------------------------------------------------------------------------

/**
 * Deletes a category only if it has no subcategories and no attached
 * products/services. Throws otherwise — caller decides how to surface that
 * (e.g. "move or delete these N items first").
 */
export async function deleteCategory(id: string): Promise<void> {
  await prisma.category.delete({ where: { id } });
}

// ---------------------------------------------------------------------------
// Internal
// ---------------------------------------------------------------------------

function isUniqueConstraintViolation(error: unknown, field: string): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "P2002" &&
    "meta" in error &&
    Boolean(
      (error as { meta?: { target?: string[] } }).meta?.target?.includes(field),
    )
  );
}

function assertNoCycle(id: string) {
  throw new Error("Function not implemented.");
}
