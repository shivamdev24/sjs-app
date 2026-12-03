// "use client";

// import { useState } from "react";
// import { updateCategoryAction } from "@/actions/Category";
// import type { Category } from "@/generated/prisma/client";

// type Props = {
//   category: Category;
// };

// export default function UpdateCategoryForm({ category }: Props) {
//   const [pending, setPending] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

//   async function handleSubmit(formData: FormData) {
//     setPending(true);
//     setMessage("");
//     setFieldErrors({});
//     setSuccess(false);

//     try {
//       const result = await updateCategoryAction(formData);

//       setMessage(result.message);
//       setSuccess(result.success);

//       if (result.fieldErrors) {
//         setFieldErrors(result.fieldErrors);
//       }
//     } catch {
//       setMessage("Something went wrong. Please try again.");
//     } finally {
//       setPending(false);
//     }
//   }

//   return (
//     <form action={handleSubmit} className="space-y-5">
//       <input type="hidden" name="id" value={category.id} />

//       <div>
//         <label htmlFor="name">Category Name *</label>
//         <input
//           id="name"
//           name="name"
//           required
//           minLength={2}
//           maxLength={100}
//           defaultValue={category.name}
//           className="w-full rounded-md border px-3 py-2"
//         />
//         {fieldErrors.name?.map((error) => (
//           <p key={error} className="text-sm text-red-600">
//             {error}
//           </p>
//         ))}
//       </div>

//       <div>
//         <label htmlFor="slug">Slug</label>
//         <input
//           id="slug"
//           name="slug"
//           maxLength={120}
//           defaultValue={category.slug}
//           className="w-full rounded-md border px-3 py-2"
//         />
//         {fieldErrors.slug?.map((error) => (
//           <p key={error} className="text-sm text-red-600">
//             {error}
//           </p>
//         ))}
//       </div>

//       <div>
//         <label htmlFor="type">Category Type</label>
//         <select
//           id="type"
//           name="type"
//           defaultValue={category.type}
//           className="w-full rounded-md border px-3 py-2"
//         >
//           <option value="PRODUCT">Product</option>
//           <option value="SERVICE">Service</option>
//           <option value="BOTH">Both</option>
//         </select>
//       </div>

//       <div className="flex items-center gap-2">
//         <input
//           id="isActive"
//           name="isActive"
//           type="checkbox"
//           defaultChecked={category.isActive}
//         />
//         <label htmlFor="isActive">Active</label>
//       </div>

//       {message && (
//         <p className={success ? "text-green-600" : "text-red-600"}>{message}</p>
//       )}

//       <button
//         type="submit"
//         disabled={pending}
//         className="rounded-md bg-black px-5 py-2 text-white disabled:opacity-50"
//       >
//         {pending ? "Updating..." : "Update Category"}
//       </button>
//     </form>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { updateCategoryAction } from "@/actions/Category";
import type { Category } from "@/generated/prisma/client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import {
  ArrowRight,
  Check,
  CheckCircle2,
  CircleAlert,
  Folder,
  FolderTree,
  Loader2,
  Package,
  BriefcaseBusiness,
  Layers3,
  Tag,
  Save,
  RotateCcw,
} from "lucide-react";

type Props = {
  category: Category;
};

type CategoryType = "PRODUCT" | "SERVICE" | "BOTH";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;

  return (
    <div className="mt-1.5 space-y-1">
      {errors.map((error, index) => (
        <p
          key={`${error}-${index}`}
          className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
        >
          <CircleAlert className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      ))}
    </div>
  );
}

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold">
      {children}
      {required && <span className="ml-1 text-rose-500">*</span>}
    </label>
  );
}

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm shadow-sm outline-none transition placeholder:text-muted-foreground focus-visible:border-[#a80707] focus-visible:ring-2 focus-visible:ring-[#a80707]/15 disabled:cursor-not-allowed disabled:opacity-60";

export default function UpdateCategoryForm({ category }: Props) {
  const router = useRouter();

  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const [categoryType, setCategoryType] = useState<CategoryType>(
    category.type as CategoryType,
  );

  const [isActive, setIsActive] = useState(category.isActive);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setMessage("");
    setFieldErrors({});
    setSuccess(false);

    try {
      formData.set("type", categoryType);
      formData.set("isActive", isActive ? "on" : "");

      const result = await updateCategoryAction(formData);

      setMessage(result.message);
      setSuccess(result.success);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }

      if (result.success) {
        router.refresh();
      }
    } catch (error) {
      console.error("Update category error:", error);
      setMessage("Something went wrong. Please try again.");
      setSuccess(false);
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-7">
      <input type="hidden" name="id" value={category.id} />

      {/* Basic Information */}
      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
            <Tag className="h-4 w-4" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">Basic Information</h3>
            <p className="text-xs text-muted-foreground">
              Update the name and URL identifier of this category.
            </p>
          </div>
        </div>

        <div className="grid gap-5">
          {/* Category Name */}
          <div>
            <FieldLabel htmlFor="name" required>
              Category Name
            </FieldLabel>

            <input
              id="name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              defaultValue={category.name}
              placeholder="e.g. Astrology Services"
              className={inputClass}
              aria-invalid={!!fieldErrors.name?.length}
              disabled={pending}
            />

            <p className="mt-1.5 text-xs text-muted-foreground">
              Use a clear and descriptive category name.
            </p>

            <FieldError errors={fieldErrors.name} />
          </div>

          {/* Slug */}
          <div>
            <FieldLabel htmlFor="slug">Category Slug</FieldLabel>

            <div className="relative">
              <Folder className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                id="slug"
                name="slug"
                type="text"
                maxLength={120}
                defaultValue={category.slug}
                placeholder="e.g. astrology-services"
                className={`${inputClass} pl-10`}
                aria-invalid={!!fieldErrors.slug?.length}
                disabled={pending}
              />
            </div>

            <p className="mt-1.5 text-xs text-muted-foreground">
              Keep the slug simple, unique, and URL-friendly.
            </p>

            <FieldError errors={fieldErrors.slug} />
          </div>
        </div>
      </section>

      <Separator />

      {/* Category Type */}
      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
            <Layers3 className="h-4 w-4" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">Category Classification</h3>
            <p className="text-xs text-muted-foreground">
              Change the type of content associated with this category.
            </p>
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="type" required>
            Category Type
          </FieldLabel>

          <select
            id="type"
            name="type"
            value={categoryType}
            onChange={(event) =>
              setCategoryType(event.target.value as CategoryType)
            }
            className={inputClass}
            disabled={pending}
          >
            <option value="PRODUCT">Product</option>
            <option value="SERVICE">Service</option>
            <option value="BOTH">Both Products & Services</option>
          </select>

          <FieldError errors={fieldErrors.type} />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            disabled={pending}
            onClick={() => setCategoryType("PRODUCT")}
            className={`rounded-xl border p-3 text-left transition-all ${
              categoryType === "PRODUCT"
                ? "border-blue-500 bg-blue-500/10 ring-1 ring-blue-500/20"
                : "border-border hover:border-blue-300"
            }`}
          >
            <Package className="mb-2 h-5 w-5 text-blue-600" />
            <p className="text-xs font-semibold">Product</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Physical and digital products.
            </p>
          </button>

          <button
            type="button"
            disabled={pending}
            onClick={() => setCategoryType("SERVICE")}
            className={`rounded-xl border p-3 text-left transition-all ${
              categoryType === "SERVICE"
                ? "border-purple-500 bg-purple-500/10 ring-1 ring-purple-500/20"
                : "border-border hover:border-purple-300"
            }`}
          >
            <BriefcaseBusiness className="mb-2 h-5 w-5 text-purple-600" />
            <p className="text-xs font-semibold">Service</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Services and bookings.
            </p>
          </button>

          <button
            type="button"
            disabled={pending}
            onClick={() => setCategoryType("BOTH")}
            className={`rounded-xl border p-3 text-left transition-all ${
              categoryType === "BOTH"
                ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/20"
                : "border-border hover:border-amber-300"
            }`}
          >
            <Layers3 className="mb-2 h-5 w-5 text-amber-600" />
            <p className="text-xs font-semibold">Both</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Products and services.
            </p>
          </button>
        </div>
      </section>

      <Separator />

      {/* Status */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
            <CheckCircle2 className="h-4 w-4" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">Visibility & Status</h3>
            <p className="text-xs text-muted-foreground">
              Control whether this category is available for use.
            </p>
          </div>
        </div>

        <label
          htmlFor="isActive"
          className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-4 transition-colors hover:bg-emerald-50/80 dark:border-emerald-900/40 dark:bg-emerald-950/10 dark:hover:bg-emerald-950/20"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-semibold">Active Category</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Enable this category so it can be used across your catalog.
              </p>
              <Badge
                className={
                  isActive
                    ? "mt-2 border-0 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300"
                    : "mt-2 border-0 bg-rose-500/10 text-rose-700 hover:bg-rose-500/10 dark:text-rose-300"
                }
              >
                {isActive ? "Currently Active" : "Currently Inactive"}
              </Badge>
            </div>
          </div>

          <input
            id="isActive"
            name="isActive"
            type="checkbox"
            checked={isActive}
            onChange={(event) => setIsActive(event.target.checked)}
            disabled={pending}
            className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"
          />
        </label>

        <FieldError errors={fieldErrors.isActive} />
      </section>

      {/* Response */}
      {message && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-xl border p-4 ${
            success
              ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
              : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"
          }`}
        >
          {success ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          ) : (
            <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
          )}

          <div>
            <p className="text-sm font-semibold">
              {success ? "Category updated" : "Update failed"}
            </p>
            <p className="mt-1 text-xs leading-5">{message}</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Badge
            variant="outline"
            className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
          >
            <Check className="mr-1 h-3 w-3" />
            Editable
          </Badge>
          Changes will be saved to this category.
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={() => {
              setCategoryType(category.type as CategoryType);
              setIsActive(category.isActive);
              setMessage("");
              setFieldErrors({});
              setSuccess(false);
            }}
            className="h-11"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Options
          </Button>

          <Button
            type="submit"
            disabled={pending}
            className="h-11 bg-[#a80707] px-6 text-white shadow-md shadow-[#a80707]/15 hover:bg-[#850606]"
          >
            {pending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : success ? (
              <>
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Updated Successfully
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Update Category
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
