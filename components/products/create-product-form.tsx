// "use client";

// import { useActionState } from "react";
// import { createProductAction } from "@/actions/Product";
// import { initialProductState } from "@/lib/validation/product";

// type CategoryOption = {
//   id: string;
//   name: string;
// };

// type Props = {
//   categories: CategoryOption[];
// };

// export default function CreateProductForm({ categories }: Props) {
//   const [state, formAction, isPending] = useActionState(
//     createProductAction,
//     initialProductState,
//   );

//   return (
//     <form action={formAction} className="space-y-8">
//       {/* Basic information */}
//       <section className="rounded-lg border border-gray-200 bg-white p-6">
//         <h2 className="text-lg font-semibold">Basic information</h2>

//         {/* Display server response */}
//         {state.message && (
//           <div
//             className={`rounded-md p-3 text-sm ${
//               state.success
//                 ? "bg-green-50 text-green-700"
//                 : "bg-red-50 text-red-700"
//             }`}
//           >
//             {state.message}
//           </div>
//         )}

//         <div className="mt-5 grid gap-5">
//           <div>
//             <label htmlFor="name" className="mb-1 block text-sm font-medium">
//               Product name *
//             </label>
//             <input
//               id="name"
//               name="name"
//               required
//               minLength={2}
//               maxLength={150}
//               placeholder="Enter product name"
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             />
//           </div>

//           <div className="grid gap-5 md:grid-cols-2">
//             <div>
//               <label htmlFor="slug" className="mb-1 block text-sm font-medium">
//                 Slug
//               </label>
//               <input
//                 id="slug"
//                 name="slug"
//                 placeholder="product-url-slug (optional)"
//                 className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 Generated automatically if left empty.
//               </p>
//             </div>

//             <div>
//               <label htmlFor="sku" className="mb-1 block text-sm font-medium">
//                 SKU
//               </label>
//               <input
//                 id="sku"
//                 name="sku"
//                 maxLength={100}
//                 placeholder="e.g. PROD-001"
//                 className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//               />
//             </div>
//           </div>

//           <div>
//             <label
//               htmlFor="description"
//               className="mb-1 block text-sm font-medium"
//             >
//               Description
//             </label>
//             <textarea
//               id="description"
//               name="description"
//               rows={5}
//               maxLength={5000}
//               placeholder="Describe your product..."
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Pricing and inventory */}
//       <section className="rounded-lg border border-gray-200 bg-white p-6">
//         <h2 className="text-lg font-semibold">Pricing and inventory</h2>

//         <div className="mt-5 grid gap-5 md:grid-cols-2">
//           <div>
//             <label htmlFor="price" className="mb-1 block text-sm font-medium">
//               Price *
//             </label>
//             <input
//               id="price"
//               name="price"
//               type="number"
//               required
//               min="0.01"
//               step="0.01"
//               placeholder="0.00"
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="compareAtPrice"
//               className="mb-1 block text-sm font-medium"
//             >
//               Compare-at price
//             </label>
//             <input
//               id="compareAtPrice"
//               name="compareAtPrice"
//               type="number"
//               min="0.01"
//               step="0.01"
//               placeholder="Optional original price"
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             />
//           </div>

//           <div>
//             <label htmlFor="stock" className="mb-1 block text-sm font-medium">
//               Stock quantity *
//             </label>
//             <input
//               id="stock"
//               name="stock"
//               type="number"
//               required
//               min="0"
//               step="1"
//               defaultValue={0}
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             />
//           </div>

//           <div>
//             <label htmlFor="weight" className="mb-1 block text-sm font-medium">
//               Weight
//             </label>
//             <input
//               id="weight"
//               name="weight"
//               type="number"
//               min="0.01"
//               step="0.01"
//               placeholder="Weight (optional)"
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Category and image */}
//       <section className="rounded-lg border border-gray-200 bg-white p-6">
//         <h2 className="text-lg font-semibold">Organization and media</h2>

//         <div className="mt-5 grid gap-5">
//           <div>
//             <label
//               htmlFor="categoryId"
//               className="mb-1 block text-sm font-medium"
//             >
//               Category *
//             </label>
//             <select
//               id="categoryId"
//               name="categoryId"
//               required
//               defaultValue=""
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             >
//               <option value="" disabled>
//                 Select a category
//               </option>

//               {categories.map((category) => (
//                 <option key={category.id} value={category.id}>
//                   {category.name}
//                 </option>
//               ))}
//             </select>

//             {categories.length === 0 && (
//               <p className="mt-2 text-sm text-red-600">
//                 No active product categories found. Create a product category
//                 first.
//               </p>
//             )}
//           </div>

//           <div>
//             <label htmlFor="image" className="mb-1 block text-sm font-medium">
//               Product image
//             </label>

//             <input
//               id="image"
//               name="image"
//               type="file"
//               accept="image/jpeg,image/png,image/webp,image/avif"
//               className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
//             />

//             <p className="mt-1 text-xs text-gray-500">
//               JPEG, PNG, WebP or AVIF. Maximum size: 5 MB.
//             </p>

//             {state.fieldErrors?.image?.map((error, index) => (
//               <p key={index} className="mt-1 text-sm text-red-600">
//                 {error}
//               </p>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Visibility */}
//       <section className="rounded-lg border border-gray-200 bg-white p-6">
//         <h2 className="text-lg font-semibold">Visibility</h2>

//         <div className="mt-5 space-y-4">
//           <label className="flex items-center gap-3 text-sm">
//             <input
//               type="checkbox"
//               name="isActive"
//               defaultChecked
//               className="h-4 w-4 rounded border-gray-300"
//             />
//             Active — product is available in the store
//           </label>

//           <label className="flex items-center gap-3 text-sm">
//             <input
//               type="checkbox"
//               name="isFeatured"
//               className="h-4 w-4 rounded border-gray-300"
//             />
//             Featured — highlight this product
//           </label>
//         </div>
//       </section>

//       <div className="flex justify-end gap-3">
//         <a
//           href="/admin/products"
//           className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
//         >
//           Cancel
//         </a>

//         {/* Submit button */}
//         <button
//           type="submit"
//           disabled={isPending || categories.length === 0}
//           className="rounded-md bg-black px-5 py-2 text-sm font-medium text-white disabled:opacity-50"
//         >
//           {isPending ? "Creating..." : "Create product"}
//         </button>
//       </div>
//     </form>
//   );
// }

"use client";

import { useActionState, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Package,
  IndianRupee,
  Layers,
  Save,
  ImagePlus,
  X,
  Eye,
  Star,
  FileText,
  Boxes,
  Tag,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Upload,
  ArrowLeft,
} from "lucide-react";

import { createProductAction } from "@/actions/Product";
import { initialProductState } from "@/lib/validation/product";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type CategoryOption = {
  id: string;
  name: string;
};

type Props = {
  categories: CategoryOption[];
};

const formatPrice = (value: string | number) => {
  const amount = Number(value);

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
};

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#c89222]/25 bg-[#c89222]/10 text-[#a80707] dark:text-[#f2b84b]">
        <Icon className="size-5" />
      </div>

      <div className="min-w-0">
        <CardTitle className="text-base font-bold tracking-tight">
          {title}
        </CardTitle>
        <CardDescription className="mt-1 text-xs leading-relaxed">
          {description}
        </CardDescription>
      </div>
    </div>
  );
}

function FieldHint({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">{children}</p>
  );
}

export default function CreateProductForm({ categories }: Props) {
  const [state, formAction, isPending] = useActionState(
    createProductAction,
    initialProductState,
  );

  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [productName, setProductName] = useState("");
  const [sku, setSku] = useState("");

  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleImageChange(file?: File) {
    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) return;

    if (file.size > 5 * 1024 * 1024) return;

    const nextPreview = URL.createObjectURL(file);

    setPreview((current) => {
      if (current) URL.revokeObjectURL(current);
      return nextPreview;
    });

    setSelectedFile(file);
  }

  function removeSelectedImage() {
    setPreview((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });

    setSelectedFile(null);

    const input = document.getElementById("image") as HTMLInputElement | null;

    if (input) input.value = "";
  }

  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  const numericPrice = Number(price);
  const numericStock = Number(stock);

  const stockStatus =
    numericStock <= 0
      ? "Out of stock"
      : numericStock <= 5
        ? "Low stock"
        : "In stock";

  const stockColor =
    numericStock <= 0
      ? "border-red-500/20 bg-red-500/10 text-red-600"
      : numericStock <= 5
        ? "border-amber-500/20 bg-amber-500/10 text-amber-600"
        : "border-emerald-500/20 bg-emerald-500/10 text-emerald-600";

  return (
    <form action={formAction} className="min-h-screen ">
      <input type="hidden" name="categoryId" value={categoryId ?? ""} />

      <div className="mx-auto w-full max-w-[1500px] space-y-6 p-4 sm:p-6 lg:p-8">
        {/* Page header */}
        <div className="relative overflow-hidden rounded-2xl border border-[#c89222]/20 bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#f3e7d0] p-5 shadow-sm dark:from-[#351210] dark:via-[#2a0e0c] dark:to-[#210b0a] sm:p-7">
          <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[#c89222]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 size-52 rounded-full bg-[#a80707]/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-start gap-4">
              <Button
                variant="outline"
                size="icon"
                className="mt-1 shrink-0 border-[#c89222]/30 bg-white/70 hover:bg-[#c89222]/10 dark:bg-white/5"
              >
                <Link href="/admin/products" aria-label="Back to products">
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>

              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge className="border-0 bg-[#a80707]/10 text-[#a80707] hover:bg-[#a80707]/15 dark:bg-[#f2b84b]/15 dark:text-[#f2b84b]">
                    <Sparkles className="mr-1 size-3" />
                    Product management
                  </Badge>

                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                  >
                    New product
                  </Badge>
                </div>

                <h1 className="text-2xl font-black tracking-tight text-[#5c201d] dark:text-[#fff3dc] sm:text-3xl">
                  Create product
                </h1>

                <p className="mt-1 max-w-xl text-sm text-[#79534a] dark:text-[#d8bdb0]">
                  Add a new product to your store and configure its pricing,
                  inventory and visibility.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                className="border-[#c89222]/30 bg-white/70 dark:bg-white/5"
              >
                <Link href="/admin/products">Cancel</Link>
              </Button>

              <Button
                type="submit"
                disabled={isPending || categories.length === 0}
                className="bg-[#a80707] text-white shadow-md shadow-[#a80707]/15 hover:bg-[#870505] dark:bg-[#c89222] dark:text-[#250b0a] dark:hover:bg-[#e1a936]"
              >
                <Save className="mr-2 size-4" />
                {isPending ? "Creating..." : "Create product"}
              </Button>
            </div>
          </div>
        </div>

        {/* Server feedback */}
        {state.message && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              state.success
                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                : "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-400"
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

        {/* Form layout */}
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-6">
            {/* Basic information */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5 sm:p-6">
                <SectionHeading
                  icon={Package}
                  title="Basic information"
                  description="Add the product name, URL, SKU and description."
                />
              </CardHeader>

              <CardContent className="space-y-5 p-5 sm:p-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Product name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={productName}
                    onChange={(event) => setProductName(event.target.value)}
                    required
                    minLength={2}
                    maxLength={150}
                    placeholder="Enter product name"
                    className="h-11"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="slug">Product slug</Label>
                    <Input
                      id="slug"
                      name="slug"
                      placeholder="product-url-slug"
                      className="h-11"
                    />
                    <FieldHint>
                      Generated automatically if left empty.
                    </FieldHint>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      name="sku"
                      value={sku}
                      onChange={(event) => setSku(event.target.value)}
                      maxLength={100}
                      placeholder="PROD-001"
                      className="h-11"
                    />
                    <FieldHint>Unique product identification code.</FieldHint>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="description">Product description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    rows={6}
                    maxLength={5000}
                    placeholder="Write a detailed product description..."
                    className="resize-y leading-relaxed"
                  />
                  <FieldHint>
                    Include product details, features and useful information for
                    customers.
                  </FieldHint>
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5 sm:p-6">
                <SectionHeading
                  icon={IndianRupee}
                  title="Pricing and inventory"
                  description="Configure the selling price, original price and stock."
                />
              </CardHeader>

              <CardContent className="space-y-5 p-5 sm:p-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="price">Selling price (₹) *</Label>

                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="price"
                        name="price"
                        type="number"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        required
                        min="0.01"
                        step="0.01"
                        placeholder="0.00"
                        className="h-11 pl-9"
                      />
                    </div>

                    <FieldHint>The amount customers will pay.</FieldHint>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="compareAtPrice">Compare-at price (₹)</Label>

                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="compareAtPrice"
                        name="compareAtPrice"
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="Original price"
                        className="h-11 pl-9"
                      />
                    </div>

                    <FieldHint>
                      Optional original price for showing discounts.
                    </FieldHint>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock quantity *</Label>

                    <div className="relative">
                      <Boxes className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="stock"
                        name="stock"
                        type="number"
                        value={stock}
                        onChange={(event) => setStock(event.target.value)}
                        required
                        min="0"
                        step="1"
                        className="h-11 pl-9"
                      />
                    </div>

                    <FieldHint>Available units in your inventory.</FieldHint>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight</Label>
                    <Input
                      id="weight"
                      name="weight"
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="Weight (optional)"
                      className="h-11"
                    />

                    <FieldHint>Optional product weight.</FieldHint>
                  </div>
                </div>

                <div className="rounded-xl border border-[#c89222]/20 bg-[#c89222]/5 p-4 dark:bg-[#c89222]/10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        Selling price
                      </p>
                      <p className="mt-1 text-xl font-black text-[#a80707] dark:text-[#f2b84b]">
                        {price ? formatPrice(numericPrice) : "₹0.00"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        Initial stock
                      </p>
                      <p className="mt-1 text-xl font-bold">
                        {Number.isFinite(numericStock) ? numericStock : 0}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Category */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5 sm:p-6">
                <SectionHeading
                  icon={Layers}
                  title="Product organization"
                  description="Choose the category where this product belongs."
                />
              </CardHeader>

              <CardContent className="space-y-3 p-5 sm:p-6">
                <Label htmlFor="categoryId">Product category *</Label>

                <Select
                  value={categoryId ?? ""}
                  onValueChange={(value) => setCategoryId(value)}
                  disabled={categories.length === 0}
                >
                  <SelectTrigger id="categoryId" className="h-11 w-full">
                    {categories.find((category) => category.id === categoryId)
                      ?.name ?? (
                      <span className="text-muted-foreground">
                        Select a category
                      </span>
                    )}
                  </SelectTrigger>

                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {categories.length === 0 && (
                  <div className="flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-600">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    <p>
                      No active product categories found. Create a category
                      first.
                    </p>
                  </div>
                )}

                {selectedCategory && (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-sm">
                    <CheckCircle2 className="size-4 text-emerald-600" />
                    <span>
                      Assigned to <strong>{selectedCategory.name}</strong>
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 xl:sticky xl:top-6">
            {/* Image upload */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5">
                <SectionHeading
                  icon={ImagePlus}
                  title="Product image"
                  description="Upload the main product photograph."
                />
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#c89222]/40 bg-[#c89222]/5 dark:bg-white/[0.02]">
                  {preview ? (
                    <Image
                      src={preview}
                      alt={productName || "New product preview"}
                      fill
                      unoptimized
                      sizes="(max-width: 1280px) 100vw, 360px"
                      className="object-contain p-4"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-muted-foreground">
                      <div className="flex size-16 items-center justify-center rounded-2xl bg-[#c89222]/10">
                        <Package className="size-8 text-[#a80707] dark:text-[#f2b84b]" />
                      </div>
                      <p className="text-sm font-medium">No product image</p>
                      <p className="text-xs">Upload an image to get started</p>
                    </div>
                  )}

                  {preview && (
                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      className="absolute right-3 top-3 size-9 shadow-lg"
                      onClick={removeSelectedImage}
                      aria-label="Remove selected image"
                    >
                      <X className="size-4" />
                    </Button>
                  )}

                  {preview && (
                    <Badge className="absolute bottom-3 left-3 border-0 bg-emerald-600 text-white">
                      New image
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Upload product image</Label>

                  <Input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(event) =>
                      handleImageChange(event.target.files?.[0])
                    }
                    className="h-auto cursor-pointer py-2 file:mr-3 file:rounded-md file:border-0 file:bg-[#a80707]/10 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#a80707] dark:file:bg-[#f2b84b]/10 dark:file:text-[#f2b84b]"
                  />

                  <FieldHint>
                    JPEG, PNG, WebP or AVIF. Maximum file size: 5 MB.
                  </FieldHint>

                  {state.fieldErrors?.image?.map((error, index) => (
                    <p
                      key={index}
                      className="flex items-center gap-2 text-xs text-red-600"
                    >
                      <AlertCircle className="size-3.5 shrink-0" />
                      {error}
                    </p>
                  ))}

                  {selectedFile && (
                    <div className="flex items-center gap-3 rounded-lg border bg-muted/40 p-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                        <Upload className="size-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold">
                          {selectedFile.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Visibility */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5">
                <SectionHeading
                  icon={Eye}
                  title="Store visibility"
                  description="Control how customers see this product."
                />
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/40">
                  <Checkbox
                    name="isActive"
                    value="on"
                    checked={isActive}
                    onCheckedChange={(checked) => setIsActive(checked === true)}
                    className="mt-0.5"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                      Active product
                      <Badge
                        variant="outline"
                        className={
                          isActive
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                            : "border-amber-500/30 bg-amber-500/10 text-amber-600"
                        }
                      >
                        {isActive ? "Visible" : "Hidden"}
                      </Badge>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Make this product available in your online store.
                    </p>
                  </div>
                </label>

                <Separator />

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/40">
                  <Checkbox
                    name="isFeatured"
                    value="on"
                    checked={isFeatured}
                    onCheckedChange={(checked) =>
                      setIsFeatured(checked === true)
                    }
                    className="mt-0.5"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <Star className="size-4 text-amber-500" />
                      Featured product
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Highlight this product in featured sections.
                    </p>
                  </div>
                </label>
              </CardContent>
            </Card>

            {/* Live summary */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5">
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="size-4 text-[#a80707] dark:text-[#f2b84b]" />
                  Live product summary
                </CardTitle>
                <CardDescription>
                  Preview of your current product details.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">Product</span>
                  <span className="max-w-[65%] truncate text-right text-sm font-semibold">
                    {productName || "Not entered"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">SKU</span>
                  <span className="max-w-[65%] truncate text-right text-sm font-semibold">
                    {sku || "Not assigned"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">
                    Stock status
                  </span>
                  <Badge variant="outline" className={stockColor}>
                    {stockStatus}
                  </Badge>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">
                    Quantity
                  </span>
                  <span className="text-sm font-semibold">
                    {Number.isFinite(numericStock) ? numericStock : 0} units
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">
                    Category
                  </span>
                  <span className="max-w-[60%] truncate text-right text-sm font-semibold">
                    {selectedCategory?.name ?? "Not selected"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">
                    Visibility
                  </span>
                  <span className="text-sm font-semibold">
                    {isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <Separator />

                <div>
                  <p className="text-xs text-muted-foreground">Selling price</p>
                  <p className="mt-1 text-2xl font-black text-[#a80707] dark:text-[#f2b84b]">
                    {price ? formatPrice(numericPrice) : "₹0.00"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>

        {/* Sticky bottom action bar */}
        <div className="sticky bottom-0 z-30 -mx-4 border-t border-[#c89222]/20 bg-background/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
              <CheckCircle2 className="size-4 text-emerald-600" />
              Complete the product details before publishing.
            </div>

            <div className="flex w-full gap-2 sm:w-auto">
              <Button
                type="button"
                variant="outline"
                className="flex-1 sm:flex-none"
              >
                <Link href="/admin/products">Cancel</Link>
              </Button>

              <Button
                type="submit"
                disabled={isPending || categories.length === 0}
                className="flex-1 bg-[#a80707] text-white hover:bg-[#870505] dark:bg-[#c89222] dark:text-[#250b0a] dark:hover:bg-[#e1a936] sm:flex-none"
              >
                <Save className="mr-2 size-4" />
                {isPending ? "Creating product..." : "Create product"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
