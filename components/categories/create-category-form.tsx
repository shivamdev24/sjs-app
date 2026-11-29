"use client";

import { useState } from "react";

type Props = {
  parentCategories?: {
    id: string;
    name: string;
  }[];
};

export default function CreateCategoryForm({ parentCategories = [] }: Props) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [success, setSuccess] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setMessage("");
    setFieldErrors({});
    setSuccess(false);

    try {
      const response = await fetch("/api/v1/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: String(formData.get("name") || "").trim(),
          slug: String(formData.get("slug") || "").trim() || undefined,
          type: formData.get("type"),
          isActive: formData.get("isActive") === "on",
        }),
      });

      const contentType = response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        const responseText = await response.text();

        console.error("Unexpected API response:", {
          status: response.status,
          response: responseText,
        });

        throw new Error(
          response.status === 404
            ? "Categories API not found. Please create app/api/categories/route.ts."
            : `Server returned an invalid response (HTTP ${response.status}).`,
        );
      }

      const result = await response.json();

      setMessage(
        result.message ||
          result.error ||
          (response.ok
            ? "Category created successfully."
            : "Something went wrong."),
      );

      setSuccess(response.ok && result.success === true);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }

      if (response.ok && result.success === true) {
        document.querySelector<HTMLFormElement>("form[action]")?.reset();
      }
    } catch (error) {
      console.error("Create category error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name">Category Name *</label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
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
          defaultValue="BOTH"
          className="w-full rounded-md border px-3 py-2"
        >
          <option value="PRODUCT">Product</option>
          <option value="SERVICE">Service</option>
          <option value="BOTH">Both</option>
        </select>
      </div>

      <div>
        <label htmlFor="parentId">Parent Category</label>
        <select
          id="parentId"
          name="parentId"
          defaultValue=""
          className="w-full rounded-md border px-3 py-2"
        >
          <option value="">None (Top-level category)</option>
          {parentCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {fieldErrors.parentId?.map((error) => (
          <p key={error} className="text-sm text-red-600">
            {error}
          </p>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input id="isActive" name="isActive" type="checkbox" defaultChecked />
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
        {pending ? "Creating..." : "Create Category"}
      </button>
    </form>
  );
}
