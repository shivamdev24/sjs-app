// import prisma from "@/lib/prisma";
// import StoreCatalog from "./StoreCatalog";

// export default async function StorePage() {
//   const databaseProducts = await prisma.product.findMany({
//     where: {
//       isActive: true,
//     },
//     include: {
//       category: {
//         select: {
//           name: true,
//         },
//       },
//     },
//     orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
//   });

//   const products = databaseProducts.map((product) => ({
//     id: product.id,
//     slug: product.slug,
//     title: product.name,
//     sku: product.sku,
//     category: product.category.name,
//     image: product.image,
//     shortDescription: product.description ?? "",
//     price: Number(product.price),
//     compareAtPrice:
//       product.compareAtPrice === null ? null : Number(product.compareAtPrice),
//     stock: product.stock,
//     isFeatured: product.isFeatured,
//   }));

//   return <StoreCatalog products={products} />;
// }

import { Suspense } from "react";
import StoreProducts from "./StoreProducts";

function StoreLoading() {
  return (
    <section className="min-h-[500px] bg-[#f7f6f2] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-7xl">
        {/* Header skeleton */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="h-3 w-24 animate-pulse rounded-full bg-[#e8e3d9]" />
            <div className="h-8 w-52 animate-pulse rounded-lg bg-[#e5e0d6] sm:w-64" />
            <div className="h-4 w-64 max-w-full animate-pulse rounded-md bg-[#ebe7df]" />
          </div>

          <div className="flex gap-3">
            <div className="h-10 w-24 animate-pulse rounded-xl bg-[#ebe7df]" />
            <div className="h-10 w-28 animate-pulse rounded-xl bg-[#ebe7df]" />
          </div>
        </div>

        {/* Category / filter skeleton */}
        <div className="mb-7 flex gap-2 overflow-hidden">
          {[72, 96, 80, 104, 76].map((width, index) => (
            <div
              key={index}
              style={{ width }}
              className="h-9 shrink-0 animate-pulse rounded-full bg-[#ebe7df]"
            />
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="min-w-0">
              {/* Product card */}
              <div className="overflow-hidden rounded-2xl border border-[#eae6de] bg-white p-2 shadow-[0_3px_16px_rgba(37,43,56,0.025)] sm:p-3">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden rounded-xl bg-[#eeeae2]">
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#f3f0e9] via-[#e9e4da] to-[#f3f0e9]" />

                  <div className="absolute left-3 top-3 h-5 w-14 animate-pulse rounded-full bg-white/70" />
                </div>

                {/* Product details */}
                <div className="space-y-3 px-1 pb-1 pt-4">
                  <div className="h-3 w-1/3 animate-pulse rounded-full bg-[#eeeae2]" />

                  <div className="space-y-2">
                    <div className="h-4 w-full animate-pulse rounded-md bg-[#e9e5dc]" />
                    <div className="h-4 w-2/3 animate-pulse rounded-md bg-[#eeeae5]" />
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="h-5 w-16 animate-pulse rounded-md bg-[#e5e0d6]" />
                    <div className="h-3 w-12 animate-pulse rounded-md bg-[#eeeae5]" />
                  </div>

                  {/* Action */}
                  <div className="h-9 w-full animate-pulse rounded-xl bg-[#f0ede6]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom loading indicator */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="size-2 animate-pulse rounded-full bg-[#9b865c]" />
          <div className="h-3 w-28 animate-pulse rounded-full bg-[#e5e0d6]" />
        </div>
      </div>
    </section>
  );
}

export default function StorePage() {
  return (
    <Suspense fallback={<StoreLoading />}>
      <StoreProducts />
    </Suspense>
  );
}
