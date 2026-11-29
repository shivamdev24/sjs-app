"use client";

import { useActionState } from "react";
import { createProductAction } from "@/actions/Product";
import { initialProductState } from "@/lib/validation/product";

type CategoryOption = {
  id: string;
  name: string;
};

type Props = {
  categories: CategoryOption[];
};

export default function CreateProductForm({ categories }: Props) {
  const [state, formAction, isPending] = useActionState(
    createProductAction,
    initialProductState,
  );

  return (
    <form action={formAction} className="space-y-8">
      {/* Basic information */}
      <section className="rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Basic information</h2>

        {/* Display server response */}
        {state.message && (
          <div
            className={`rounded-md p-3 text-sm ${
              state.success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {state.message}
          </div>
        )}

        <div className="mt-5 grid gap-5">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Product name *
            </label>
            <input
              id="name"
              name="name"
              required
              minLength={2}
              maxLength={150}
              placeholder="Enter product name"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="slug" className="mb-1 block text-sm font-medium">
                Slug
              </label>
              <input
                id="slug"
                name="slug"
                placeholder="product-url-slug (optional)"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
              <p className="mt-1 text-xs text-gray-500">
                Generated automatically if left empty.
              </p>
            </div>

            <div>
              <label htmlFor="sku" className="mb-1 block text-sm font-medium">
                SKU
              </label>
              <input
                id="sku"
                name="sku"
                maxLength={100}
                placeholder="e.g. PROD-001"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-1 block text-sm font-medium"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              maxLength={5000}
              placeholder="Describe your product..."
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      {/* Pricing and inventory */}
      <section className="rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Pricing and inventory</h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="price" className="mb-1 block text-sm font-medium">
              Price *
            </label>
            <input
              id="price"
              name="price"
              type="number"
              required
              min="0.01"
              step="0.01"
              placeholder="0.00"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="compareAtPrice"
              className="mb-1 block text-sm font-medium"
            >
              Compare-at price
            </label>
            <input
              id="compareAtPrice"
              name="compareAtPrice"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Optional original price"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="stock" className="mb-1 block text-sm font-medium">
              Stock quantity *
            </label>
            <input
              id="stock"
              name="stock"
              type="number"
              required
              min="0"
              step="1"
              defaultValue={0}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="weight" className="mb-1 block text-sm font-medium">
              Weight
            </label>
            <input
              id="weight"
              name="weight"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Weight (optional)"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      {/* Category and image */}
      <section className="rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Organization and media</h2>

        <div className="mt-5 grid gap-5">
          <div>
            <label
              htmlFor="categoryId"
              className="mb-1 block text-sm font-medium"
            >
              Category *
            </label>
            <select
              id="categoryId"
              name="categoryId"
              required
              defaultValue=""
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="" disabled>
                Select a category
              </option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            {categories.length === 0 && (
              <p className="mt-2 text-sm text-red-600">
                No active product categories found. Create a product category
                first.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="image" className="mb-1 block text-sm font-medium">
              Product image
            </label>

            <input
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />

            <p className="mt-1 text-xs text-gray-500">
              JPEG, PNG, WebP or AVIF. Maximum size: 5 MB.
            </p>

            {state.fieldErrors?.image?.map((error, index) => (
              <p key={index} className="mt-1 text-sm text-red-600">
                {error}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Visibility */}
      <section className="rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Visibility</h2>

        <div className="mt-5 space-y-4">
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked
              className="h-4 w-4 rounded border-gray-300"
            />
            Active — product is available in the store
          </label>

          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="isFeatured"
              className="h-4 w-4 rounded border-gray-300"
            />
            Featured — highlight this product
          </label>
        </div>
      </section>

      <div className="flex justify-end gap-3">
        <a
          href="/admin/products"
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
        >
          Cancel
        </a>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isPending || categories.length === 0}
          className="rounded-md bg-black px-5 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {isPending ? "Creating..." : "Create product"}
        </button>
      </div>
    </form>
  );
}
