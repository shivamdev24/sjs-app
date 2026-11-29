import { notFound } from "next/navigation";
import { getProductById } from "@/services/Product";
import { listCategories } from "@/services/Categories";
import EditProductForm from "@/components/products/edit-product-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, categories] = await Promise.all([
    getProductById(id),
    listCategories(),
  ]);

  if (!product) {
    notFound();
  }

  const activeCategories = categories.items.filter(
    (category) =>
      category.isActive &&
      (category.type === "PRODUCT" || category.type === "BOTH"),
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <EditProductForm
        product={{
          ...product,
          price: Number(product.price),
          compareAtPrice: product.compareAtPrice
            ? Number(product.compareAtPrice)
            : null,
          weight: product.weight ? Number(product.weight) : null,
        }}
        categories={activeCategories}
      />
    </div>
  );
}
