"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { createBanner, updateBanner } from "@/actions/Banners";

type BannerFormProps = {
  banner?: {
    id: string;
    title: string;
    description: string | null;
    image: string;
    buttonText: string | null;
    buttonLink: string | null;
    isActive: boolean;
    sortOrder: number;
  };
};

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Saving..." : isEditing ? "Update Banner" : "Create Banner"}
    </Button>
  );
}

export default function BannerForm({ banner }: BannerFormProps) {
  const [isActive, setIsActive] = useState(banner?.isActive ?? true);

  const [preview, setPreview] = useState<string | null>(banner?.image ?? null);

  const action = banner ? updateBanner.bind(null, banner.id) : createBanner;

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    if (
      !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
        file.type,
      )
    ) {
      alert("Only JPEG, PNG, WebP, and AVIF images are allowed.");
      event.target.value = "";
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
  }

  return (
    <form action={action} className="space-y-6 w-full">
      <Card>
        <CardHeader>
          <CardTitle>{banner ? "Edit Banner" : "Create Banner"}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* TITLE */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>

            <Input
              id="title"
              name="title"
              required
              maxLength={150}
              defaultValue={banner?.title ?? ""}
              placeholder="Example: Build your business website"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>

            <Textarea
              id="description"
              name="description"
              maxLength={1000}
              defaultValue={banner?.description ?? ""}
              placeholder="Banner description..."
              rows={4}
            />
          </div>

          {/* IMAGE */}
          <div className="space-y-2">
            <Label htmlFor="image">
              Banner Image {banner ? "(optional)" : "*"}
            </Label>

            <Input
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              required={!banner}
              onChange={handleImageChange}
            />

            <p className="text-sm text-muted-foreground">
              JPEG, PNG, WebP, AVIF. Maximum size: 5 MB.
            </p>

            {preview && (
              <div className="relative mt-4 aspect-[16/6] w-full overflow-hidden rounded-lg border">
                <Image
                  src={preview}
                  alt="Banner preview"
                  fill
                  unoptimized={preview.startsWith("blob:")}
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* BUTTON TEXT */}
          <div className="space-y-2">
            <Label htmlFor="buttonText">Button Text</Label>

            <Input
              id="buttonText"
              name="buttonText"
              maxLength={50}
              defaultValue={banner?.buttonText ?? ""}
              placeholder="Explore Services"
            />
          </div>

          {/* BUTTON LINK */}
          <div className="space-y-2">
            <Label htmlFor="buttonLink">Button Link</Label>

            <Input
              id="buttonLink"
              name="buttonLink"
              defaultValue={banner?.buttonLink ?? ""}
              placeholder="/services or https://example.com"
            />
          </div>

          {/* SORT ORDER */}
          <div className="space-y-2">
            <Label htmlFor="sortOrder">Sort Order</Label>

            <Input
              id="sortOrder"
              name="sortOrder"
              type="number"
              min={0}
              defaultValue={banner?.sortOrder ?? 0}
            />
          </div>

          {/* ACTIVE STATUS */}
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <Label htmlFor="isActive">Active Banner</Label>

              <p className="text-sm text-muted-foreground">
                Show this banner on the website.
              </p>
            </div>

            <Switch
              id="isActive"
              checked={isActive}
              onCheckedChange={setIsActive}
            />

            <input
              type="hidden"
              name="isActive"
              value={isActive ? "on" : "off"}
            />
          </div>

          {/* ACTIONS */}
          <div className="flex flex-wrap gap-3">
            <SubmitButton isEditing={!!banner} />

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                window.location.href = "/admin/banners";
              }}
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
