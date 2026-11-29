import prisma from "@/lib/prisma";
import StoreCatalog from "./StoreCatalog";

export default async function StoreProducts() {
  const databaseProducts = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    include: {
      category: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
  });

  const products = databaseProducts.map((product) => ({
    id: product.id,
    slug: product.slug,
    title: product.name,
    sku: product.sku,
    category: product.category.name,
    image: product.image,
    shortDescription: product.description ?? "",
    price: Number(product.price),
    compareAtPrice:
      product.compareAtPrice === null ? null : Number(product.compareAtPrice),
    stock: product.stock,
    isFeatured: product.isFeatured,
  }));

  return <StoreCatalog products={products} />;
}
