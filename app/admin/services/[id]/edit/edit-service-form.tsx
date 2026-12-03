// "use client";

// import { useEffect, useState, useTransition } from "react";
// import { useActionState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import { Loader2, Trash2 } from "lucide-react";

// import {
//   deleteServiceAction,
//   updateServiceAction,
// } from "@/actions/services/actions";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";

// type ServiceCategory = {
//   id: string;
//   name: string;
// };

// type ServiceFormData = {
//   id: string;
//   name: string;
//   slug: string;
//   description: string;
//   image: string;
//   price: number;
//   pricingType: "FIXED" | "STARTING_FROM";
//   duration: number | null;
//   categoryId: string;
//   isActive: boolean;
//   isFeatured: boolean;
// };
// type ActionState = {
//   success: boolean;
//   message: string;
//   errors?: Record<string, string[]>;
// };

// interface EditServiceFormProps {
//   service: ServiceFormData;
//   categories: ServiceCategory[];
// }

// const initialState: ActionState = {
//   success: false,
//   message: "",
// };

// const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

// const ALLOWED_IMAGE_TYPES = [
//   "image/jpeg",
//   "image/png",
//   "image/webp",
//   "image/avif",
// ];

// export default function EditServiceForm({
//   service,
//   categories,
// }: EditServiceFormProps) {
//   const router = useRouter();

//   const [state, formAction, isPending] = useActionState(
//     updateServiceAction,
//     initialState,
//   );

//   const [preview, setPreview] = useState<string | null>(service.image || null);

//   const [imageError, setImageError] = useState("");
//   const [isDeleting, startDeleteTransition] = useTransition();

//   useEffect(() => {
//     return () => {
//       if (preview?.startsWith("blob:")) {
//         URL.revokeObjectURL(preview);
//       }
//     };
//   }, [preview]);

//   function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
//     const file = event.target.files?.[0];

//     setImageError("");

//     if (!file) {
//       setPreview(service.image || null);
//       return;
//     }

//     if (file.size > MAX_IMAGE_SIZE) {
//       setImageError("Image must be smaller than 5 MB.");
//       event.target.value = "";
//       setPreview(service.image || null);
//       return;
//     }

//     if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
//       setImageError("Only JPEG, PNG, WebP, and AVIF images are allowed.");
//       event.target.value = "";
//       setPreview(service.image || null);
//       return;
//     }

//     setPreview(URL.createObjectURL(file));
//   }

//   function getFieldError(field: string) {
//     return state.errors?.[field]?.[0];
//   }

//   function handleDelete() {
//     const confirmed = window.confirm(
//       `Are you sure you want to delete "${service.name}"? This action cannot be undone.`,
//     );

//     if (!confirmed) return;

//     startDeleteTransition(async () => {
//       const result = await deleteServiceAction(service.id);

//       if (!result.success) {
//         toast.error(result.message);
//         return;
//       }

//       toast.success(result.message);
//       router.push("/admin/services");
//       router.refresh();
//     });
//   }

//   return (
//     <form
//       action={formAction}
//       encType="multipart/form-data"
//       className="space-y-6 rounded-md bg-white p-6"
//     >
//       <input type="hidden" name="id" value={service.id} />

//       {state.message && (
//         <div
//           className={`rounded-md border p-3 text-sm ${
//             state.success
//               ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
//               : "border-destructive/30 bg-destructive/10 text-destructive"
//           }`}
//         >
//           {state.message}
//         </div>
//       )}

//       <div className="grid gap-6 md:grid-cols-2">
//         {/* SERVICE NAME */}
//         <div className="space-y-2">
//           <Label htmlFor="name">Service Name *</Label>
//           <Input
//             id="name"
//             name="name"
//             defaultValue={service.name}
//             placeholder="e.g. Website Development"
//             required
//             minLength={2}
//             maxLength={100}
//           />
//           {getFieldError("name") && (
//             <p className="text-sm text-destructive">{getFieldError("name")}</p>
//           )}
//         </div>

//         {/* SLUG */}
//         <div className="space-y-2">
//           <Label htmlFor="slug">Slug</Label>
//           <Input
//             id="slug"
//             name="slug"
//             defaultValue={service.slug}
//             placeholder="website-development"
//           />
//           <p className="text-xs text-muted-foreground">
//             Leave blank to generate automatically.
//           </p>
//           {getFieldError("slug") && (
//             <p className="text-sm text-destructive">{getFieldError("slug")}</p>
//           )}
//         </div>

//         {/* CATEGORY */}
//         <div className="space-y-2">
//           <Label htmlFor="categoryId">Category *</Label>
//           <select
//             id="categoryId"
//             name="categoryId"
//             required
//             defaultValue={service.categoryId}
//             className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
//           >
//             <option value="" disabled>
//               Select a category
//             </option>
//             {categories.map((category) => (
//               <option key={category.id} value={category.id}>
//                 {category.name}
//               </option>
//             ))}
//           </select>
//           {getFieldError("categoryId") && (
//             <p className="text-sm text-destructive">
//               {getFieldError("categoryId")}
//             </p>
//           )}
//         </div>

//         {/* PRICE */}
//         <div className="space-y-2">
//           <Label htmlFor="price">Starting Price (₹) *</Label>
//           <Input
//             id="price"
//             name="price"
//             type="number"
//             defaultValue={service.price}
//             placeholder="0.00"
//             min="0"
//             step="0.01"
//             required
//           />
//           {getFieldError("price") && (
//             <p className="text-sm text-destructive">{getFieldError("price")}</p>
//           )}
//         </div>

//         {/* DURATION */}
//         <div className="space-y-2">
//           <Label htmlFor="duration">Duration (minutes)</Label>
//           <Input
//             id="duration"
//             name="duration"
//             type="number"
//             defaultValue={service.duration ?? ""}
//             placeholder="e.g. 60"
//             min="1"
//             step="1"
//           />
//           {getFieldError("duration") && (
//             <p className="text-sm text-destructive">
//               {getFieldError("duration")}
//             </p>
//           )}
//         </div>
//       </div>

//       {/* SERVICE IMAGE */}
//       <div className="space-y-3">
//         <div className="space-y-1">
//           <Label htmlFor="image">Service Image</Label>
//           <p className="text-sm text-muted-foreground">
//             Upload a new image to replace the current one. Leave empty to keep
//             the existing image.
//           </p>
//         </div>

//         <Input
//           id="image"
//           name="image"
//           type="file"
//           accept="image/jpeg,image/png,image/webp,image/avif"
//           onChange={handleImageChange}
//           className="cursor-pointer"
//         />

//         <p className="text-xs text-muted-foreground">
//           JPEG, PNG, WebP or AVIF. Maximum size: 5 MB. Recommended aspect ratio:
//           5:3.
//         </p>

//         {imageError && <p className="text-sm text-destructive">{imageError}</p>}

//         {getFieldError("image") && (
//           <p className="text-sm text-destructive">{getFieldError("image")}</p>
//         )}

//         {preview && (
//           <div className="relative mt-3 aspect-[5/3] w-full max-w-xl overflow-hidden rounded-xl border bg-muted">
//             <Image
//               src={preview}
//               alt={service.name}
//               fill
//               unoptimized={preview.startsWith("blob:")}
//               className="object-cover"
//               sizes="(max-width: 768px) 100vw, 576px"
//             />

//             <div className="absolute bottom-3 left-3 rounded-md bg-black/60 px-3 py-1 text-xs text-white">
//               {preview.startsWith("blob:")
//                 ? "New Image Preview"
//                 : "Current Service Image"}
//             </div>
//           </div>
//         )}
//       </div>
//       {/* PRICING TYPE */}
//       <div className="space-y-2">
//         <Label htmlFor="pricingType">Pricing Type *</Label>
//         <select
//           id="pricingType"
//           name="pricingType"
//           defaultValue={service.pricingType ?? "STARTING_FROM"}
//           required
//           className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
//         >
//           <option value="FIXED">Fixed Price</option>
//           <option value="STARTING_FROM">Starting From</option>
//         </select>

//         <p className="text-xs text-muted-foreground">
//           Choose whether the displayed price is final or an estimated starting
//           price.
//         </p>

//         {getFieldError("pricingType") && (
//           <p className="text-sm text-destructive">
//             {getFieldError("pricingType")}
//           </p>
//         )}
//       </div>

//       {/* DESCRIPTION */}
//       <div className="space-y-2">
//         <Label htmlFor="description">Description</Label>
//         <Textarea
//           id="description"
//           name="description"
//           defaultValue={service.description}
//           placeholder="Describe the service..."
//           rows={5}
//           maxLength={2000}
//         />
//         {getFieldError("description") && (
//           <p className="text-sm text-destructive">
//             {getFieldError("description")}
//           </p>
//         )}
//       </div>
//       {/* FEATURED STATUS */}
//       <div className="flex items-center gap-3">
//         <input
//           id="isFeatured"
//           name="isFeatured"
//           type="checkbox"
//           value="true"
//           defaultChecked={service.isFeatured}
//           className="size-4 rounded border-input"
//         />
//         <div>
//           <Label htmlFor="isFeatured">Feature on homepage</Label>
//           <p className="text-xs text-muted-foreground">
//             Display this service in the homepage featured section.
//           </p>
//         </div>
//       </div>
//       {/* ACTIVE STATUS */}
//       <div className="flex items-center gap-3">
//         <input
//           id="isActive"
//           name="isActive"
//           type="checkbox"
//           value="true"
//           defaultChecked={service.isActive}
//           className="size-4 rounded border-input"
//         />
//         <Label htmlFor="isActive">Active service</Label>
//       </div>

//       {/* ACTIONS */}
//       <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
//         <Button
//           type="button"
//           variant="destructive"
//           onClick={handleDelete}
//           disabled={isDeleting || isPending}
//         >
//           {isDeleting ? (
//             <>
//               <Loader2 className="mr-2 size-4 animate-spin" />
//               Deleting...
//             </>
//           ) : (
//             <>
//               <Trash2 className="mr-2 size-4" />
//               Delete Service
//             </>
//           )}
//         </Button>

//         <div className="flex flex-col-reverse gap-3 sm:flex-row">
//           <Button variant="outline">
//             <Link href="/admin/services">Cancel</Link>
//           </Button>

//           <Button
//             type="submit"
//             disabled={isPending || isDeleting || !!imageError}
//           >
//             {isPending ? (
//               <>
//                 <Loader2 className="mr-2 size-4 animate-spin" />
//                 Uploading & Saving...
//               </>
//             ) : (
//               "Update Service"
//             )}
//           </Button>
//         </div>
//       </div>
//     </form>
//   );
// }

"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import type { ChangeEvent, ElementType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertCircle,
  AlertTriangle,
  BadgeIndianRupee,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileText,
  ImagePlus,
  LoaderCircle,
  Save,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import {
  deleteServiceAction,
  updateServiceAction,
} from "@/actions/services/actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ServiceCategory = {
  id: string;
  name: string;
};

type ServiceFormData = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  price: number;
  pricingType: "FIXED" | "STARTING_FROM";
  duration: number | null;
  categoryId: string;
  isActive: boolean;
  isFeatured: boolean;
};

type ActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

interface EditServiceFormProps {
  service: ServiceFormData;
  categories: ServiceCategory[];
}

const initialState: ActionState = {
  success: false,
  message: "",
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

function FormSection({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: ElementType;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-5">
      <div className="flex items-start gap-3 border-b border-[#eadfce] pb-4 dark:border-[#57302b]">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f9e9d6] text-[#a80707] dark:bg-[#49201a] dark:text-[#f2b84b]">
          <Icon className="size-5" />
        </div>

        <div>
          <h3 className="font-bold text-[#5c201d] dark:text-[#f8e9d0]">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#92786b] dark:text-[#bda195]">
            {description}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p className="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
      <AlertCircle className="size-3.5 shrink-0" />
      {message}
    </p>
  );
}

const inputClass =
  "h-11 rounded-xl border-[#e3d5c2] bg-[#fffdf9] text-[#5c201d] shadow-sm placeholder:text-[#b8a89b] focus-visible:border-[#a80707] focus-visible:ring-[#a80707]/20 dark:border-[#57302b] dark:bg-[#1f0c0b] dark:text-[#f8e9d0] dark:placeholder:text-[#8f7267] dark:focus-visible:border-[#f2b84b] dark:focus-visible:ring-[#f2b84b]/20";

const selectClass =
  "flex h-11 w-full rounded-xl border border-[#e3d5c2] bg-[#fffdf9] px-3 py-2 text-sm text-[#5c201d] shadow-sm outline-none transition focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/20 dark:border-[#57302b] dark:bg-[#1f0c0b] dark:text-[#f8e9d0] dark:focus:border-[#f2b84b] dark:focus:ring-[#f2b84b]/20";

export default function EditServiceForm({
  service,
  categories,
}: EditServiceFormProps) {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    updateServiceAction,
    initialState,
  );

  const [preview, setPreview] = useState<string | null>(service.image || null);

  const [imageError, setImageError] = useState("");
  const [isDeleting, startDeleteTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function getFieldError(field: string) {
    return state.errors?.[field]?.[0];
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    setImageError("");

    if (!file) {
      setPreview(service.image || null);
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Image must be smaller than 5 MB.");
      event.target.value = "";
      setPreview(service.image || null);
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setImageError("Only JPEG, PNG, WebP, and AVIF images are allowed.");
      event.target.value = "";
      setPreview(service.image || null);
      return;
    }

    setPreview(URL.createObjectURL(file));
  }

  function removeNewImage() {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setPreview(service.image || null);
    setImageError("");
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${service.name}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    startDeleteTransition(async () => {
      try {
        const result = await deleteServiceAction(service.id);

        if (!result.success) {
          toast.error(result.message);
          return;
        }

        toast.success(result.message);
        router.push("/admin/services");
        router.refresh();
      } catch {
        toast.error("Unable to delete this service. Please try again.");
      }
    });
  }

  return (
    <form
      action={formAction}
      encType="multipart/form-data"
      className="overflow-hidden rounded-3xl border border-[#e8dccb] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]"
    >
      <input type="hidden" name="id" value={service.id} />

      <div className="flex flex-col gap-3 border-b border-[#eee4d6] bg-gradient-to-r from-[#fffaf0] to-white px-6 py-5 dark:border-[#57302b] dark:from-[#351613] dark:to-[#2b1110] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-[#c89222]" />
            <span className="text-xs font-bold tracking-[0.15em] text-[#a80707] dark:text-[#f2b84b]">
              UPDATE SERVICE
            </span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-[#5c201d] dark:text-[#f8e9d0]">
            Service Information
          </h2>
          <p className="mt-1 text-xs text-[#92786b] dark:text-[#bda195]">
            Make changes to your existing service.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-[#e8d8b8] bg-[#fff8e9] px-3 py-1.5 text-xs font-semibold text-[#986a18] dark:border-[#765322] dark:bg-[#3c2912] dark:text-[#f2c66f] sm:self-center">
          <span className="size-2 rounded-full bg-emerald-500" />
          Editing existing service
        </div>
      </div>

      <div className="space-y-9 p-5 sm:p-8">
        {state.message && (
          <div
            role="status"
            className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
              state.success
                ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
            }`}
          >
            {state.success ? (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 size-5 shrink-0" />
            )}
            <p>{state.message}</p>
          </div>
        )}

        <FormSection
          icon={BriefcaseBusiness}
          title="Basic Information"
          description="Update the service name, category, and URL identifier."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-[#5c201d] dark:text-[#f1d9c3]"
              >
                Service Name *
              </Label>
              <Input
                id="name"
                name="name"
                defaultValue={service.name}
                placeholder="e.g. Website Development"
                required
                minLength={2}
                maxLength={100}
                className={inputClass}
              />
              <FieldError message={getFieldError("name")} />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="slug"
                className="text-[#5c201d] dark:text-[#f1d9c3]"
              >
                URL Slug
              </Label>
              <Input
                id="slug"
                name="slug"
                defaultValue={service.slug}
                placeholder="website-development"
                className={inputClass}
              />
              <p className="text-xs text-[#92786b] dark:text-[#bda195]">
                Leave blank to generate the slug automatically.
              </p>
              <FieldError message={getFieldError("slug")} />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="categoryId"
                className="text-[#5c201d] dark:text-[#f1d9c3]"
              >
                Service Category *
              </Label>
              <select
                id="categoryId"
                name="categoryId"
                required
                defaultValue={service.categoryId}
                className={selectClass}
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
              <FieldError message={getFieldError("categoryId")} />
            </div>
          </div>
        </FormSection>

        <FormSection
          icon={BadgeIndianRupee}
          title="Pricing & Duration"
          description="Configure the service price and estimated completion time."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="price"
                className="text-[#5c201d] dark:text-[#f1d9c3]"
              >
                Starting Price (₹) *
              </Label>
              <Input
                id="price"
                name="price"
                type="number"
                defaultValue={service.price}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
                className={inputClass}
              />
              <FieldError message={getFieldError("price")} />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="pricingType"
                className="text-[#5c201d] dark:text-[#f1d9c3]"
              >
                Pricing Type *
              </Label>
              <select
                id="pricingType"
                name="pricingType"
                defaultValue={service.pricingType ?? "STARTING_FROM"}
                required
                className={selectClass}
              >
                <option value="FIXED">Fixed Price</option>
                <option value="STARTING_FROM">Starting From</option>
              </select>
              <p className="text-xs text-[#92786b] dark:text-[#bda195]">
                Choose whether the displayed price is final or an estimated
                starting price.
              </p>
              <FieldError message={getFieldError("pricingType")} />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="duration"
                className="text-[#5c201d] dark:text-[#f1d9c3]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-3.5" />
                  Duration (minutes)
                </span>
              </Label>
              <Input
                id="duration"
                name="duration"
                type="number"
                defaultValue={service.duration ?? ""}
                placeholder="e.g. 60"
                min="1"
                step="1"
                className={inputClass}
              />
              <FieldError message={getFieldError("duration")} />
            </div>
          </div>
        </FormSection>

        <FormSection
          icon={ImagePlus}
          title="Service Image"
          description="Replace the existing image or keep the current one."
        >
          <div className="space-y-4">
            <input
              ref={fileInputRef}
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleImageChange}
              className="sr-only"
            />

            {preview ? (
              <div className="relative max-w-2xl overflow-hidden rounded-2xl border border-[#e8dccb] bg-[#f8f3eb] dark:border-[#57302b] dark:bg-[#1f0c0b]">
                <div className="relative aspect-[5/3] w-full">
                  <Image
                    src={preview}
                    alt={service.name}
                    fill
                    unoptimized={preview.startsWith("blob:")}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 672px"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8dccb] bg-white p-3 dark:border-[#57302b] dark:bg-[#2b1110]">
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="size-4 shrink-0" />
                    {preview.startsWith("blob:")
                      ? "New image selected"
                      : "Current service image"}
                  </div>

                  {preview.startsWith("blob:") && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={removeNewImage}
                      className="rounded-lg border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:hover:bg-red-950"
                    >
                      <X className="mr-1.5 size-3.5" />
                      Undo image change
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#ddcbb1] bg-[#fffaf2] px-5 py-10 text-center transition hover:border-[#a80707] hover:bg-[#fff5e8] dark:border-[#654139] dark:bg-[#1f0c0b] dark:hover:border-[#f2b84b] dark:hover:bg-[#321512]"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[#f8e9d6] text-[#a80707] dark:bg-[#49201a] dark:text-[#f2b84b]">
                  <Upload className="size-6" />
                </div>
                <span className="mt-4 text-sm font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                  Click to upload service image
                </span>
                <span className="mt-1 text-xs text-[#92786b] dark:text-[#bda195]">
                  JPEG, PNG, WebP or AVIF
                </span>
              </button>
            )}

            <p className="text-xs text-[#92786b] dark:text-[#bda195]">
              Maximum file size: 5 MB. Recommended aspect ratio: 5:3 landscape.
              Leave the image unchanged to retain the existing one.
            </p>

            {imageError && <FieldError message={imageError} />}
            <FieldError message={getFieldError("image")} />
          </div>
        </FormSection>

        <FormSection
          icon={FileText}
          title="Description"
          description="Explain what customers can expect from this service."
        >
          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="text-[#5c201d] dark:text-[#f1d9c3]"
            >
              Service Description
            </Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={service.description}
              placeholder="Describe the service, its benefits, and what is included..."
              rows={5}
              maxLength={2000}
              className="resize-y rounded-xl border-[#e3d5c2] bg-[#fffdf9] text-[#5c201d] placeholder:text-[#b8a89b] focus-visible:border-[#a80707] focus-visible:ring-[#a80707]/20 dark:border-[#57302b] dark:bg-[#1f0c0b] dark:text-[#f8e9d0] dark:placeholder:text-[#8f7267] dark:focus-visible:border-[#f2b84b]"
            />
            <FieldError message={getFieldError("description")} />
          </div>
        </FormSection>

        <FormSection
          icon={Tag}
          title="Visibility & Promotion"
          description="Control whether this service is active and featured."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label
              htmlFor="isActive"
              className="flex cursor-pointer items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 transition hover:bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40"
            >
              <input
                id="isActive"
                name="isActive"
                type="checkbox"
                value="true"
                defaultChecked={service.isActive}
                className="mt-1 size-4 accent-emerald-600"
              />
              <span>
                <span className="block text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  Active Service
                </span>
                <span className="mt-1 block text-xs leading-5 text-emerald-700/80 dark:text-emerald-400/80">
                  Make this service available to customers.
                </span>
              </span>
            </label>

            <label
              htmlFor="isFeatured"
              className="flex cursor-pointer items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 transition hover:bg-amber-50 dark:border-amber-900 dark:bg-amber-950/20 dark:hover:bg-amber-950/40"
            >
              <input
                id="isFeatured"
                name="isFeatured"
                type="checkbox"
                value="true"
                defaultChecked={service.isFeatured}
                className="mt-1 size-4 accent-amber-600"
              />
              <span>
                <span className="block text-sm font-bold text-amber-800 dark:text-amber-300">
                  Feature on Homepage
                </span>
                <span className="mt-1 block text-xs leading-5 text-amber-700/80 dark:text-amber-400/80">
                  Highlight this service in the homepage featured section.
                </span>
              </span>
            </label>
          </div>
        </FormSection>

        <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 dark:border-red-900 dark:bg-red-950/20">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
              <AlertTriangle className="size-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-red-800 dark:text-red-300">
                Danger Zone
              </h3>
              <p className="mt-1 text-xs leading-5 text-red-700/80 dark:text-red-400/80">
                Deleting this service is permanent and cannot be undone.
              </p>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleDelete}
                disabled={isDeleting || isPending}
                className="mt-3 rounded-lg"
              >
                {isDeleting ? (
                  <>
                    <LoaderCircle className="mr-2 size-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="mr-2 size-4" />
                    Delete Service
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[#eee4d6] bg-[#fffaf2] px-5 py-5 dark:border-[#57302b] dark:bg-[#351613] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-xs text-[#92786b] dark:text-[#bda195]">
          Changes will be saved to this service.
        </p>

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-xl border-[#ddcbb1] bg-white px-5 text-[#702722] hover:bg-[#fff5e8] dark:border-[#654139] dark:bg-[#2b1110] dark:text-[#f2b84b] dark:hover:bg-[#49201a]"
          >
            <Link href="/admin/services">Cancel</Link>
          </Button>

          <Button
            type="submit"
            disabled={isPending || isDeleting || !!imageError}
            className="h-11 rounded-xl bg-[#a80707] px-6 font-semibold text-white shadow-md shadow-[#a80707]/15 transition hover:bg-[#850606] disabled:opacity-60 dark:bg-[#f2b84b] dark:text-[#35120e] dark:hover:bg-[#e4a72f]"
          >
            {isPending ? (
              <>
                <LoaderCircle className="mr-2 size-4 animate-spin" />
                Uploading & Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 size-4" />
                Update Service
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
