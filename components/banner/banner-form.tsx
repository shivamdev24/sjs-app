// "use client";

// import { useState } from "react";
// import { useFormStatus } from "react-dom";
// import Image from "next/image";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import { Switch } from "@/components/ui/switch";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import { createBanner, updateBanner } from "@/actions/Banners";

// type BannerFormProps = {
//   banner?: {
//     id: string;
//     title: string;
//     description: string | null;
//     image: string;
//     buttonText: string | null;
//     buttonLink: string | null;
//     isActive: boolean;
//     sortOrder: number;
//   };
// };

// function SubmitButton({ isEditing }: { isEditing: boolean }) {
//   const { pending } = useFormStatus();

//   return (
//     <Button type="submit" disabled={pending}>
//       {pending ? "Saving..." : isEditing ? "Update Banner" : "Create Banner"}
//     </Button>
//   );
// }

// export default function BannerForm({ banner }: BannerFormProps) {
//   const [isActive, setIsActive] = useState(banner?.isActive ?? true);

//   const [preview, setPreview] = useState<string | null>(banner?.image ?? null);

//   const action = banner ? updateBanner.bind(null, banner.id) : createBanner;

//   function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
//     const file = event.target.files?.[0];

//     if (!file) return;

//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image must be smaller than 5 MB.");
//       event.target.value = "";
//       return;
//     }

//     if (
//       !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
//         file.type,
//       )
//     ) {
//       alert("Only JPEG, PNG, WebP, and AVIF images are allowed.");
//       event.target.value = "";
//       return;
//     }

//     const objectUrl = URL.createObjectURL(file);
//     setPreview(objectUrl);
//   }

//   return (
//     <form action={action} className="space-y-6 w-full">
//       <Card>
//         <CardHeader>
//           <CardTitle>{banner ? "Edit Banner" : "Create Banner"}</CardTitle>
//         </CardHeader>

//         <CardContent className="space-y-5">
//           {/* TITLE */}
//           <div className="space-y-2">
//             <Label htmlFor="title">Title *</Label>

//             <Input
//               id="title"
//               name="title"
//               required
//               maxLength={150}
//               defaultValue={banner?.title ?? ""}
//               placeholder="Example: Build your business website"
//             />
//           </div>

//           {/* DESCRIPTION */}
//           <div className="space-y-2">
//             <Label htmlFor="description">Description</Label>

//             <Textarea
//               id="description"
//               name="description"
//               maxLength={1000}
//               defaultValue={banner?.description ?? ""}
//               placeholder="Banner description..."
//               rows={4}
//             />
//           </div>

//           {/* IMAGE */}
//           <div className="space-y-2">
//             <Label htmlFor="image">
//               Banner Image {banner ? "(optional)" : "*"}
//             </Label>

//             <Input
//               id="image"
//               name="image"
//               type="file"
//               accept="image/jpeg,image/png,image/webp,image/avif"
//               required={!banner}
//               onChange={handleImageChange}
//             />

//             <p className="text-sm text-muted-foreground">
//               JPEG, PNG, WebP, AVIF. Maximum size: 5 MB.
//             </p>

//             {preview && (
//               <div className="relative mt-4 aspect-[16/6] w-full overflow-hidden rounded-lg border">
//                 <Image
//                   src={preview}
//                   alt="Banner preview"
//                   fill
//                   unoptimized={preview.startsWith("blob:")}
//                   className="object-cover"
//                 />
//               </div>
//             )}
//           </div>

//           {/* BUTTON TEXT */}
//           <div className="space-y-2">
//             <Label htmlFor="buttonText">Button Text</Label>

//             <Input
//               id="buttonText"
//               name="buttonText"
//               maxLength={50}
//               defaultValue={banner?.buttonText ?? ""}
//               placeholder="Explore Services"
//             />
//           </div>

//           {/* BUTTON LINK */}
//           <div className="space-y-2">
//             <Label htmlFor="buttonLink">Button Link</Label>

//             <Input
//               id="buttonLink"
//               name="buttonLink"
//               defaultValue={banner?.buttonLink ?? ""}
//               placeholder="/services or https://example.com"
//             />
//           </div>

//           {/* SORT ORDER */}
//           <div className="space-y-2">
//             <Label htmlFor="sortOrder">Sort Order</Label>

//             <Input
//               id="sortOrder"
//               name="sortOrder"
//               type="number"
//               min={0}
//               defaultValue={banner?.sortOrder ?? 0}
//             />
//           </div>

//           {/* ACTIVE STATUS */}
//           <div className="flex items-center justify-between rounded-lg border p-4">
//             <div>
//               <Label htmlFor="isActive">Active Banner</Label>

//               <p className="text-sm text-muted-foreground">
//                 Show this banner on the website.
//               </p>
//             </div>

//             <Switch
//               id="isActive"
//               checked={isActive}
//               onCheckedChange={setIsActive}
//             />

//             <input
//               type="hidden"
//               name="isActive"
//               value={isActive ? "on" : "off"}
//             />
//           </div>

//           {/* ACTIONS */}
//           <div className="flex flex-wrap gap-3">
//             <SubmitButton isEditing={!!banner} />

//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => {
//                 window.location.href = "/admin/banners";
//               }}
//             >
//               Cancel
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </form>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";

import {
  ArrowLeft,
  CheckCircle2,
  ImagePlus,
  Link2,
  Loader2,
  Monitor,
  Plus,
  Power,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";

import { createBanner, updateBanner } from "@/actions/Banners";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import Link from "next/link";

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
    <Button
      type="submit"
      disabled={pending}
      className="h-12 gap-2 rounded-xl bg-gradient-to-r from-[#a80707] to-[#7e1717] px-6 font-bold text-white shadow-lg shadow-red-900/15 transition-all hover:-translate-y-0.5 hover:from-[#8d0505] hover:to-[#681010] hover:shadow-xl disabled:translate-y-0 dark:from-[#c18a31] dark:to-[#a66c1b] dark:text-[#1b0909] dark:hover:from-[#d5a34d] dark:hover:to-[#bd8128]"
    >
      {pending ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          Saving Banner...
        </>
      ) : (
        <>
          <CheckCircle2 className="size-4" />
          {isEditing ? "Update Banner" : "Create Banner"}
        </>
      )}
    </Button>
  );
}

function FormSection({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 rounded-2xl border border-[#eadbc8] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#24100f] sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
          <Icon className="size-5" />
        </div>

        <div>
          <h3 className="font-bold text-[#5c201d] dark:text-[#fff1dc]">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#947768] dark:text-[#c7a99a]">
            {description}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

export default function BannerForm({ banner }: BannerFormProps) {
  const [isActive, setIsActive] = useState(banner?.isActive ?? true);
  const [preview, setPreview] = useState<string | null>(banner?.image ?? null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageError, setImageError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);

  const action = banner ? updateBanner.bind(null, banner.id) : createBanner;

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  function handleImageChange(file?: File) {
    setImageError("");

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image must be smaller than 5 MB.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (
      !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
        file.type,
      )
    ) {
      setImageError("Only JPEG, PNG, WebP, and AVIF images are allowed.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const objectUrl = URL.createObjectURL(file);

    objectUrlRef.current = objectUrl;
    setSelectedFile(file);
    setPreview(objectUrl);
  }

  function removeSelectedImage() {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    setSelectedFile(null);
    setPreview(banner?.image ?? null);
    setImageError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      handleImageChange(file);
    }
  }

  return (
    <form action={action} className="w-full space-y-6">
      {/* Main form heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#a46b13] dark:text-[#f2b84b]">
            <Sparkles className="size-3.5" />
            Banner Configuration
          </div>

          <h2 className="text-xl font-black text-[#5c201d] dark:text-[#fff1dc]">
            {banner ? "Edit Banner Details" : "New Banner Details"}
          </h2>

          <p className="mt-1 text-sm text-[#947768] dark:text-[#c7a99a]">
            Configure the content and appearance of your website banner.
          </p>
        </div>

        <div
          className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${
            isActive
              ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400"
              : "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-400"
          }`}
        >
          <span
            className={`size-2 rounded-full ${
              isActive ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {isActive ? "Active" : "Inactive"}
        </div>
      </div>

      {/* Image section */}
      <FormSection
        icon={ImagePlus}
        title="Banner Image"
        description="Upload the visual that will appear in your website banner."
      >
        <div className="space-y-3">
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`group relative flex min-h-40 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
              isDragging
                ? "border-[#a80707] bg-[#a80707]/5 dark:border-[#f2b84b] dark:bg-[#f2b84b]/5"
                : "border-[#dfcdb8] bg-[#faf6ef] hover:border-[#b88a4c] hover:bg-[#fffaf2] dark:border-[#57302b] dark:bg-[#1b0c0b] dark:hover:border-[#a87a35] dark:hover:bg-[#2b1110]"
            }`}
          >
            <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-[#a80707]/10 text-[#a80707] transition-transform group-hover:scale-110 dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
              <Upload className="size-5" />
            </div>

            <p className="text-sm font-bold text-[#5c201d] dark:text-[#fff1dc]">
              {selectedFile ? "Choose another image" : "Click to upload image"}
            </p>

            <p className="mt-1 text-xs text-[#947768] dark:text-[#c7a99a]">
              or drag and drop your image here
            </p>

            <p className="mt-3 text-[11px] font-medium text-[#a58b79]">
              JPEG · PNG · WebP · AVIF · Maximum 5 MB
            </p>

            <Input
              ref={fileInputRef}
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              required={!banner}
              className="hidden"
              onChange={(event) => handleImageChange(event.target.files?.[0])}
            />
          </div>

          {imageError && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
              {imageError}
            </p>
          )}

          {/* Image preview */}
          {preview ? (
            <div className="overflow-hidden rounded-2xl border border-[#eadbc8] bg-[#faf6ef] dark:border-[#57302b] dark:bg-[#1b0c0b]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eadbc8] px-4 py-3 dark:border-[#57302b]">
                <div className="flex items-center gap-2">
                  <Monitor className="size-4 text-[#a80707] dark:text-[#f2b84b]" />
                  <span className="text-sm font-bold text-[#5c201d] dark:text-[#fff1dc]">
                    Image Preview
                  </span>
                  {selectedFile && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                      NEW IMAGE
                    </span>
                  )}
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={removeSelectedImage}
                  disabled={!selectedFile}
                  className="h-8 gap-1.5 rounded-lg text-xs text-red-600 hover:bg-red-50 hover:text-red-700 disabled:opacity-40 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  <RotateCcw className="size-3.5" />
                  Restore Original
                </Button>
              </div>

              <div className="relative aspect-[16/6] w-full overflow-hidden bg-[#eee2d3] dark:bg-[#160908]">
                <Image
                  src={preview}
                  alt="Banner image preview"
                  fill
                  unoptimized={preview.startsWith("blob:")}
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-cover"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                <div className="absolute bottom-3 left-3 rounded-lg bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  Website Banner Preview
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <p className="max-w-full truncate text-xs font-medium text-[#80564a] dark:text-[#d6b8a7]">
                  {selectedFile?.name ?? "Current banner image"}
                </p>

                {selectedFile && (
                  <span className="shrink-0 rounded-lg bg-[#a80707]/10 px-2.5 py-1 text-xs font-bold text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                )}
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#947768] dark:text-[#c7a99a]">
              No image selected yet.
            </p>
          )}
        </div>
      </FormSection>

      {/* Content section */}
      <FormSection
        icon={Sparkles}
        title="Banner Content"
        description="Add the title and description visitors will see."
      >
        <div className="grid gap-5">
          <div className="space-y-2">
            <Label
              htmlFor="title"
              className="text-sm font-semibold text-[#5c201d] dark:text-[#f8e9d5]"
            >
              Banner Title <span className="text-red-500">*</span>
            </Label>

            <Input
              id="title"
              name="title"
              required
              maxLength={150}
              defaultValue={banner?.title ?? ""}
              placeholder="Example: Build your business website"
              className="h-11 rounded-xl border-[#dfcdb8] bg-[#fffdf9] focus-visible:ring-[#a80707] dark:border-[#57302b] dark:bg-[#1b0c0b] dark:focus-visible:ring-[#f2b84b]"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="text-sm font-semibold text-[#5c201d] dark:text-[#f8e9d5]"
            >
              Description
            </Label>

            <Textarea
              id="description"
              name="description"
              maxLength={1000}
              defaultValue={banner?.description ?? ""}
              placeholder="Write a short and engaging banner description..."
              rows={4}
              className="resize-y rounded-xl border-[#dfcdb8] bg-[#fffdf9] focus-visible:ring-[#a80707] dark:border-[#57302b] dark:bg-[#1b0c0b] dark:focus-visible:ring-[#f2b84b]"
            />
          </div>
        </div>
      </FormSection>

      {/* CTA section */}
      <FormSection
        icon={Link2}
        title="Call to Action"
        description="Configure the button displayed on your banner."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="buttonText"
              className="text-sm font-semibold text-[#5c201d] dark:text-[#f8e9d5]"
            >
              Button Text
            </Label>

            <Input
              id="buttonText"
              name="buttonText"
              maxLength={50}
              defaultValue={banner?.buttonText ?? ""}
              placeholder="Explore Services"
              className="h-11 rounded-xl border-[#dfcdb8] bg-[#fffdf9] focus-visible:ring-[#a80707] dark:border-[#57302b] dark:bg-[#1b0c0b] dark:focus-visible:ring-[#f2b84b]"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="buttonLink"
              className="text-sm font-semibold text-[#5c201d] dark:text-[#f8e9d5]"
            >
              Button Link
            </Label>

            <Input
              id="buttonLink"
              name="buttonLink"
              defaultValue={banner?.buttonLink ?? ""}
              placeholder="/services or https://example.com"
              className="h-11 rounded-xl border-[#dfcdb8] bg-[#fffdf9] focus-visible:ring-[#a80707] dark:border-[#57302b] dark:bg-[#1b0c0b] dark:focus-visible:ring-[#f2b84b]"
            />
          </div>
        </div>
      </FormSection>

      {/* Display settings */}
      <FormSection
        icon={Power}
        title="Display Settings"
        description="Control the banner's visibility and display position."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="sortOrder"
              className="text-sm font-semibold text-[#5c201d] dark:text-[#f8e9d5]"
            >
              Sort Order
            </Label>

            <Input
              id="sortOrder"
              name="sortOrder"
              type="number"
              min={0}
              defaultValue={banner?.sortOrder ?? 0}
              className="h-11 rounded-xl border-[#dfcdb8] bg-[#fffdf9] focus-visible:ring-[#a80707] dark:border-[#57302b] dark:bg-[#1b0c0b] dark:focus-visible:ring-[#f2b84b]"
            />

            <p className="text-xs text-[#947768] dark:text-[#c7a99a]">
              Lower numbers appear first.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#eadbc8] bg-[#faf6ef] p-4 dark:border-[#57302b] dark:bg-[#1b0c0b]">
            <div className="space-y-1">
              <Label
                htmlFor="isActive"
                className="cursor-pointer font-bold text-[#5c201d] dark:text-[#fff1dc]"
              >
                Active Banner
              </Label>

              <p className="text-xs text-[#947768] dark:text-[#c7a99a]">
                {isActive
                  ? "Visible on your website"
                  : "Hidden from your website"}
              </p>
            </div>

            <Switch
              id="isActive"
              checked={isActive}
              onCheckedChange={setIsActive}
              className="data-[state=checked]:bg-emerald-600"
            />

            <input
              type="hidden"
              name="isActive"
              value={isActive ? "on" : "off"}
            />
          </div>
        </div>
      </FormSection>

      {/* Form actions */}
      <div className="flex flex-col-reverse gap-3 rounded-2xl border border-[#eadbc8] bg-gradient-to-r from-[#fffaf2] to-[#f8eee0] p-4 dark:border-[#57302b] dark:from-[#351715] dark:to-[#24100f] sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <Link
          href="/admin/banner"
          className="h-12 flex items-center gap-2 rounded-xl border-[#dfcdb8] bg-white px-5 font-semibold text-[#78332b] hover:bg-[#f8eee0] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f8e9d5] dark:hover:bg-[#351715]"
        >
          <ArrowLeft className="size-4" />
          Cancel
        </Link>

        <SubmitButton isEditing={!!banner} />
      </div>
    </form>
  );
}
