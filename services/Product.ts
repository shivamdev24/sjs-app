import prisma from "@/lib/prisma";
import type { Product } from "@/generated/prisma/client";
import { Prisma } from "@/generated/prisma/client";

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------

export class ProductNotFoundError extends Error {
  constructor(id: string) {
    super(`Product not found: ${id}`);
    this.name = "ProductNotFoundError";
  }
}

export class DuplicateProductSlugError extends Error {
  constructor(slug: string) {
    super(`A product with slug "${slug}" already exists.`);
    this.name = "DuplicateProductSlugError";
  }
}

export class DuplicateProductSkuError extends Error {
  constructor(sku: string) {
    super(`A product with SKU "${sku}" already exists.`);
    this.name = "DuplicateProductSkuError";
  }
}

export class InvalidProductCategoryError extends Error {
  constructor(categoryId: string) {
    super(`Invalid product category: ${categoryId}`);
    this.name = "InvalidProductCategoryError";
  }
}

// ---------------------------------------------------------------------------
// Input Types
// ---------------------------------------------------------------------------

export type CreateProductInput = {
  name: string;
  slug?: string;
  sku?: string | null;
  description?: string | null;
  image?: string | null;
  imagePublicId?: string | null;
  price: number;
  compareAtPrice?: number | null;
  stock: number;
  weight?: number | null;
  categoryId: string;
  isActive: boolean;
  isFeatured: boolean;
  metaTitle?: string;
  metaDescription?: string;
};

export type UpdateProductInput = Partial<CreateProductInput>;

export type ListProductsParams = {
  categoryId?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
  minPrice?: number;
  maxPrice?: number;
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function ensureUniqueSlug(
  base: string,
  excludeId?: string,
): Promise<string> {
  const root = slugify(base);

  if (!root) {
    throw new Error("Product slug cannot be empty.");
  }

  let candidate = root;
  let suffix = 2;

  while (
    await prisma.product.findFirst({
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

async function validateCategory(categoryId: string): Promise<void> {
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    select: {
      id: true,
      type: true,
    },
  });

  if (!category || !["PRODUCT", "BOTH"].includes(category.type)) {
    throw new InvalidProductCategoryError(categoryId);
  }
}

function toDecimal(value: number | null | undefined) {
  if (value === undefined || value === null) {
    return value;
  }

  return new Prisma.Decimal(value);
}

function isUniqueConstraintViolation(error: unknown, field: string): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002" &&
    Array.isArray(error.meta?.target) &&
    error.meta.target.includes(field)
  );
}

// ---------------------------------------------------------------------------
// CREATE
// ---------------------------------------------------------------------------

export async function createProduct(
  input: CreateProductInput,
): Promise<Product> {
  await validateCategory(input.categoryId);

  const slug = await ensureUniqueSlug(input.slug ?? input.name);

  try {
    return await prisma.product.create({
      data: {
        name: input.name,
        slug,
        sku: input.sku || null,
        description: input.description || null,
        image: input.image || null,
        price: toDecimal(input.price)!,
        compareAtPrice: toDecimal(input.compareAtPrice),
        stock: input.stock ?? 0,
        weight: toDecimal(input.weight),
        categoryId: input.categoryId,
        isActive: input.isActive ?? true,
        isFeatured: input.isFeatured ?? false,
        metaTitle: input.metaTitle || null,
        metaDescription: input.metaDescription || null,
      },
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error, "slug")) {
      throw new DuplicateProductSlugError(slug);
    }

    if (isUniqueConstraintViolation(error, "sku")) {
      throw new DuplicateProductSkuError(input.sku!);
    }

    throw error;
  }
}

// ---------------------------------------------------------------------------
// READ
// ---------------------------------------------------------------------------

export async function getProductById(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
    },
  });

  if (!product) {
    throw new ProductNotFoundError(id);
  }

  return product;
}

export async function getProductBySlug(slug: string) {
  console.log("Fetching product by slug:", slug);
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
    },
  });

  if (!product) {
    throw new ProductNotFoundError(slug);
  }

  return product;
}

// ---------------------------------------------------------------------------
// LIST
// ---------------------------------------------------------------------------

function buildProductSearchWhere(search: string): Prisma.ProductWhereInput {
  const terms = [
    ...new Set(search.trim().slice(0, 150).split(/\s+/).filter(Boolean)),
  ].slice(0, 6);

  return {
    AND: terms.map((term) => ({
      OR: [
        { name: { contains: term, mode: "insensitive" } },
        { sku: { contains: term, mode: "insensitive" } },
        { slug: { contains: term, mode: "insensitive" } },
        { description: { contains: term, mode: "insensitive" } },
        {
          category: {
            is: {
              name: { contains: term, mode: "insensitive" },
            },
          },
        },
      ],
    })),
  };
}

export async function listProducts(params: ListProductsParams = {}) {
  const {
    categoryId,
    isActive,
    isFeatured,
    search,
    page = 1,
    pageSize = 20,
    minPrice,
    maxPrice,
  } = params;

  const where: Prisma.ProductWhereInput = {
    ...(categoryId ? { categoryId } : {}),
    ...(isActive !== undefined ? { isActive } : {}),
    ...(isFeatured !== undefined ? { isFeatured } : {}),

    // Search across name, SKU, slug, description and category
    ...(search?.trim() ? buildProductSearchWhere(search) : {}),

    // Price filter
    ...(minPrice !== undefined || maxPrice !== undefined
      ? {
          price: {
            ...(minPrice !== undefined
              ? { gte: new Prisma.Decimal(minPrice) }
              : {}),
            ...(maxPrice !== undefined
              ? { lte: new Prisma.Decimal(maxPrice) }
              : {}),
          },
        }
      : {}),
  };

  const safePage = Math.max(1, page);
  const safePageSize = Math.min(100, Math.max(1, pageSize));

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      skip: (safePage - 1) * safePageSize,
      take: safePageSize,
    }),

    prisma.product.count({ where }),
  ]);

  return {
    items,
    total,
    page: safePage,
    pageSize: safePageSize,
    pageCount: Math.ceil(total / safePageSize),
  };
}

// ---------------------------------------------------------------------------
// UPDATE
// ---------------------------------------------------------------------------

export async function updateProduct(id: string, input: UpdateProductInput) {
  const existing = await prisma.product.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new ProductNotFoundError(id);
  }

  if (input.categoryId !== undefined) {
    await validateCategory(input.categoryId);
  }

  let slug = existing.slug;

  if (input.slug !== undefined || input.name !== undefined) {
    const base = input.slug ?? input.name ?? existing.name;

    if (slugify(base) !== existing.slug) {
      slug = await ensureUniqueSlug(base, id);
    }
  }

  try {
    return await prisma.product.update({
      where: { id },
      data: {
        ...(input.name !== undefined && {
          name: input.name,
        }),

        slug,

        ...(input.sku !== undefined && {
          sku: input.sku || null,
        }),

        ...(input.description !== undefined && {
          description: input.description,
        }),

        ...(input.image !== undefined && {
          image: input.image,
        }),

        ...(input.price !== undefined && {
          price: toDecimal(input.price)!,
        }),

        ...(input.compareAtPrice !== undefined && {
          compareAtPrice: toDecimal(input.compareAtPrice),
        }),

        ...(input.stock !== undefined && {
          stock: input.stock,
        }),

        ...(input.weight !== undefined && {
          weight: toDecimal(input.weight),
        }),

        ...(input.categoryId !== undefined && {
          categoryId: input.categoryId,
        }),

        ...(input.isActive !== undefined && {
          isActive: input.isActive,
        }),

        ...(input.isFeatured !== undefined && {
          isFeatured: input.isFeatured,
        }),
        ...(input.metaTitle !== undefined && {
          metaTitle: input.metaTitle || null,
        }),

        ...(input.metaDescription !== undefined && {
          metaDescription: input.metaDescription || null,
        }),
      },
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error, "slug")) {
      throw new DuplicateProductSlugError(slug);
    }

    if (isUniqueConstraintViolation(error, "sku")) {
      throw new DuplicateProductSkuError(input.sku ?? "");
    }

    throw error;
  }
}

// ---------------------------------------------------------------------------
// ACTIVATE / DEACTIVATE
// ---------------------------------------------------------------------------

export async function setProductActive(
  id: string,
  isActive: boolean,
): Promise<Product> {
  const existing = await prisma.product.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new ProductNotFoundError(id);
  }

  return prisma.product.update({
    where: { id },
    data: { isActive },
  });
}

// ---------------------------------------------------------------------------
// FEATURED STATUS
// ---------------------------------------------------------------------------

export async function setProductFeatured(
  id: string,
  isFeatured: boolean,
): Promise<Product> {
  const existing = await prisma.product.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new ProductNotFoundError(id);
  }

  return prisma.product.update({
    where: { id },
    data: { isFeatured },
  });
}

export async function getProductHome() {
  const existing3product = await prisma.product.findMany({
    where: {
      isActive: true,
      stock: {
        gt: 0,
      },
    },
    include: {
      category: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: 3,
  });

  if (existing3product.length === 0) {
    throw new Error("No available products found.");
  }

  return existing3product;
}

// ---------------------------------------------------------------------------
// DELETE
// ---------------------------------------------------------------------------

export async function deleteProduct(id: string): Promise<void> {
  const existing = await prisma.product.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new ProductNotFoundError(id);
  }

  await prisma.product.delete({
    where: { id },
  });
}

export async function getBestsellingProducts(limit = 10) {
  const rows = await prisma.orderItem.groupBy({
    by: ["productId"],
    where: {
      productId: {
        not: null,
      },
      order: {
        is: {
          status: "DELIVERED",
        },
      },
    },
    _sum: {
      quantity: true,
    },
    orderBy: [
      {
        _sum: {
          quantity: "desc",
        },
      },
      {
        productId: "asc",
      },
    ],
    take: limit,
  });

  return rows.flatMap((row) =>
    row.productId
      ? [
          {
            productId: row.productId,
            quantitySold: row._sum.quantity ?? 0,
          },
        ]
      : [],
  );
}

export type ProductSuggestionParams = {
  query: string;
  includeInactive?: boolean;
  limit?: number;
};

export async function searchProductSuggestions({
  query,
  includeInactive = false,
  limit = 8,
}: ProductSuggestionParams) {
  const normalizedQuery = query.trim();

  if (normalizedQuery.length < 2) {
    return [];
  }

  const safeLimit = Math.min(10, Math.max(1, limit));

  const where: Prisma.ProductWhereInput = {
    ...(includeInactive ? {} : { isActive: true }),
    ...buildProductSearchWhere(normalizedQuery),
  };

  // Fetch a bounded candidate set for relevance ranking.
  const candidates = await prisma.product.findMany({
    where,
    select: {
      id: true,
      name: true,
      slug: true,
      sku: true,
      image: true,
      price: true,
      compareAtPrice: true,
      stock: true,
      isActive: true,
      category: {
        select: {
          name: true,
        },
      },
    },
    take: 50,
  });

  const q = normalizedQuery.toLowerCase();

  function score(product: (typeof candidates)[number]) {
    const name = product.name.toLowerCase();
    const sku = product.sku?.toLowerCase() ?? "";
    const slug = product.slug.toLowerCase();
    const category = product.category.name.toLowerCase();

    if (sku === q) return 1000;
    if (name === q) return 950;
    if (name.startsWith(q)) return 850;
    if (sku.startsWith(q)) return 800;
    if (slug === q) return 750;
    if (name.includes(q)) return 700;
    if (sku.includes(q)) return 650;
    if (category.includes(q)) return 500;
    if (slug.includes(q)) return 400;

    return 100;
  }

  return candidates
    .map((product) => ({
      ...product,
      relevance: score(product),
    }))
    .sort((a, b) => b.relevance - a.relevance || a.name.localeCompare(b.name))
    .slice(0, safeLimit);
}
