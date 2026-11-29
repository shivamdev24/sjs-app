import { NextRequest, NextResponse } from "next/server";
import { listCategories, getCategoryTree } from "@/services/Categories";
import type { CategoryType } from "@/generated/prisma/client";

import { createCategory } from "@/services/Categories";
import { createCategorySchema } from "@/lib/validation/Cateogries";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    if (searchParams.get("tree") === "true") {
      const tree = await getCategoryTree();

      return NextResponse.json({
        success: true,
        data: tree,
      });
    }

    const page = Number(searchParams.get("page") ?? 1);
    const pageSize = Number(searchParams.get("pageSize") ?? 20);
    const type = searchParams.get("type") as CategoryType | null;
    const activeParam = searchParams.get("isActive");
    const parentParam = searchParams.get("parentId");
    const search = searchParams.get("search") ?? undefined;

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(pageSize) ||
      pageSize < 1 ||
      pageSize > 100
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid pagination parameters." },
        { status: 400 },
      );
    }

    if (type !== null && !["PRODUCT", "SERVICE", "BOTH"].includes(type)) {
      return NextResponse.json(
        { success: false, error: "Invalid category type." },
        { status: 400 },
      );
    }

    if (activeParam !== null && !["true", "false"].includes(activeParam)) {
      return NextResponse.json(
        { success: false, error: "Invalid isActive parameter." },
        { status: 400 },
      );
    }

    const result = await listCategories({
      page,
      pageSize,
      ...(type ? { type } : {}),
      ...(activeParam !== null ? { isActive: activeParam === "true" } : {}),
      ...(parentParam !== null ? { parentId: parentParam || null } : {}),
      ...(search ? { search } : {}),
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("GET /api/categories error:", error);

    return NextResponse.json(
      { success: false, error: "Unable to retrieve categories." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const parsed = createCategorySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const category = await createCategory(parsed.data);

    return NextResponse.json(
      {
        success: true,
        message: "Category created successfully.",
        data: category,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/categories error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create category.",
      },
      { status: 500 },
    );
  }
}
