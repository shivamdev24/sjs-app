import Link from "next/link";
import { listCategories } from "@/services/Categories";
import CreateProductForm from "@/components/products/create-product-form";

export default async function NewProductPage() {
  const [productCategories, bothCategories] = await Promise.all([
    listCategories({
      type: "PRODUCT",
      isActive: true,
      pageSize: 100,
    }),
    listCategories({
      type: "BOTH",
      isActive: true,
      pageSize: 100,
    }),
  ]);

  const listCat = await listCategories();

  console.log("listCat", listCat);

  const categories = [...productCategories.items, ...bothCategories.items];

  return (
    <div className="space-y-6 p-6">
      <div>
        <Link
          href="/admin/products"
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to products
        </Link>

        <h1 className="mt-3 text-2xl font-semibold">Create product</h1>
        <p className="mt-1 text-sm text-gray-500">
          Add a new product to your store.
        </p>
      </div>

      <CreateProductForm categories={categories} />
    </div>
  );
}
