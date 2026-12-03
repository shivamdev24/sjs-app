import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const banner = await prisma.banner.findFirst({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      select: {
        id: true,
        title: true,
        description: true,
        image: true,
        buttonText: true,
        buttonLink: true,
      },
    });

    return NextResponse.json(
      { banner },
      {
        status: 200,
        // Let CDNs cache the response for 60 seconds, then serve stale data while refreshing
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    console.error("GET /api/banner failed:", error);
    return NextResponse.json(
      { error: "Failed to load banner." },
      { status: 500 },
    );
  }
}
