// "use client";

// import { useState } from "react";

// type Props = {
//   parentCategories?: {
//     id: string;
//     name: string;
//   }[];
// };

// export default function CreateCategoryForm({ parentCategories = [] }: Props) {
//   const [pending, setPending] = useState(false);
//   const [message, setMessage] = useState("");
//   const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
//   const [success, setSuccess] = useState(false);

//   async function handleSubmit(formData: FormData) {
//     setPending(true);
//     setMessage("");
//     setFieldErrors({});
//     setSuccess(false);

//     try {
//       const response = await fetch("/api/v1/categories", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({
//           name: String(formData.get("name") || "").trim(),
//           slug: String(formData.get("slug") || "").trim() || undefined,
//           type: formData.get("type"),
//           isActive: formData.get("isActive") === "on",
//         }),
//       });

//       const contentType = response.headers.get("content-type") || "";

//       if (!contentType.includes("application/json")) {
//         const responseText = await response.text();

//         console.error("Unexpected API response:", {
//           status: response.status,
//           response: responseText,
//         });

//         throw new Error(
//           response.status === 404
//             ? "Categories API not found. Please create app/api/categories/route.ts."
//             : `Server returned an invalid response (HTTP ${response.status}).`,
//         );
//       }

//       const result = await response.json();

//       setMessage(
//         result.message ||
//           result.error ||
//           (response.ok
//             ? "Category created successfully."
//             : "Something went wrong."),
//       );

//       setSuccess(response.ok && result.success === true);

//       if (result.fieldErrors) {
//         setFieldErrors(result.fieldErrors);
//       }

//       if (response.ok && result.success === true) {
//         document.querySelector<HTMLFormElement>("form[action]")?.reset();
//       }
//     } catch (error) {
//       console.error("Create category error:", error);

//       setMessage(
//         error instanceof Error
//           ? error.message
//           : "Unable to connect to the server.",
//       );
//     } finally {
//       setPending(false);
//     }
//   }

//   return (
//     <form action={handleSubmit} className="space-y-5">
//       <div>
//         <label htmlFor="name">Category Name *</label>
//         <input
//           id="name"
//           name="name"
//           required
//           minLength={2}
//           maxLength={100}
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
//           defaultValue="BOTH"
//           className="w-full rounded-md border px-3 py-2"
//         >
//           <option value="PRODUCT">Product</option>
//           <option value="SERVICE">Service</option>
//           <option value="BOTH">Both</option>
//         </select>
//       </div>

//       <div>
//         <label htmlFor="parentId">Parent Category</label>
//         <select
//           id="parentId"
//           name="parentId"
//           defaultValue=""
//           className="w-full rounded-md border px-3 py-2"
//         >
//           <option value="">None (Top-level category)</option>
//           {parentCategories.map((category) => (
//             <option key={category.id} value={category.id}>
//               {category.name}
//             </option>
//           ))}
//         </select>
//         {fieldErrors.parentId?.map((error) => (
//           <p key={error} className="text-sm text-red-600">
//             {error}
//           </p>
//         ))}
//       </div>

//       <div className="flex items-center gap-2">
//         <input id="isActive" name="isActive" type="checkbox" defaultChecked />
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
//         {pending ? "Creating..." : "Create Category"}
//       </button>
//     </form>
//   );
// }

"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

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
  FolderPlus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type Props = {
  parentCategories?: {
    id: string;
    name: string;
  }[];
};

type ApiResult = {
  success?: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

const inputClass =
  "h-11 w-full bg-white rounded-xl border border-input bg-background px-3.5 text-sm shadow-sm outline-none transition placeholder:text-muted-foreground focus-visible:border-[#a80707] focus-visible:ring-2 focus-visible:ring-[#a80707]/15 disabled:cursor-not-allowed disabled:opacity-60";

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

export default function CreateCategoryForm({ parentCategories = [] }: Props) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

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
            ? "Categories API not found. Please check your API route."
            : `Server returned an invalid response (HTTP ${response.status}).`,
        );
      }

      const result = (await response.json()) as ApiResult;

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }

      const isSuccessful = response.ok && result.success === true;

      setSuccess(isSuccessful);
      setMessage(
        result.message ||
          result.error ||
          (isSuccessful
            ? "Category created successfully."
            : "Unable to create category. Please check the details."),
      );

      if (isSuccessful) {
        formRef.current?.reset();
        router.refresh();
      }
    } catch (error) {
      console.error("Create category error:", error);

      setSuccess(false);
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-7">
      {/* Basic information */}
      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
            <Tag className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Basic Information</h3>
            <p className="text-xs text-muted-foreground">
              Give your category a recognizable name and URL slug.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Name */}
          <div className="sm:col-span-2">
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
              placeholder="e.g. Astrology Services"
              className={inputClass}
              aria-invalid={!!fieldErrors.name?.length}
              disabled={pending}
            />

            <p className="mt-1.5 text-xs text-muted-foreground">
              Use a clear name that describes the category.
            </p>

            <FieldError errors={fieldErrors.name} />
          </div>

          {/* Slug */}
          <div className="sm:col-span-2">
            <FieldLabel htmlFor="slug">Category Slug</FieldLabel>

            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                <Folder className="h-4 w-4" />
              </div>

              <input
                id="slug"
                name="slug"
                type="text"
                maxLength={120}
                placeholder="e.g. astrology-services"
                className={`${inputClass} pl-10`}
                aria-invalid={!!fieldErrors.slug?.length}
                disabled={pending}
              />
            </div>

            <p className="mt-1.5 text-xs text-muted-foreground">
              Leave empty if your API automatically generates a slug.
            </p>

            <FieldError errors={fieldErrors.slug} />
          </div>
        </div>
      </section>

      <Separator />

      {/* Category classification */}
      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
            <Layers3 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Category Classification</h3>
            <p className="text-xs text-muted-foreground">
              Choose what kind of content belongs to this category.
            </p>
          </div>
        </div>

        {/* Type */}
        <div>
          <FieldLabel htmlFor="type" required>
            Category Type
          </FieldLabel>

          <select
            id="type"
            name="type"
            defaultValue="BOTH"
            className={inputClass}
            disabled={pending}
          >
            <option value="PRODUCT">Product</option>
            <option value="SERVICE">Service</option>
            <option value="BOTH">Both Products & Services</option>
          </select>

          <p className="mt-1.5 text-xs text-muted-foreground">
            Select whether this category is used for products, services, or
            both.
          </p>

          <FieldError errors={fieldErrors.type} />
        </div>

        {/* Type information cards */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-blue-200/70 bg-blue-50/60 p-3 dark:border-blue-900/50 dark:bg-blue-950/20">
            <Package className="mb-2 h-5 w-5 text-blue-600" />
            <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
              Product
            </p>
            <p className="mt-1 text-[11px] leading-4 text-blue-700/80 dark:text-blue-400">
              Physical or digital products.
            </p>
          </div>

          <div className="rounded-xl border border-purple-200/70 bg-purple-50/60 p-3 dark:border-purple-900/50 dark:bg-purple-950/20">
            <BriefcaseBusiness className="mb-2 h-5 w-5 text-purple-600" />
            <p className="text-xs font-semibold text-purple-800 dark:text-purple-300">
              Service
            </p>
            <p className="mt-1 text-[11px] leading-4 text-purple-700/80 dark:text-purple-400">
              Services and bookings.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/20">
            <Layers3 className="mb-2 h-5 w-5 text-amber-600" />
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
              Both
            </p>
            <p className="mt-1 text-[11px] leading-4 text-amber-700/80 dark:text-amber-400">
              Products and services.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Parent category */}
      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <FolderTree className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Category Hierarchy</h3>
            <p className="text-xs text-muted-foreground">
              Optionally place this category under another category.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Visibility */}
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
                Make this category available for use immediately after creation.
              </p>
            </div>
          </div>

          <input
            id="isActive"
            name="isActive"
            type="checkbox"
            defaultChecked
            disabled={pending}
            className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"
          />
        </label>
      </section>

      {/* Response message */}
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
              {success ? "Category created" : "Unable to create category"}
            </p>
            <p className="mt-1 text-xs leading-5">{message}</p>
          </div>
        </div>
      )}

      {/* Submit section */}
      <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Badge
            variant="outline"
            className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
          >
            <Check className="mr-1 h-3 w-3" />
            Ready
          </Badge>
          Fields marked with * are required.
        </div>

        <Button
          type="submit"
          disabled={pending}
          className="h-11 bg-[#a80707] px-6 text-white shadow-md shadow-[#a80707]/15 hover:bg-[#850606] dark:bg-[#a80707] dark:hover:bg-[#850606]"
        >
          {pending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating Category...
            </>
          ) : success ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Create Another Category
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          ) : (
            <>
              <FolderPlus className="mr-2 h-4 w-4" />
              Create Category
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
