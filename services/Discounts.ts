import prisma from "@/lib/prisma";
import type {
  CreateDiscountInput,
  UpdateDiscountInput,
} from "@/lib/validation/discount";

import type { Prisma } from "@/generated/prisma/client";

export class DiscountNotFoundError extends Error {
  constructor(id: string) {
    super(`Discount with ID ${id} was not found.`);
    this.name = "DiscountNotFoundError";
  }
}

export class DuplicateDiscountCodeError extends Error {
  constructor(code: string) {
    super(`Discount code "${code}" already exists.`);
    this.name = "DuplicateDiscountCodeError";
  }
}

function isUniqueConstraintViolation(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002"
  );
}

// LIST DISCOUNTS
export async function listDiscounts(options?: {
  page?: number;
  pageSize?: number;
  search?: string;
  isActive?: boolean;
}) {
  const page = Math.max(1, options?.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, options?.pageSize ?? 10));

  const where: Prisma.DiscountWhereInput = {
    ...(options?.isActive !== undefined ? { isActive: options.isActive } : {}),
    ...(options?.search
      ? {
          OR: [
            {
              name: {
                contains: options.search,
                mode: "insensitive",
              },
            },
            {
              code: {
                contains: options.search,
                mode: "insensitive",
              },
            },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.discount.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.discount.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

// GET DISCOUNT
export async function getDiscountById(id: string) {
  const discount = await prisma.discount.findUnique({
    where: { id },
  });

  if (!discount) {
    throw new DiscountNotFoundError(id);
  }

  return discount;
}

// CREATE DISCOUNT
export async function createDiscount(input: CreateDiscountInput) {
  try {
    return await prisma.discount.create({
      data: {
        name: input.name,
        code: input.code,
        description: input.description,
        discountType: input.discountType,
        value: input.value,
        minOrderAmount: input.minOrderAmount,
        maxDiscount: input.maxDiscount,
        usageLimit: input.usageLimit,
        startDate: input.startDate,
        endDate: input.endDate,
        isActive: input.isActive,
      },
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error)) {
      throw new DuplicateDiscountCodeError(input.code);
    }

    throw error;
  }
}

// UPDATE DISCOUNT
export async function updateDiscount(id: string, input: UpdateDiscountInput) {
  const existing = await prisma.discount.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new DiscountNotFoundError(id);
  }

  try {
    return await prisma.discount.update({
      where: { id },
      data: {
        ...(input.name !== undefined && { name: input.name }),
        ...(input.code !== undefined && { code: input.code }),
        ...(input.description !== undefined && {
          description: input.description,
        }),
        ...(input.discountType !== undefined && {
          discountType: input.discountType,
        }),
        ...(input.value !== undefined && { value: input.value }),
        ...(input.minOrderAmount !== undefined && {
          minOrderAmount: input.minOrderAmount,
        }),
        ...(input.maxDiscount !== undefined && {
          maxDiscount: input.maxDiscount,
        }),
        ...(input.usageLimit !== undefined && {
          usageLimit: input.usageLimit,
        }),
        ...(input.startDate !== undefined && {
          startDate: input.startDate,
        }),
        ...(input.endDate !== undefined && {
          endDate: input.endDate,
        }),
        ...(input.isActive !== undefined && {
          isActive: input.isActive,
        }),
      },
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error)) {
      throw new DuplicateDiscountCodeError(input.code ?? existing.code);
    }

    throw error;
  }
}

// DELETE DISCOUNT
export async function deleteDiscount(id: string) {
  const existing = await prisma.discount.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new DiscountNotFoundError(id);
  }

  return prisma.discount.delete({
    where: { id },
  });
}
