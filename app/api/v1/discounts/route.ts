import { NextRequest, NextResponse } from "next/server";

import {
  createDiscount,
  listDiscounts,
  DuplicateDiscountCodeError,
} from "@/services/Discounts";

import { createDiscountSchema } from "@/lib/validation/discount";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const page = Number(searchParams.get("page") || 1);
    const pageSize = Number(searchParams.get("pageSize") || 10);
    const search = searchParams.get("search") || undefined;

    const activeParam = searchParams.get("isActive");

    const isActive = activeParam === null ? undefined : activeParam === "true";

    const result = await listDiscounts({
      page,
      pageSize,
      search,
      isActive,
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("GET DISCOUNTS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch discounts.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validated = createDiscountSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed.",
          fieldErrors: validated.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const discount = await createDiscount(validated.data);

    return NextResponse.json(
      {
        success: true,
        message: "Discount created successfully.",
        data: discount,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("CREATE DISCOUNT API ERROR:", error);

    if (error instanceof DuplicateDiscountCodeError) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 409 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create discount.",
      },
      { status: 500 },
    );
  }
}
