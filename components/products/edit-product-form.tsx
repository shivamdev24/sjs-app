// "use client";

// import { useEffect, useState } from "react";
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
//   Tag,
//   Boxes,
//   Eye,
//   Star,
//   FileText,
// } from "lucide-react";

// import { useActionState } from "react";
// import { updateProductAction } from "@/actions/Product";
// import { initialProductState } from "@/lib/validation/product";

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
// import { Separator } from "@/components/ui/separator";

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

//   useEffect(() => {
//     return () => {
//       if (preview) URL.revokeObjectURL(preview);
//     };
//   }, [preview]);

//   function handleImageChange(file?: File) {
//     if (!file) return;

//     const nextPreview = URL.createObjectURL(file);

//     setPreview(nextPreview);
//     setSelectedFile(file);
//   }

//   function removeSelectedImage() {
//     setPreview(null);
//     setSelectedFile(null);

//     const input = document.getElementById(
//       "imageFile",
//     ) as HTMLInputElement | null;

//     if (input) input.value = "";
//   }

//   const imageSource = preview || product.image;

//   const selectedCategory = categories.find(
//     (category) => category.id === categoryId,
//   );

//   return (
//     <form action={formAction} className="min-h-screen bg-muted/20">
//       <input type="hidden" name="id" value={product.id} />
//       <input type="hidden" name="image" value={product.image ?? ""} />

//       <div className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
//         {/* Page header */}
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex items-start gap-3">
//             <Button variant="outline" size="icon" className="mt-1 shrink-0">
//               <Link href="/admin/products" aria-label="Back to products">
//                 <ArrowLeft className="h-4 w-4" />
//               </Link>
//             </Button>

//             <div>
//               <div className="flex flex-wrap items-center gap-2">
//                 <h1 className="text-2xl font-bold tracking-tight">
//                   Edit product
//                 </h1>

//                 <Badge variant={product.isActive ? "default" : "secondary"}>
//                   {product.isActive ? "Active" : "Inactive"}
//                 </Badge>
//               </div>

//               <p className="mt-1 text-sm text-muted-foreground">
//                 Manage product details, pricing, inventory and visibility.
//               </p>

//               <p className="mt-2 text-xs text-muted-foreground">
//                 Product ID: {product.id}
//               </p>
//             </div>
//           </div>

//           <div className="flex gap-2">
//             <Button variant="outline">
//               <Link href="/admin/products">Cancel</Link>
//             </Button>

//             <Button
//               type="submit"
//               disabled={isPending || categories.length === 0}
//             >
//               <Save className="mr-2 h-4 w-4" />
//               {isPending ? "Saving..." : "Save changes"}
//             </Button>
//           </div>
//         </div>

//         {/* Action feedback */}
//         {state.message && (
//           <div
//             role="status"
//             className={`rounded-lg border p-4 text-sm ${
//               state.success
//                 ? "border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300"
//                 : "border-destructive/30 bg-destructive/5 text-destructive"
//             }`}
//           >
//             {state.message}
//           </div>
//         )}

//         {/* Main layout */}
//         <div className="grid items-start gap-6 lg:grid-cols-3">
//           {/* Main column */}
//           <div className="space-y-6 lg:col-span-2">
//             {/* Basic information */}
//             <Card className="shadow-sm">
//               <CardHeader>
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
//                     <Package className="h-5 w-5 text-primary" />
//                   </div>

//                   <div>
//                     <CardTitle>Basic information</CardTitle>
//                     <CardDescription>
//                       Product name, URL and description.
//                     </CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-5">
//                 <div className="space-y-2">
//                   <Label htmlFor="name">Product name *</Label>
//                   <Input
//                     id="name"
//                     name="name"
//                     defaultValue={product.name}
//                     placeholder="Enter product name"
//                     required
//                     minLength={2}
//                     maxLength={150}
//                     className="h-11"
//                   />
//                 </div>

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <div className="space-y-2">
//                     <Label htmlFor="slug">Product slug</Label>
//                     <Input
//                       id="slug"
//                       name="slug"
//                       defaultValue={product.slug}
//                       placeholder="product-url-slug"
//                       className="h-11"
//                     />
//                     <p className="text-xs text-muted-foreground">
//                       Used in your product URL.
//                     </p>
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="sku">SKU</Label>
//                     <Input
//                       id="sku"
//                       name="sku"
//                       defaultValue={product.sku ?? ""}
//                       placeholder="PROD-001"
//                       className="h-11"
//                     />
//                     <p className="text-xs text-muted-foreground">
//                       Unique product identifier.
//                     </p>
//                   </div>
//                 </div>

//                 <Separator />

//                 <div className="space-y-2">
//                   <Label htmlFor="description">Description</Label>
//                   <Textarea
//                     id="description"
//                     name="description"
//                     defaultValue={product.description ?? ""}
//                     placeholder="Write a detailed product description..."
//                     rows={6}
//                     maxLength={5000}
//                     className="resize-y"
//                   />
//                   <p className="text-xs text-muted-foreground">
//                     Describe your product and its key features.
//                   </p>
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Pricing and inventory */}
//             <Card className="shadow-sm">
//               <CardHeader>
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
//                     <IndianRupee className="h-5 w-5 text-primary" />
//                   </div>

//                   <div>
//                     <CardTitle>Pricing and inventory</CardTitle>
//                     <CardDescription>
//                       Configure selling price and available stock.
//                     </CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-5">
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <div className="space-y-2">
//                     <Label htmlFor="price">Selling price (₹) *</Label>
//                     <Input
//                       id="price"
//                       name="price"
//                       type="number"
//                       min="0.01"
//                       step="0.01"
//                       defaultValue={product.price}
//                       required
//                       className="h-11"
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="compareAtPrice">Compare-at price (₹)</Label>
//                     <Input
//                       id="compareAtPrice"
//                       name="compareAtPrice"
//                       type="number"
//                       min="0.01"
//                       step="0.01"
//                       defaultValue={product.compareAtPrice ?? ""}
//                       placeholder="Original price"
//                       className="h-11"
//                     />
//                     <p className="text-xs text-muted-foreground">
//                       Optional original price for showing discounts.
//                     </p>
//                   </div>
//                 </div>

//                 <Separator />

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <div className="space-y-2">
//                     <Label htmlFor="stock">Stock quantity *</Label>
//                     <Input
//                       id="stock"
//                       name="stock"
//                       type="number"
//                       min="0"
//                       step="1"
//                       defaultValue={product.stock}
//                       required
//                       className="h-11"
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="weight">Weight</Label>
//                     <Input
//                       id="weight"
//                       name="weight"
//                       type="number"
//                       min="0.01"
//                       step="0.01"
//                       defaultValue={product.weight ?? ""}
//                       placeholder="Weight"
//                       className="h-11"
//                     />
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Category */}
//             <Card className="shadow-sm">
//               <CardHeader>
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
//                     <Layers className="h-5 w-5 text-primary" />
//                   </div>

//                   <div>
//                     <CardTitle>Product organization</CardTitle>
//                     <CardDescription>
//                       Assign this product to a category.
//                     </CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-3">
//                 <Label htmlFor="categoryId">Product category *</Label>

//                 <Select
//                   name="categoryId"
//                   value={categoryId ?? undefined}
//                   onValueChange={setCategoryId}
//                   required
//                   disabled={categories.length === 0}
//                 >
//                   <SelectTrigger id="categoryId" className="h-11 w-full">
//                     <SelectValue placeholder="Select a category">
//                       {selectedCategory?.name}
//                     </SelectValue>
//                   </SelectTrigger>

//                   <SelectContent>
//                     {categories.map((category) => (
//                       <SelectItem key={category.id} value={category.id}>
//                         {category.name}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 {categories.length === 0 && (
//                   <p className="text-sm text-destructive">
//                     No active product categories found. Create a category first.
//                   </p>
//                 )}
//               </CardContent>
//             </Card>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6 lg:sticky lg:top-6">
//             {/* Image */}
//             <Card className="overflow-hidden shadow-sm">
//               <CardHeader>
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
//                     <ImagePlus className="h-5 w-5 text-primary" />
//                   </div>

//                   <div>
//                     <CardTitle>Product image</CardTitle>
//                     <CardDescription>Main product photograph.</CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-4">
//                 <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border bg-muted/30">
//                   {imageSource ? (
//                     <Image
//                       src={imageSource}
//                       alt={product.name}
//                       fill
//                       sizes="(max-width: 1024px) 100vw, 33vw"
//                       className="object-contain p-3"
//                     />
//                   ) : (
//                     <div className="flex flex-col items-center gap-2 text-muted-foreground">
//                       <Package className="h-12 w-12" />
//                       <p className="text-sm">No product image</p>
//                     </div>
//                   )}

//                   {preview && (
//                     <Button
//                       type="button"
//                       size="icon"
//                       variant="destructive"
//                       className="absolute right-3 top-3"
//                       onClick={removeSelectedImage}
//                       aria-label="Remove selected replacement image"
//                     >
//                       <X className="h-4 w-4" />
//                     </Button>
//                   )}
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="imageFile">Replace image</Label>

//                   <Input
//                     id="imageFile"
//                     name="imageFile"
//                     type="file"
//                     accept="image/jpeg,image/png,image/webp,image/avif"
//                     onChange={(event) =>
//                       handleImageChange(event.target.files?.[0])
//                     }
//                     className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-xs file:font-medium"
//                   />

//                   <p className="text-xs text-muted-foreground">
//                     JPEG, PNG, WebP or AVIF. Maximum size: 5 MB.
//                   </p>

//                   {selectedFile && (
//                     <div className="rounded-md bg-muted p-2 text-xs">
//                       <p className="truncate font-medium">
//                         {selectedFile.name}
//                       </p>
//                       <p className="mt-1 text-muted-foreground">
//                         {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Visibility */}
//             <Card className="shadow-sm">
//               <CardHeader>
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
//                     <Eye className="h-5 w-5 text-primary" />
//                   </div>

//                   <div>
//                     <CardTitle>Visibility</CardTitle>
//                     <CardDescription>
//                       Manage store availability.
//                     </CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-5">
//                 <label className="flex cursor-pointer items-start gap-3">
//                   <Checkbox
//                     name="isActive"
//                     value="on"
//                     defaultChecked={product.isActive}
//                     className="mt-0.5"
//                   />

//                   <div className="space-y-1">
//                     <p className="text-sm font-medium">Active product</p>
//                     <p className="text-xs leading-relaxed text-muted-foreground">
//                       Make this product available in your store.
//                     </p>
//                   </div>
//                 </label>

//                 <Separator />

//                 <label className="flex cursor-pointer items-start gap-3">
//                   <Checkbox
//                     name="isFeatured"
//                     value="on"
//                     defaultChecked={product.isFeatured}
//                     className="mt-0.5"
//                   />

//                   <div className="space-y-1">
//                     <p className="flex items-center gap-2 text-sm font-medium">
//                       <Star className="h-3.5 w-3.5 text-amber-500" />
//                       Featured product
//                     </p>
//                     <p className="text-xs leading-relaxed text-muted-foreground">
//                       Highlight this product in featured sections.
//                     </p>
//                   </div>
//                 </label>
//               </CardContent>
//             </Card>

//             {/* Product summary */}
//             <Card className="shadow-sm">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2 text-base">
//                   <FileText className="h-4 w-4" />
//                   Product summary
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="space-y-3 text-sm">
//                 <div className="flex items-center justify-between gap-3">
//                   <span className="text-muted-foreground">SKU</span>
//                   <span className="font-medium">
//                     {product.sku || "Not assigned"}
//                   </span>
//                 </div>

//                 <Separator />

//                 <div className="flex items-center justify-between gap-3">
//                   <span className="text-muted-foreground">Stock</span>
//                   <Badge
//                     variant={product.stock > 0 ? "secondary" : "destructive"}
//                   >
//                     {product.stock} units
//                   </Badge>
//                 </div>

//                 <Separator />

//                 <div className="flex items-center justify-between gap-3">
//                   <span className="text-muted-foreground">Category</span>
//                   <span className="max-w-[60%] truncate font-medium">
//                     {selectedCategory?.name ?? "Not selected"}
//                   </span>
//                 </div>

//                 <Separator />

//                 <div className="flex items-center justify-between gap-3">
//                   <span className="text-muted-foreground">Selling price</span>
//                   <span className="font-semibold">
//                     ₹{Number(product.price).toFixed(2)}
//                   </span>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>

//         {/* Bottom save bar */}
//         <div className="sticky bottom-0 z-20 -mx-4 border-t bg-background/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
//           <div className="mx-auto flex max-w-7xl flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <p className="text-xs text-muted-foreground">
//               Review your changes before saving.
//             </p>

//             <div className="flex gap-2">
//               <Button variant="outline">
//                 <Link href="/admin/products">Cancel</Link>
//               </Button>

//               <Button
//                 type="submit"
//                 disabled={isPending || categories.length === 0}
//               >
//                 <Save className="mr-2 h-4 w-4" />
//                 {isPending ? "Saving changes..." : "Save changes"}
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </form>
//   );
// }

"use client";

import { useActionState, useEffect, useState } from "react";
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
  Eye,
  Star,
  FileText,
  Boxes,
  Tag,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
  Upload,
} from "lucide-react";

import { updateProductAction } from "@/actions/Product";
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

const formatPrice = (value: number | string | null | undefined) => {
  const amount = Number(value ?? 0);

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

export default function EditProductForm({ product, categories }: Props) {
  const [state, formAction, isPending] = useActionState(
    updateProductAction,
    initialProductState,
  );

  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [categoryId, setCategoryId] = useState<string | null>(
    product.categoryId,
  );
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [isActive, setIsActive] = useState(product.isActive);
  const [isFeatured, setIsFeatured] = useState(product.isFeatured);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleImageChange(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    if (file.size > 5 * 1024 * 1024) {
      return;
    }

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

    const input = document.getElementById(
      "imageFile",
    ) as HTMLInputElement | null;

    if (input) input.value = "";
  }

  const imageSource = preview || product.image;

  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  const numericStock = Number(stock);
  const numericPrice = Number(price);

  const stockStatus =
    numericStock <= 0
      ? "Out of stock"
      : numericStock <= 5
        ? "Low stock"
        : "In stock";

  const stockColor =
    numericStock <= 0
      ? "text-red-600 bg-red-500/10 border-red-500/20"
      : numericStock <= 5
        ? "text-amber-600 bg-amber-500/10 border-amber-500/20"
        : "text-emerald-600 bg-emerald-500/10 border-emerald-500/20";

  return (
    <form action={formAction} className="min-h-screen  ">
      <input type="hidden" name="id" value={product.id} />
      <input type="hidden" name="image" value={product.image ?? ""} />
      <input type="hidden" name="categoryId" value={categoryId ?? ""} />

      <div className="mx-auto w-full max-w-[1500px] space-y-6 p-4 sm:p-6 lg:p-8">
        {/* Header */}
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
                    className={
                      product.isActive
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                    }
                  >
                    {product.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>

                <h1 className="text-2xl font-black tracking-tight text-[#5c201d] dark:text-[#fff3dc] sm:text-3xl">
                  Edit product
                </h1>

                <p className="mt-1 max-w-xl text-sm text-[#79534a] dark:text-[#d8bdb0]">
                  Update product information, pricing, inventory and store
                  visibility.
                </p>

                <p className="mt-3 flex items-center gap-2 text-xs text-[#8d6b5b] dark:text-[#c9a99a]">
                  <Tag className="size-3.5" />
                  ID: <span className="font-mono">{product.id}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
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
                {isPending ? "Saving changes..." : "Save changes"}
              </Button>
            </div>
          </div>
        </div>

        {/* Feedback */}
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

        {/* Content */}
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-6">
            {/* Basic information */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5 sm:p-6">
                <SectionHeading
                  icon={Package}
                  title="Basic information"
                  description="Manage the product name, URL, SKU and description."
                />
              </CardHeader>

              <CardContent className="space-y-5 p-5 sm:p-6">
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
                    <FieldHint>Used in your product URL.</FieldHint>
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
                    <FieldHint>Unique product identifier.</FieldHint>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="description">Product description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    defaultValue={product.description ?? ""}
                    placeholder="Write a detailed product description..."
                    rows={6}
                    maxLength={5000}
                    className="resize-y leading-relaxed"
                  />
                  <FieldHint>
                    Include product details, features and useful information for
                    customers.
                  </FieldHint>
                </div>
              </CardContent>
            </Card>

            {/* Pricing and inventory */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5 sm:p-6">
                <SectionHeading
                  icon={IndianRupee}
                  title="Pricing and inventory"
                  description="Set your selling price, original price and stock quantity."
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
                        min="0.01"
                        step="0.01"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        required
                        className="h-11 pl-9"
                      />
                    </div>
                    <FieldHint>Current price customers will pay.</FieldHint>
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
                        defaultValue={product.compareAtPrice ?? ""}
                        placeholder="Original price"
                        className="h-11 pl-9"
                      />
                    </div>
                    <FieldHint>
                      Optional original price for discount display.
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
                        min="0"
                        step="1"
                        value={stock}
                        onChange={(event) => setStock(event.target.value)}
                        required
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
                      defaultValue={product.weight ?? ""}
                      placeholder="Enter weight"
                      className="h-11"
                    />
                    <FieldHint>Optional product weight.</FieldHint>
                  </div>
                </div>

                <div className="rounded-xl border border-[#c89222]/20 bg-[#c89222]/5 p-4 dark:bg-[#c89222]/10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        Current selling price
                      </p>
                      <p className="mt-1 text-xl font-black text-[#a80707] dark:text-[#f2b84b]">
                        {formatPrice(numericPrice)}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        Available stock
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
                  description="Organize your product into the correct store category."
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
                  <p className="text-sm text-destructive">
                    No active product categories found. Create a category first.
                  </p>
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
            {/* Product image */}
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
                  {imageSource ? (
                    <Image
                      src={imageSource}
                      alt={product.name}
                      fill
                      unoptimized={!!preview}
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
                      aria-label="Remove selected replacement image"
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
                  <Label htmlFor="imageFile">Replace product image</Label>

                  <Input
                    id="imageFile"
                    name="imageFile"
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
                    <p className="flex items-center gap-2 text-sm font-semibold">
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

            {/* Summary */}
            <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
              <CardHeader className="border-b bg-card/60 p-5">
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="size-4 text-[#a80707] dark:text-[#f2b84b]" />
                  Live product summary
                </CardTitle>
                <CardDescription>
                  Preview of your current form values.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">SKU</span>
                  <span className="max-w-[65%] truncate text-right text-sm font-semibold">
                    {product.sku || "Not assigned"}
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
                    {formatPrice(numericPrice)}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Store preview link */}
            <Button
              variant="outline"
              className="w-full border-[#c89222]/30 bg-card hover:bg-[#c89222]/10"
            >
              <Link
                href={`/store/${product.slug}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center"
              >
                <ExternalLink className="mr-2 size-4" />
                View product page
              </Link>
            </Button>
          </aside>
        </div>

        {/* Bottom save bar */}
        <div className=" z-30 -mx-4 border-t rounded-2xl border-[#c89222]/20 bg-background/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
              <CheckCircle2 className="size-4 text-emerald-600" />
              Review your changes before saving.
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
                {isPending ? "Saving changes..." : "Save product"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
