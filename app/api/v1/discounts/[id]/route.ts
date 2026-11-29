import { NextRequest, NextResponse } from "next/server";

import {
  getDiscountById,
  updateDiscount,
  deleteDiscount,
  DiscountNotFoundError,
  DuplicateDiscountCodeError,
} from "@/services/Discounts";

import { updateDiscountSchema } from "@/lib/validation/discount";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const discount = await getDiscountById(id);

    return NextResponse.json({
      success: true,
      data: discount,
    });
  } catch (error) {
    if (error instanceof DiscountNotFoundError) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to fetch discount." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await request.json();

    const validated = updateDiscountSchema.safeParse(body);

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

    const discount = await updateDiscount(id, validated.data);

    return NextResponse.json({
      success: true,
      message: "Discount updated successfully.",
      data: discount,
    });
  } catch (error) {
    if (error instanceof DiscountNotFoundError) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 },
      );
    }

    if (error instanceof DuplicateDiscountCodeError) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 409 },
      );
    }

    console.error("UPDATE DISCOUNT API ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update discount." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    await deleteDiscount(id);

    return NextResponse.json({
      success: true,
      message: "Discount deleted successfully.",
    });
  } catch (error) {
    if (error instanceof DiscountNotFoundError) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 },
      );
    }

    console.error("DELETE DISCOUNT API ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete discount." },
      { status: 500 },
    );
  }
}
