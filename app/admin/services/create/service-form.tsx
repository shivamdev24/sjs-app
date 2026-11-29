// "use client";

// import { useActionState } from "react";

// import { createServiceAction } from "@/actions/services/actions";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";

// type ServiceCategory = {
//   id: string;
//   name: string;
// };

// type ActionState = {
//   success: boolean;
//   message: string;
//   errors?: Record<string, string[]>;
// };

// const initialState: ActionState = {
//   success: false,
//   message: "",
// };

// interface ServiceFormProps {
//   categories: ServiceCategory[];
// }

// export default function ServiceForm({ categories }: ServiceFormProps) {
//   const [state, formAction, isPending] = useActionState(
//     createServiceAction,
//     initialState,
//   );

//   function getFieldError(field: string) {
//     return state.errors?.[field]?.[0];
//   }

//   return (
//     <form action={formAction} className="space-y-6 p-6 rounded-md bg-white">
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
//         <div className="space-y-2">
//           <Label htmlFor="name">Service Name *</Label>
//           <Input
//             id="name"
//             name="name"
//             placeholder="e.g. Website Development"
//             required
//             minLength={2}
//             maxLength={100}
//           />
//           {getFieldError("name") && (
//             <p className="text-sm text-destructive">{getFieldError("name")}</p>
//           )}
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="slug">Slug</Label>
//           <Input id="slug" name="slug" placeholder="website-development" />
//           <p className="text-xs text-muted-foreground">
//             Leave blank to generate automatically.
//           </p>
//           {getFieldError("slug") && (
//             <p className="text-sm text-destructive">{getFieldError("slug")}</p>
//           )}
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="categoryId">Category *</Label>
//           <select
//             id="categoryId"
//             name="categoryId"
//             required
//             defaultValue=""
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

//         <div className="space-y-2">
//           <Label htmlFor="price">Price (₹) *</Label>
//           <Input
//             id="price"
//             name="price"
//             type="number"
//             placeholder="0.00"
//             min="0"
//             step="0.01"
//             required
//           />
//           {getFieldError("price") && (
//             <p className="text-sm text-destructive">{getFieldError("price")}</p>
//           )}
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="duration">Duration (minutes)</Label>
//           <Input
//             id="duration"
//             name="duration"
//             type="number"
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

//         {/* <div className="space-y-2">
//           <Label htmlFor="image">Image URL</Label>
//           <Input
//             id="image"
//             name="image"
//             type="url"
//             placeholder="https://example.com/image.jpg"
//           />
//           {getFieldError("image") && (
//             <p className="text-sm text-destructive">{getFieldError("image")}</p>
//           )}
//         </div> */}
//       </div>

//       <div className="space-y-2">
//         <Label htmlFor="description">Description</Label>
//         <Textarea
//           id="description"
//           name="description"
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

//       <div className="flex items-center gap-3">
//         <input
//           id="isActive"
//           name="isActive"
//           type="checkbox"
//           value="true"
//           defaultChecked
//           className="size-4 rounded border-input"
//         />
//         <Label htmlFor="isActive">Active service</Label>
//       </div>

//       <div className="flex justify-end">
//         <Button type="submit" disabled={isPending}>
//           {isPending ? "Creating..." : "Create Service"}
//         </Button>
//       </div>
//     </form>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useActionState } from "react";

import { createServiceAction } from "@/actions/services/actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ServiceCategory = {
  id: string;
  name: string;
};

type ActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

const initialState: ActionState = {
  success: false,
  message: "",
};

interface ServiceFormProps {
  categories: ServiceCategory[];
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

export default function ServiceForm({ categories }: ServiceFormProps) {
  const [state, formAction, isPending] = useActionState(
    createServiceAction,
    initialState,
  );

  const [preview, setPreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    setImageError("");

    if (!file) {
      setPreview(null);
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Image must be smaller than 5 MB.");
      event.target.value = "";
      setPreview(null);
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setImageError("Only JPEG, PNG, WebP, and AVIF images are allowed.");
      event.target.value = "";
      setPreview(null);
      return;
    }

    setPreview(URL.createObjectURL(file));
  }

  function getFieldError(field: string) {
    return state.errors?.[field]?.[0];
  }

  return (
    <form
      action={formAction}
      encType="multipart/form-data"
      className="space-y-6 rounded-md bg-white p-6"
    >
      {state.message && (
        <div
          className={`rounded-md border p-3 text-sm ${
            state.success
              ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
              : "border-destructive/30 bg-destructive/10 text-destructive"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* SERVICE NAME */}
        <div className="space-y-2">
          <Label htmlFor="name">Service Name *</Label>
          <Input
            id="name"
            name="name"
            placeholder="e.g. Kundli Matching"
            required
            minLength={2}
            maxLength={100}
          />
          {getFieldError("name") && (
            <p className="text-sm text-destructive">{getFieldError("name")}</p>
          )}
        </div>
        {/* FEATURED STATUS */}
        <div className="flex items-center gap-3">
          <input
            id="isFeatured"
            name="isFeatured"
            type="checkbox"
            value="true"
            className="size-4 rounded border-input"
          />
          <div>
            <Label htmlFor="isFeatured">Feature on homepage</Label>
            <p className="text-xs text-muted-foreground">
              Display this service in the homepage featured section.
            </p>
          </div>
        </div>

        {/* SLUG */}
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" name="slug" placeholder="kundli-matching" />
          <p className="text-xs text-muted-foreground">
            Leave blank to generate automatically.
          </p>
          {getFieldError("slug") && (
            <p className="text-sm text-destructive">{getFieldError("slug")}</p>
          )}
        </div>

        {/* CATEGORY */}
        <div className="space-y-2">
          <Label htmlFor="categoryId">Category *</Label>
          <select
            id="categoryId"
            name="categoryId"
            required
            defaultValue=""
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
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
          {getFieldError("categoryId") && (
            <p className="text-sm text-destructive">
              {getFieldError("categoryId")}
            </p>
          )}
        </div>

        {/* PRICE */}
        <div className="space-y-2">
          <Label htmlFor="price">Starting Price (₹) *</Label>
          <Input
            id="price"
            name="price"
            type="number"
            placeholder="1100"
            min="0"
            step="0.01"
            required
          />
          {getFieldError("price") && (
            <p className="text-sm text-destructive">{getFieldError("price")}</p>
          )}
        </div>

        {/* DURATION */}
        <div className="space-y-2">
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Input
            id="duration"
            name="duration"
            type="number"
            placeholder="e.g. 60"
            min="1"
            step="1"
          />
          {getFieldError("duration") && (
            <p className="text-sm text-destructive">
              {getFieldError("duration")}
            </p>
          )}
        </div>
      </div>
      {/* PRICING TYPE */}
      <div className="space-y-2">
        <Label htmlFor="pricingType">Pricing Type *</Label>
        <select
          id="pricingType"
          name="pricingType"
          defaultValue="STARTING_FROM"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="FIXED">Fixed Price</option>
          <option value="STARTING_FROM">Starting From</option>
        </select>
        <p className="text-xs text-muted-foreground">
          Choose whether the displayed price is final or an estimated starting
          price.
        </p>
        {getFieldError("pricingType") && (
          <p className="text-sm text-destructive">
            {getFieldError("pricingType")}
          </p>
        )}
      </div>

      {/* SERVICE IMAGE */}
      <div className="space-y-3">
        <div className="space-y-1">
          <Label htmlFor="image">Service Image *</Label>
          <p className="text-sm text-muted-foreground">
            Upload an image for your service card. A 5:3 landscape image is
            recommended.
          </p>
        </div>

        <Input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          required
          onChange={handleImageChange}
          className="cursor-pointer"
        />

        <p className="text-xs text-muted-foreground">
          JPEG, PNG, WebP or AVIF. Maximum size: 5 MB.
        </p>

        {imageError && <p className="text-sm text-destructive">{imageError}</p>}

        {getFieldError("image") && (
          <p className="text-sm text-destructive">{getFieldError("image")}</p>
        )}

        {preview && (
          <div className="relative mt-3 aspect-[5/3] w-full max-w-xl overflow-hidden rounded-xl border bg-muted">
            <Image
              src={preview}
              alt="Service image preview"
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 576px"
            />
            <div className="absolute bottom-3 left-3 rounded-md bg-black/60 px-3 py-1 text-xs text-white">
              Image Preview
            </div>
          </div>
        )}
      </div>

      {/* DESCRIPTION */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          placeholder="Describe the service..."
          rows={5}
          maxLength={2000}
        />
        {getFieldError("description") && (
          <p className="text-sm text-destructive">
            {getFieldError("description")}
          </p>
        )}
      </div>

      {/* ACTIVE STATUS */}
      <div className="flex items-center gap-3">
        <input
          id="isActive"
          name="isActive"
          type="checkbox"
          value="true"
          defaultChecked
          className="size-4 rounded border-input"
        />
        <Label htmlFor="isActive">Active service</Label>
      </div>

      {/* SUBMIT */}
      <div className="flex justify-end">
        <Button type="submit" disabled={isPending || !!imageError}>
          {isPending ? "Uploading & Creating..." : "Create Service"}
        </Button>
      </div>
    </form>
  );
}
