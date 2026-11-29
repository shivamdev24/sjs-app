import prisma from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import type { Service, ServicePricingType } from "@/generated/prisma/client";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------
// Call after every successful write so the cached catalog refreshes.
function invalidateServiceCache() {
  revalidateTag("services", "max");
}

export class ServiceNotFoundError extends Error {
  constructor(id: string) {
    super(`Service not found: ${id}`);
    this.name = "ServiceNotFoundError";
  }
}

export class DuplicateServiceSlugError extends Error {
  constructor(slug: string) {
    super(`A service with slug "${slug}" already exists.`);
    this.name = "DuplicateServiceSlugError";
  }
}

export class InvalidServiceCategoryError extends Error {
  constructor(categoryId: string) {
    super(
      `Category ${categoryId} does not exist or is not available for services.`,
    );
    this.name = "InvalidServiceCategoryError";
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

async function ensureUniqueSlug(
  base: string,
  excludeId?: string,
): Promise<string> {
  const root = slugify(base);

  if (!root) {
    throw new Error("A valid service name or slug is required.");
  }

  let candidate = root;
  let suffix = 2;

  while (
    await prisma.service.findFirst({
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

async function validateServiceCategory(categoryId: string): Promise<void> {
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    select: { id: true, type: true },
  });

  if (!category || !["SERVICE", "BOTH"].includes(category.type)) {
    throw new InvalidServiceCategoryError(categoryId);
  }
}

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

// ---------------------------------------------------------------------------
// Input types
// ---------------------------------------------------------------------------

export type CreateServiceInput = {
  name: string;
  slug?: string;
  description?: string | null;
  image?: string | null;
  price: number;
  pricingType?: ServicePricingType;
  duration?: number | null;
  categoryId: string;
  isActive?: boolean;
  isFeatured?: boolean;
};

export type UpdateServiceInput = Partial<CreateServiceInput>;

export type ListServicesParams = {
  categoryId?: string;
  isActive?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
};

// ---------------------------------------------------------------------------
// Create
// ---------------------------------------------------------------------------

export async function createService(
  input: CreateServiceInput,
): Promise<Service> {
  await validateServiceCategory(input.categoryId);

  const slug = await ensureUniqueSlug(input.slug ?? input.name);

  try {
    return await prisma.service.create({
      data: {
        name: input.name,
        slug,
        description: input.description ?? null,
        image: input.image ?? null,
        price: input.price,
        pricingType: input.pricingType ?? "STARTING_FROM",
        duration: input.duration ?? null,
        categoryId: input.categoryId,
        isActive: input.isActive ?? true,
        isFeatured: input.isFeatured ?? false,
      },
    });
    invalidateServiceCache();
  } catch (error) {
    if (isUniqueConstraintViolation(error, "slug")) {
      throw new DuplicateServiceSlugError(slug);
    }

    throw error;
  }
}

// ---------------------------------------------------------------------------
// Read
// ---------------------------------------------------------------------------

export async function getServiceById(id: string) {
  const service = await prisma.service.findUnique({
    where: { id },
    include: { category: true },
  });

  if (!service) {
    throw new ServiceNotFoundError(id);
  }

  return service;
}

export async function getServiceBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("services");
  const service = await prisma.service.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!service) {
    throw new ServiceNotFoundError(slug);
  }

  return service;
}

export async function listServices(params: ListServicesParams = {}) {
  "use cache";
  cacheLife("hours");
  cacheTag("services");
  const { categoryId, isActive, search, page = 1, pageSize = 20 } = params;

  const where: Prisma.ServiceWhereInput = {
    ...(categoryId ? { categoryId } : {}),
    ...(isActive !== undefined ? { isActive } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { slug: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.service.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.service.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    pageCount: Math.ceil(total / pageSize),
  };
}

// ---------------------------------------------------------------------------
// Update
// ---------------------------------------------------------------------------

export async function updateService(
  id: string,
  input: UpdateServiceInput,
): Promise<Service> {
  const existing = await prisma.service.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new ServiceNotFoundError(id);
  }

  if (input.categoryId !== undefined) {
    await validateServiceCategory(input.categoryId);
  }

  let slug = existing.slug;

  if (input.slug !== undefined || input.name !== undefined) {
    const base = input.slug ?? input.name ?? existing.name;

    if (slugify(base) !== existing.slug) {
      slug = await ensureUniqueSlug(base, id);
    }
  }

  try {
    return await prisma.service.update({
      where: { id },
      data: {
        ...(input.name !== undefined && { name: input.name }),
        slug,
        ...(input.description !== undefined && {
          description: input.description,
        }),
        ...(input.image !== undefined && {
          image: input.image,
        }),
        ...(input.price !== undefined && {
          price: input.price,
        }),
        ...(input.duration !== undefined && {
          duration: input.duration,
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
        ...(input.pricingType !== undefined && {
          pricingType: input.pricingType,
        }),
      },
    });
    invalidateServiceCache();
  } catch (error) {
    if (isUniqueConstraintViolation(error, "slug")) {
      throw new DuplicateServiceSlugError(slug);
    }

    throw error;
  }
}

// ---------------------------------------------------------------------------
// Activate / Deactivate
// ---------------------------------------------------------------------------

export async function setServiceActive(
  id: string,
  isActive: boolean,
): Promise<Service> {
  const existing = await prisma.service.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new ServiceNotFoundError(id);
  }

  return prisma.service.update({
    where: { id },
    data: { isActive },
  });
}

// ---------------------------------------------------------------------------
// Delete
// ---------------------------------------------------------------------------

export async function deleteService(id: string): Promise<void> {
  try {
    await prisma.service.delete({
      where: { id },
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "P2025"
    ) {
      throw new ServiceNotFoundError(id);
    }

    throw error;
  }
}

export async function listFeaturedServices() {
  return prisma.service.findMany({
    where: {
      isActive: true,
      isFeatured: true,
    },
    include: {
      category: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [
      {
        updatedAt: "desc",
      },
      {
        id: "asc",
      },
    ],
    take: 3,
  });
}

export async function debugFeaturedServices() {
  return prisma.service.findMany({
    select: {
      id: true,
      name: true,
      isActive: true,
      isFeatured: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}
