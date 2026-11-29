// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   ImagePlus,
//   Package,
//   IndianRupee,
//   Layers,
//   Save,
//   X,
// } from "lucide-react";

// import { updateProductAction } from "@/actions/Product";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Checkbox } from "@/components/ui/checkbox";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Badge } from "@/components/ui/badge";
// import { useActionState } from "react";
// import { initialProductState } from "@/lib/validation/product";

// type ProductData = {
//   id: string;
//   name: string;
//   slug: string;
//   sku: string | null;
//   description: string | null;
//   image: string | null;
//   imagePublicId?: string | null;
//   price: number;
//   compareAtPrice: number | null;
//   stock: number;
//   weight: number | null;
//   categoryId: string;
//   isActive: boolean;
//   isFeatured: boolean;
// };

// type CategoryOption = {
//   id: string;
//   name: string;
// };

// type Props = {
//   product: ProductData;
//   categories: CategoryOption[];
// };

// export default function EditProductForm({ product, categories }: Props) {
//   const [preview, setPreview] = useState<string | null>(null);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [state, formAction, isPending] = useActionState(
//     updateProductAction,
//     initialProductState,
//   );
//   const [categoryId, setCategoryId] = useState<string | null>(
//     product.categoryId,
//   );

//   function handleImageChange(file?: File) {
//     if (!file) return;

//     if (preview) {
//       URL.revokeObjectURL(preview);
//     }

//     setSelectedFile(file);
//     setPreview(URL.createObjectURL(file));
//   }

//   function removeSelectedImage() {
//     if (preview) {
//       URL.revokeObjectURL(preview);
//     }

//     setPreview(null);
//     setSelectedFile(null);

//     const input = document.getElementById(
//       "imageFile",
//     ) as HTMLInputElement | null;

//     if (input) input.value = "";
//   }

//   const imageSource = preview || product.image;

//   return (
//     <form action={formAction} className="space-y-6 p-6 w-full">
//       {state.message && (
//         <div
//           className={`rounded-md p-3 text-sm ${
//             state.success
//               ? "bg-green-50 text-green-700"
//               : "bg-red-50 text-red-700"
//           }`}
//         >
//           {state.message}
//         </div>
//       )}
//       <input type="hidden" name="id" value={product.id} />

//       {/* Keep existing image URL until replacement is implemented in the action */}
//       <input type="hidden" name="image" value={product.image ?? ""} />

//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           <Button variant="outline" size="icon">
//             <Link href="/admin/products">
//               <ArrowLeft className="h-4 w-4" />
//             </Link>
//           </Button>

//           <div>
//             <h2 className="text-xl font-semibold tracking-tight">
//               Product details
//             </h2>
//             <p className="text-sm text-muted-foreground">
//               Update your product information.
//             </p>
//           </div>
//         </div>

//         <Badge variant={product.isActive ? "default" : "secondary"}>
//           {product.isActive ? "Active product" : "Inactive product"}
//         </Badge>
//       </div>

//       {/* Basic information */}
//       <Card>
//         <CardHeader>
//           <div className="flex items-center gap-2">
//             <Package className="h-5 w-5 text-muted-foreground" />
//             <CardTitle>Basic information</CardTitle>
//           </div>
//           <CardDescription>
//             Manage the product name, URL and description.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-5">
//           <div className="space-y-2">
//             <Label htmlFor="name">Product name *</Label>
//             <Input
//               id="name"
//               name="name"
//               defaultValue={product.name}
//               placeholder="Enter product name"
//               required
//               minLength={2}
//               maxLength={150}
//             />
//           </div>

//           <div className="grid gap-5 md:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="slug">Product slug</Label>
//               <Input
//                 id="slug"
//                 name="slug"
//                 defaultValue={product.slug}
//                 placeholder="product-url-slug"
//               />
//               <p className="text-xs text-muted-foreground">
//                 Used in your product URL.
//               </p>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="sku">SKU</Label>
//               <Input
//                 id="sku"
//                 name="sku"
//                 defaultValue={product.sku ?? ""}
//                 placeholder="PROD-001"
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="description">Description</Label>
//             <Textarea
//               id="description"
//               name="description"
//               defaultValue={product.description ?? ""}
//               placeholder="Describe your product..."
//               rows={5}
//               maxLength={5000}
//               className="resize-y"
//             />
//           </div>
//         </CardContent>
//       </Card>

//       {/* Pricing and inventory */}
//       <Card>
//         <CardHeader>
//           <div className="flex items-center gap-2">
//             <IndianRupee className="h-5 w-5 text-muted-foreground" />
//             <CardTitle>Pricing and inventory</CardTitle>
//           </div>
//           <CardDescription>
//             Set your selling price and manage stock.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="grid gap-5 md:grid-cols-2">
//           <div className="space-y-2">
//             <Label htmlFor="price">Selling price (₹) *</Label>
//             <Input
//               id="price"
//               name="price"
//               type="number"
//               min="0.01"
//               step="0.01"
//               defaultValue={product.price}
//               required
//             />
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="compareAtPrice">Compare-at price (₹)</Label>
//             <Input
//               id="compareAtPrice"
//               name="compareAtPrice"
//               type="number"
//               min="0.01"
//               step="0.01"
//               defaultValue={product.compareAtPrice ?? ""}
//               placeholder="Original price"
//             />
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="stock">Stock quantity *</Label>
//             <Input
//               id="stock"
//               name="stock"
//               type="number"
//               min="0"
//               step="1"
//               defaultValue={product.stock}
//               required
//             />
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="weight">Weight</Label>
//             <Input
//               id="weight"
//               name="weight"
//               type="number"
//               min="0.01"
//               step="0.01"
//               defaultValue={product.weight ?? ""}
//               placeholder="Weight"
//             />
//           </div>
//         </CardContent>
//       </Card>

//       {/* Category */}
//       <Card>
//         <CardHeader>
//           <div className="flex items-center gap-2">
//             <Layers className="h-5 w-5 text-muted-foreground" />
//             <CardTitle>Organization</CardTitle>
//           </div>
//           <CardDescription>
//             Choose the category for this product.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-2">
//           <div className="space-y-2">
//             <Label htmlFor="categoryId">Product category *</Label>

//             <Select
//               name="categoryId"
//               value={categoryId}
//               onValueChange={setCategoryId}
//               required
//             >
//               <SelectTrigger id="categoryId" className="w-full">
//                 <SelectValue placeholder="Select category">
//                   {
//                     categories.find((category) => category.id === categoryId)
//                       ?.name
//                   }
//                 </SelectValue>
//               </SelectTrigger>

//               <SelectContent>
//                 {categories.map((category) => (
//                   <SelectItem key={category.id} value={category.id}>
//                     {category.name}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           {categories.length === 0 && (
//             <p className="text-sm text-destructive">
//               No active product categories found.
//             </p>
//           )}
//         </CardContent>
//       </Card>

//       {/* Product image */}
//       <Card>
//         <CardHeader>
//           <div className="flex items-center gap-2">
//             <ImagePlus className="h-5 w-5 text-muted-foreground" />
//             <CardTitle>Product image</CardTitle>
//           </div>
//           <CardDescription>
//             Upload a new image to replace the existing product image.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-4">
//           {imageSource ? (
//             <div className="relative h-56 w-full overflow-hidden rounded-lg border bg-muted sm:w-72">
//               <Image
//                 src={imageSource}
//                 alt={product.name}
//                 fill
//                 sizes="288px"
//                 className="object-contain"
//               />

//               {preview && (
//                 <Button
//                   type="button"
//                   size="icon"
//                   variant="destructive"
//                   className="absolute right-2 top-2"
//                   onClick={removeSelectedImage}
//                 >
//                   <X className="h-4 w-4" />
//                 </Button>
//               )}
//             </div>
//           ) : (
//             <div className="flex h-40 w-full flex-col items-center justify-center rounded-lg border border-dashed bg-muted/30 text-muted-foreground sm:w-72">
//               <ImagePlus className="mb-2 h-8 w-8" />
//               <p className="text-sm">No product image</p>
//             </div>
//           )}

//           <div className="space-y-2">
//             <Label htmlFor="imageFile">Upload replacement image</Label>
//             <Input
//               id="imageFile"
//               name="imageFile"
//               type="file"
//               accept="image/jpeg,image/png,image/webp,image/avif"
//               onChange={(event) => handleImageChange(event.target.files?.[0])}
//             />
//             <p className="text-xs text-muted-foreground">
//               JPEG, PNG, WebP or AVIF. Maximum size: 5 MB.
//             </p>
//             {selectedFile && (
//               <p className="text-sm text-muted-foreground">
//                 Selected: {selectedFile.name}
//               </p>
//             )}
//           </div>
//         </CardContent>
//       </Card>

//       {/* Visibility */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Visibility and promotion</CardTitle>
//           <CardDescription>
//             Control product availability and featured placement.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-5">
//           <label className="flex cursor-pointer items-center gap-3">
//             <Checkbox
//               name="isActive"
//               value="on"
//               defaultChecked={product.isActive}
//             />
//             <div>
//               <p className="text-sm font-medium">Active product</p>
//               <p className="text-xs text-muted-foreground">
//                 Make this product available in your store.
//               </p>
//             </div>
//           </label>

//           <label className="flex cursor-pointer items-center gap-3">
//             <Checkbox
//               name="isFeatured"
//               value="on"
//               defaultChecked={product.isFeatured}
//             />
//             <div>
//               <p className="text-sm font-medium">Featured product</p>
//               <p className="text-xs text-muted-foreground">
//                 Highlight this product in featured sections.
//               </p>
//             </div>
//           </label>
//         </CardContent>
//       </Card>

//       {/* Actions */}
//       <div className="flex flex-col-reverse justify-end gap-3 border-t pt-5 sm:flex-row">
//         <Button variant="outline">
//           <Link href="/admin/products">Cancel</Link>
//         </Button>

//         <Button type="submit" disabled={isPending || categories.length === 0}>
//           <Save className="mr-2 h-4 w-4" />
//           {isPending ? "Saving changes..." : "Save changes"}
//         </Button>
//       </div>
//     </form>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ImagePlus,
  Package,
  IndianRupee,
  Layers,
  Save,
  X,
  Tag,
  Boxes,
  Eye,
  Star,
  FileText,
} from "lucide-react";

import { useActionState } from "react";
import { updateProductAction } from "@/actions/Product";
import { initialProductState } from "@/lib/validation/product";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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

type ProductData = {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  description: string | null;
  image: string | null;
  imagePublicId?: string | null;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  weight: number | null;
  categoryId: string;
  isActive: boolean;
  isFeatured: boolean;
};

type CategoryOption = {
  id: string;
  name: string;
};

type Props = {
  product: ProductData;
  categories: CategoryOption[];
};

export default function EditProductForm({ product, categories }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [state, formAction, isPending] = useActionState(
    updateProductAction,
    initialProductState,
  );

  const [categoryId, setCategoryId] = useState<string | null>(
    product.categoryId,
  );

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleImageChange(file?: File) {
    if (!file) return;

    const nextPreview = URL.createObjectURL(file);

    setPreview(nextPreview);
    setSelectedFile(file);
  }

  function removeSelectedImage() {
    setPreview(null);
    setSelectedFile(null);

    const input = document.getElementById(
      "imageFile",
    ) as HTMLInputElement | null;

    if (input) input.value = "";
  }

  const imageSource = preview || product.image;

  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  return (
    <form action={formAction} className="min-h-screen bg-muted/20">
      <input type="hidden" name="id" value={product.id} />
      <input type="hidden" name="image" value={product.image ?? ""} />

      <div className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
        {/* Page header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Button variant="outline" size="icon" className="mt-1 shrink-0">
              <Link href="/admin/products" aria-label="Back to products">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  Edit product
                </h1>

                <Badge variant={product.isActive ? "default" : "secondary"}>
                  {product.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">
                Manage product details, pricing, inventory and visibility.
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                Product ID: {product.id}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">
              <Link href="/admin/products">Cancel</Link>
            </Button>

            <Button
              type="submit"
              disabled={isPending || categories.length === 0}
            >
              <Save className="mr-2 h-4 w-4" />
              {isPending ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </div>

        {/* Action feedback */}
        {state.message && (
          <div
            role="status"
            className={`rounded-lg border p-4 text-sm ${
              state.success
                ? "border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300"
                : "border-destructive/30 bg-destructive/5 text-destructive"
            }`}
          >
            {state.message}
          </div>
        )}

        {/* Main layout */}
        <div className="grid items-start gap-6 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-6 lg:col-span-2">
            {/* Basic information */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Package className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <CardTitle>Basic information</CardTitle>
                    <CardDescription>
                      Product name, URL and description.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Product name *</Label>
                  <Input
                    id="name"
                    name="name"
                    defaultValue={product.name}
                    placeholder="Enter product name"
                    required
                    minLength={2}
                    maxLength={150}
                    className="h-11"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="slug">Product slug</Label>
                    <Input
                      id="slug"
                      name="slug"
                      defaultValue={product.slug}
                      placeholder="product-url-slug"
                      className="h-11"
                    />
                    <p className="text-xs text-muted-foreground">
                      Used in your product URL.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      name="sku"
                      defaultValue={product.sku ?? ""}
                      placeholder="PROD-001"
                      className="h-11"
                    />
                    <p className="text-xs text-muted-foreground">
                      Unique product identifier.
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    defaultValue={product.description ?? ""}
                    placeholder="Write a detailed product description..."
                    rows={6}
                    maxLength={5000}
                    className="resize-y"
                  />
                  <p className="text-xs text-muted-foreground">
                    Describe your product and its key features.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Pricing and inventory */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <IndianRupee className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <CardTitle>Pricing and inventory</CardTitle>
                    <CardDescription>
                      Configure selling price and available stock.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="price">Selling price (₹) *</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      min="0.01"
                      step="0.01"
                      defaultValue={product.price}
                      required
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="compareAtPrice">Compare-at price (₹)</Label>
                    <Input
                      id="compareAtPrice"
                      name="compareAtPrice"
                      type="number"
                      min="0.01"
                      step="0.01"
                      defaultValue={product.compareAtPrice ?? ""}
                      placeholder="Original price"
                      className="h-11"
                    />
                    <p className="text-xs text-muted-foreground">
                      Optional original price for showing discounts.
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock quantity *</Label>
                    <Input
                      id="stock"
                      name="stock"
                      type="number"
                      min="0"
                      step="1"
                      defaultValue={product.stock}
                      required
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight</Label>
                    <Input
                      id="weight"
                      name="weight"
                      type="number"
                      min="0.01"
                      step="0.01"
                      defaultValue={product.weight ?? ""}
                      placeholder="Weight"
                      className="h-11"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Category */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Layers className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <CardTitle>Product organization</CardTitle>
                    <CardDescription>
                      Assign this product to a category.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <Label htmlFor="categoryId">Product category *</Label>

                <Select
                  name="categoryId"
                  value={categoryId ?? undefined}
                  onValueChange={setCategoryId}
                  required
                  disabled={categories.length === 0}
                >
                  <SelectTrigger id="categoryId" className="h-11 w-full">
                    <SelectValue placeholder="Select a category">
                      {selectedCategory?.name}
                    </SelectValue>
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
                  <p className="text-sm text-destructive">
                    No active product categories found. Create a category first.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-6">
            {/* Image */}
            <Card className="overflow-hidden shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <ImagePlus className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <CardTitle>Product image</CardTitle>
                    <CardDescription>Main product photograph.</CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border bg-muted/30">
                  {imageSource ? (
                    <Image
                      src={imageSource}
                      alt={product.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-contain p-3"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Package className="h-12 w-12" />
                      <p className="text-sm">No product image</p>
                    </div>
                  )}

                  {preview && (
                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      className="absolute right-3 top-3"
                      onClick={removeSelectedImage}
                      aria-label="Remove selected replacement image"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="imageFile">Replace image</Label>

                  <Input
                    id="imageFile"
                    name="imageFile"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(event) =>
                      handleImageChange(event.target.files?.[0])
                    }
                    className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-xs file:font-medium"
                  />

                  <p className="text-xs text-muted-foreground">
                    JPEG, PNG, WebP or AVIF. Maximum size: 5 MB.
                  </p>

                  {selectedFile && (
                    <div className="rounded-md bg-muted p-2 text-xs">
                      <p className="truncate font-medium">
                        {selectedFile.name}
                      </p>
                      <p className="mt-1 text-muted-foreground">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Visibility */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Eye className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <CardTitle>Visibility</CardTitle>
                    <CardDescription>
                      Manage store availability.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <Checkbox
                    name="isActive"
                    value="on"
                    defaultChecked={product.isActive}
                    className="mt-0.5"
                  />

                  <div className="space-y-1">
                    <p className="text-sm font-medium">Active product</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Make this product available in your store.
                    </p>
                  </div>
                </label>

                <Separator />

                <label className="flex cursor-pointer items-start gap-3">
                  <Checkbox
                    name="isFeatured"
                    value="on"
                    defaultChecked={product.isFeatured}
                    className="mt-0.5"
                  />

                  <div className="space-y-1">
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <Star className="h-3.5 w-3.5 text-amber-500" />
                      Featured product
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Highlight this product in featured sections.
                    </p>
                  </div>
                </label>
              </CardContent>
            </Card>

            {/* Product summary */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="h-4 w-4" />
                  Product summary
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">SKU</span>
                  <span className="font-medium">
                    {product.sku || "Not assigned"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Stock</span>
                  <Badge
                    variant={product.stock > 0 ? "secondary" : "destructive"}
                  >
                    {product.stock} units
                  </Badge>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Category</span>
                  <span className="max-w-[60%] truncate font-medium">
                    {selectedCategory?.name ?? "Not selected"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Selling price</span>
                  <span className="font-semibold">
                    ₹{Number(product.price).toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom save bar */}
        <div className="sticky bottom-0 z-20 -mx-4 border-t bg-background/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Review your changes before saving.
            </p>

            <div className="flex gap-2">
              <Button variant="outline">
                <Link href="/admin/products">Cancel</Link>
              </Button>

              <Button
                type="submit"
                disabled={isPending || categories.length === 0}
              >
                <Save className="mr-2 h-4 w-4" />
                {isPending ? "Saving changes..." : "Save changes"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
