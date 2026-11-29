import { NextRequest, NextResponse } from "next/server";
import {
  getCategoryById,
  getCategoryWithItems,
  updateCategory,
  deleteCategory,
  CategoryNotFoundError,
  DuplicateSlugError,
  InvalidParentError,
} from "@/services/Categories";
import { updateCategorySchema } from "@/lib/validation/Cateogries";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET /api/categories/[id]
export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!id?.trim()) {
      return NextResponse.json(
        { success: false, error: "Category ID is required." },
        { status: 400 },
      );
    }

    const includeItems =
      request.nextUrl.searchParams.get("includeItems") === "true";

    const category = includeItems
      ? await getCategoryWithItems(id)
      : await getCategoryById(id);

    return NextResponse.json({
      success: true,
      data: category,
    });
  } catch (error) {
    if (error instanceof CategoryNotFoundError) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 404 },
      );
    }

    console.error("GET /api/categories/[id] error:", error);

    return NextResponse.json(
      { success: false, error: "Unable to retrieve category." },
      { status: 500 },
    );
  }
}

// PUT /api/categories/[id]
export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await request.json();

    const parsed = updateCategorySchema.safeParse({
      ...body,
      id,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const category = await updateCategory(id, parsed.data);

    return NextResponse.json({
      success: true,
      message: "Category updated successfully.",
      data: category,
    });
  } catch (error) {
    if (error instanceof CategoryNotFoundError) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 404 },
      );
    }

    if (error instanceof DuplicateSlugError) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 409 },
      );
    }

    if (error instanceof InvalidParentError) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 },
      );
    }

    console.error("PUT /api/categories/[id] error:", error);

    return NextResponse.json(
      { success: false, error: "Unable to update category." },
      { status: 500 },
    );
  }
}

// DELETE /api/categories/[id]
export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!id?.trim()) {
      return NextResponse.json(
        { success: false, error: "Category ID is required." },
        { status: 400 },
      );
    }

    await deleteCategory(id);

    return NextResponse.json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (error) {
    if (error instanceof CategoryNotFoundError) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 404 },
      );
    }

    console.error("DELETE /api/categories/[id] error:", error);

    return NextResponse.json(
      { success: false, error: "Unable to delete category." },
      { status: 500 },
    );
  }
}
