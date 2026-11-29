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
    <section className="min-h-[400px] px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 h-8 w-56 animate-pulse rounded bg-gray-200" />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-xl"
            >
              <div className="aspect-square rounded-xl bg-gray-200" />
              <div className="mt-3 h-4 w-3/4 rounded bg-gray-200" />
              <div className="mt-2 h-4 w-1/2 rounded bg-gray-200" />
            </div>
          ))}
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
