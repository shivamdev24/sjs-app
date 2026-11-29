"use client";

import { useState } from "react";
import { updateCategoryAction } from "@/actions/Category";
import type { Category } from "@/generated/prisma/client";

type Props = {
  category: Category;
};

export default function UpdateCategoryForm({ category }: Props) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setMessage("");
    setFieldErrors({});
    setSuccess(false);

    try {
      const result = await updateCategoryAction(formData);

      setMessage(result.message);
      setSuccess(result.success);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <input type="hidden" name="id" value={category.id} />

      <div>
        <label htmlFor="name">Category Name *</label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          defaultValue={category.name}
          className="w-full rounded-md border px-3 py-2"
        />
        {fieldErrors.name?.map((error) => (
          <p key={error} className="text-sm text-red-600">
            {error}
          </p>
        ))}
      </div>

      <div>
        <label htmlFor="slug">Slug</label>
        <input
          id="slug"
          name="slug"
          maxLength={120}
          defaultValue={category.slug}
          className="w-full rounded-md border px-3 py-2"
        />
        {fieldErrors.slug?.map((error) => (
          <p key={error} className="text-sm text-red-600">
            {error}
          </p>
        ))}
      </div>

      <div>
        <label htmlFor="type">Category Type</label>
        <select
          id="type"
          name="type"
          defaultValue={category.type}
          className="w-full rounded-md border px-3 py-2"
        >
          <option value="PRODUCT">Product</option>
          <option value="SERVICE">Service</option>
          <option value="BOTH">Both</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="isActive"
          name="isActive"
          type="checkbox"
          defaultChecked={category.isActive}
        />
        <label htmlFor="isActive">Active</label>
      </div>

      {message && (
        <p className={success ? "text-green-600" : "text-red-600"}>{message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-black px-5 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Updating..." : "Update Category"}
      </button>
    </form>
  );
}
