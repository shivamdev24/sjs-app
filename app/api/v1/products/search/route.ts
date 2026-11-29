// import { NextRequest, NextResponse } from "next/server";
// import { searchProductSuggestions } from "@/services/Product";

// export async function GET(request: NextRequest) {
//   try {
//     const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

//     if (query.length < 2) {
//       return NextResponse.json({ items: [] });
//     }

//     if (query.length > 150) {
//       return NextResponse.json(
//         { message: "Search query is too long." },
//         { status: 400 },
//       );
//     }

//     const products = await searchProductSuggestions({
//       query,
//       includeInactive: false,
//       limit: 8,
//     });

//     return NextResponse.json({
//       items: products.map((product) => ({
//         id: product.id,
//         name: product.name,
//         slug: product.slug,
//         sku: product.sku,
//         image: product.image,
//         price: product.price.toString(),
//         compareAtPrice: product.compareAtPrice?.toString() ?? null,
//         stock: product.stock,
//         categoryName: product.category.name,
//       })),
//     });
//   } catch (error) {
//     console.error("Product search failed:", error);

//     return NextResponse.json(
//       { message: "Unable to search products." },
//       { status: 500 },
//     );
//   }
// }

import { connection, NextRequest, NextResponse } from "next/server";

import { searchProductSuggestions } from "@/services/Product";

export async function GET(request: NextRequest) {
  await connection();

  try {
    const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

    if (query.length < 2) {
      return NextResponse.json({ items: [] });
    }

    if (query.length > 150) {
      return NextResponse.json(
        { message: "Search query is too long." },
        { status: 400 },
      );
    }

    const products = await searchProductSuggestions({
      query,
      includeInactive: false,
      limit: 8,
    });

    return NextResponse.json({
      items: products.map((product) => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        image: product.image,
        price: product.price.toString(),
        compareAtPrice: product.compareAtPrice?.toString() ?? null,
        stock: product.stock,
        categoryName: product.category.name,
      })),
    });
  } catch (error) {
    console.error("Product search failed:", error);

    return NextResponse.json(
      { message: "Unable to search products." },
      { status: 500 },
    );
  }
}
