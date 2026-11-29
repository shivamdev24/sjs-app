"use client";

import { useEffect, useState, useTransition } from "react";
import { useActionState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";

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

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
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

  function getFieldError(field: string) {
    return state.errors?.[field]?.[0];
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${service.name}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    startDeleteTransition(async () => {
      const result = await deleteServiceAction(service.id);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      router.push("/admin/services");
      router.refresh();
    });
  }

  return (
    <form
      action={formAction}
      encType="multipart/form-data"
      className="space-y-6 rounded-md bg-white p-6"
    >
      <input type="hidden" name="id" value={service.id} />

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
            defaultValue={service.name}
            placeholder="e.g. Website Development"
            required
            minLength={2}
            maxLength={100}
          />
          {getFieldError("name") && (
            <p className="text-sm text-destructive">{getFieldError("name")}</p>
          )}
        </div>

        {/* SLUG */}
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            name="slug"
            defaultValue={service.slug}
            placeholder="website-development"
          />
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
            defaultValue={service.categoryId}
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
            defaultValue={service.price}
            placeholder="0.00"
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
            defaultValue={service.duration ?? ""}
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

      {/* SERVICE IMAGE */}
      <div className="space-y-3">
        <div className="space-y-1">
          <Label htmlFor="image">Service Image</Label>
          <p className="text-sm text-muted-foreground">
            Upload a new image to replace the current one. Leave empty to keep
            the existing image.
          </p>
        </div>

        <Input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={handleImageChange}
          className="cursor-pointer"
        />

        <p className="text-xs text-muted-foreground">
          JPEG, PNG, WebP or AVIF. Maximum size: 5 MB. Recommended aspect ratio:
          5:3.
        </p>

        {imageError && <p className="text-sm text-destructive">{imageError}</p>}

        {getFieldError("image") && (
          <p className="text-sm text-destructive">{getFieldError("image")}</p>
        )}

        {preview && (
          <div className="relative mt-3 aspect-[5/3] w-full max-w-xl overflow-hidden rounded-xl border bg-muted">
            <Image
              src={preview}
              alt={service.name}
              fill
              unoptimized={preview.startsWith("blob:")}
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 576px"
            />

            <div className="absolute bottom-3 left-3 rounded-md bg-black/60 px-3 py-1 text-xs text-white">
              {preview.startsWith("blob:")
                ? "New Image Preview"
                : "Current Service Image"}
            </div>
          </div>
        )}
      </div>
      {/* PRICING TYPE */}
      <div className="space-y-2">
        <Label htmlFor="pricingType">Pricing Type *</Label>
        <select
          id="pricingType"
          name="pricingType"
          defaultValue={service.pricingType ?? "STARTING_FROM"}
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

      {/* DESCRIPTION */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={service.description}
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
      {/* FEATURED STATUS */}
      <div className="flex items-center gap-3">
        <input
          id="isFeatured"
          name="isFeatured"
          type="checkbox"
          value="true"
          defaultChecked={service.isFeatured}
          className="size-4 rounded border-input"
        />
        <div>
          <Label htmlFor="isFeatured">Feature on homepage</Label>
          <p className="text-xs text-muted-foreground">
            Display this service in the homepage featured section.
          </p>
        </div>
      </div>
      {/* ACTIVE STATUS */}
      <div className="flex items-center gap-3">
        <input
          id="isActive"
          name="isActive"
          type="checkbox"
          value="true"
          defaultChecked={service.isActive}
          className="size-4 rounded border-input"
        />
        <Label htmlFor="isActive">Active service</Label>
      </div>

      {/* ACTIONS */}
      <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="destructive"
          onClick={handleDelete}
          disabled={isDeleting || isPending}
        >
          {isDeleting ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Deleting...
            </>
          ) : (
            <>
              <Trash2 className="mr-2 size-4" />
              Delete Service
            </>
          )}
        </Button>

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <Button variant="outline">
            <Link href="/admin/services">Cancel</Link>
          </Button>

          <Button
            type="submit"
            disabled={isPending || isDeleting || !!imageError}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Uploading & Saving...
              </>
            ) : (
              "Update Service"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
