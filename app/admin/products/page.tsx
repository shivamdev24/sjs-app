// import Link from "next/link";
// import Image from "next/image";

// import { listProducts } from "@/services/Product";
// import { listCategories } from "@/services/Categories";
// import ProductSearch from "@/components/products/product-search";

// import {
//   Plus,
//   Search,
//   Package,
//   ChevronLeft,
//   ChevronRight,
//   Pencil,
//   ImageIcon,
//   SlidersHorizontal,
//   ArrowUpRight,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Separator } from "@/components/ui/separator";

// type ProductsPageProps = {
//   searchParams: Promise<{
//     search?: string;
//     categoryId?: string;
//     page?: string;
//   }>;
// };
// export const instant = false;

// export default async function ProductsPage({
//   searchParams,
// }: ProductsPageProps) {
//   const params = await searchParams;

//   const search = params.search?.trim() || undefined;
//   const categoryId = params.categoryId || undefined;
//   const page = Math.max(1, Number(params.page) || 1);

//   // Fetch data first
//   const [products, categories] = await Promise.all([
//     listProducts({
//       search,
//       categoryId,
//       page,
//       pageSize: 10,
//     }),
//     listCategories({
//       type: "PRODUCT",
//       isActive: true,
//       pageSize: 100,
//     }),
//   ]);

//   const pro = products;
//   console.log("product", pro);
//   // Calculate selected category after fetching
//   const selectedCategory = categories.items.find(
//     (category) => category.id === categoryId,
//   );

//   const queryParams = new URLSearchParams();

//   if (search) queryParams.set("search", search);
//   if (categoryId) queryParams.set("categoryId", categoryId);

//   function paginationUrl(targetPage: number) {
//     const query = new URLSearchParams(queryParams);
//     query.set("page", String(targetPage));
//     return `/admin/products?${query.toString()}`;
//   }

//   return (
//     <div className="space-y-8 p-4 md:p-8">
//       {/* Page header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div className="space-y-1">
//           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//             <Package className="h-4 w-4" />
//             <span>Store management</span>
//             <span>/</span>
//             <span>Products</span>
//           </div>

//           <h1 className="text-3xl font-bold tracking-tight">Products</h1>

//           <p className="text-sm text-muted-foreground">
//             Manage your catalog, inventory, pricing and product visibility.
//           </p>
//         </div>

//         <Button className="gap-2">
//           <Link href="/admin/products/new">
//             <Plus className="h-4 w-4" />
//             Add product
//           </Link>
//         </Button>
//       </div>

//       {/* Overview cards */}
//       <div className="grid gap-4 sm:grid-cols-2">
//         <Card>
//           <CardContent className="flex items-center justify-between p-5">
//             <div>
//               <p className="text-sm text-muted-foreground">Total products</p>
//               <p className="mt-2 text-2xl font-bold tabular-nums">
//                 {products.total}
//               </p>
//             </div>

//             <div className="rounded-xl bg-primary/10 p-3 text-primary">
//               <Package className="h-6 w-6" />
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="flex items-center justify-between p-5">
//             <div>
//               <p className="text-sm text-muted-foreground">Current page</p>
//               <p className="mt-2 text-2xl font-bold tabular-nums">
//                 {products.page} / {Math.max(products.pageCount, 1)}
//               </p>
//             </div>

//             <div className="rounded-xl bg-primary/10 p-3 text-primary">
//               <SlidersHorizontal className="h-6 w-6" />
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <Separator />
//       {/* Search and filters */}

//       <div className="flex flex-col gap-3 md:flex-row">
//         <div className="flex-1">
//           <ProductSearch
//             placeholder="Search by name, SKU, category, slug or description..."
//             resultsHref="/v1/products"
//             searchParam="search"
//             productHrefPrefix="/admin/products"
//             productHrefType="id"
//           />
//         </div>

//         <form method="GET" className="flex gap-2">
//           <input type="hidden" name="search" value={search ?? ""} />

//           <div className="w-full md:w-64">
//             <Select name="categoryId" defaultValue={categoryId ?? "all"}>
//               <SelectTrigger className="w-full">
//                 <SelectValue>
//                   {selectedCategory?.name ?? "All categories"}
//                 </SelectValue>
//               </SelectTrigger>

//               <SelectContent>
//                 <SelectItem value="all">All categories</SelectItem>

//                 {categories.items.map((category) => (
//                   <SelectItem key={category.id} value={category.id}>
//                     {category.name}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           <Button type="submit" variant="outline">
//             Filter
//           </Button>
//         </form>
//       </div>
//       <Separator />

//       {/* Product table */}
//       <Card className="overflow-hidden">
//         <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
//           <div>
//             <h2 className="text-lg font-semibold">Product catalog</h2>
//             <p className="text-sm text-muted-foreground">
//               Showing {products.items.length} of {products.total} products
//             </p>
//           </div>

//           <Badge variant="secondary">
//             Page {products.page} of {products.pageCount}
//           </Badge>
//         </div>

//         <Separator />

//         <div className="overflow-x-auto">
//           <Table>
//             <TableHeader>
//               <TableRow className="bg-muted/40">
//                 <TableHead className="min-w-[260px]">Product</TableHead>
//                 <TableHead>SKU</TableHead>
//                 <TableHead>Category</TableHead>
//                 <TableHead>Price</TableHead>
//                 <TableHead>Stock</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Featured</TableHead>
//                 <TableHead className="text-right">Actions</TableHead>
//               </TableRow>
//             </TableHeader>

//             <TableBody>
//               {products.items.map((product) => (
//                 <TableRow key={product.id} className="group">
//                   {/* Product */}
//                   <TableCell>
//                     <div className="flex items-center gap-3">
//                       <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
//                         {product.image ? (
//                           <Image
//                             src={product.image}
//                             alt={product.name}
//                             fill
//                             sizes="48px"
//                             className="object-cover"
//                           />
//                         ) : (
//                           <ImageIcon className="h-5 w-5 text-muted-foreground" />
//                         )}
//                       </div>

//                       <div className="min-w-0">
//                         <p className="font-medium leading-none">
//                           {product.name}
//                         </p>
//                         <p className="mt-1 max-w-[180px] truncate text-xs text-muted-foreground">
//                           {product.slug}
//                         </p>
//                       </div>
//                     </div>
//                   </TableCell>

//                   {/* SKU */}
//                   <TableCell>
//                     <span className="text-sm text-muted-foreground">
//                       {product.sku || "—"}
//                     </span>
//                   </TableCell>

//                   {/* Category */}
//                   <TableCell>
//                     <Badge variant="outline">{product.category.name}</Badge>
//                   </TableCell>

//                   {/* Price */}
//                   <TableCell>
//                     <div className="font-medium tabular-nums">
//                       ₹{Number(product.price).toFixed(2)}
//                     </div>

//                     {product.compareAtPrice && (
//                       <div className="text-xs text-muted-foreground line-through">
//                         ₹{Number(product.compareAtPrice).toFixed(2)}
//                       </div>
//                     )}
//                   </TableCell>

//                   {/* Stock */}
//                   <TableCell>
//                     <Badge
//                       variant={
//                         product.stock === 0
//                           ? "destructive"
//                           : product.stock <= 5
//                             ? "secondary"
//                             : "outline"
//                       }
//                     >
//                       {product.stock === 0
//                         ? "Out of stock"
//                         : product.stock <= 5
//                           ? `${product.stock} left`
//                           : `${product.stock} units`}
//                     </Badge>
//                   </TableCell>

//                   {/* Status */}
//                   <TableCell>
//                     <Badge variant={product.isActive ? "default" : "secondary"}>
//                       {product.isActive ? "Active" : "Inactive"}
//                     </Badge>
//                   </TableCell>

//                   {/* Featured */}
//                   <TableCell>
//                     {product.isFeatured ? (
//                       <Badge variant="outline">Featured</Badge>
//                     ) : (
//                       <span className="text-muted-foreground">—</span>
//                     )}
//                   </TableCell>

//                   {/* Actions */}
//                   <TableCell className="text-right">
//                     <Button variant="ghost" size="sm" className="gap-2">
//                       <Link href={`/admin/products/${product.id}/edit`}>
//                         <Pencil className="h-3.5 w-3.5" />
//                         Edit
//                         <ArrowUpRight className="h-3 w-3 opacity-50" />
//                       </Link>
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}

//               {products.items.length === 0 && (
//                 <TableRow>
//                   <TableCell colSpan={8} className="h-64">
//                     <div className="flex flex-col items-center justify-center gap-3 text-center">
//                       <div className="rounded-full bg-muted p-4">
//                         <Package className="h-8 w-8 text-muted-foreground" />
//                       </div>

//                       <div>
//                         <h3 className="font-semibold">No products found</h3>
//                         <p className="mt-1 text-sm text-muted-foreground">
//                           Try changing your search or category filter.
//                         </p>
//                       </div>

//                       <Button variant="outline">
//                         <Link href="/admin/products">Clear filters</Link>
//                       </Button>
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               )}
//             </TableBody>
//           </Table>
//         </div>

//         <Separator />

//         {/* Pagination */}
//         <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
//           <p className="text-sm text-muted-foreground">
//             {products.total} products in your catalog
//           </p>

//           <div className="flex items-center gap-2">
//             <Button variant="outline" size="sm" disabled={page <= 1}>
//               <Link
//                 href={paginationUrl(Math.max(1, page - 1))}
//                 aria-disabled={page <= 1}
//                 tabIndex={page <= 1 ? -1 : undefined}
//               >
//                 <ChevronLeft className="mr-1 h-4 w-4" />
//                 Previous
//               </Link>
//             </Button>

//             <span className="px-2 text-sm text-muted-foreground">
//               {products.page} / {Math.max(products.pageCount, 1)}
//             </span>

//             <Button
//               variant="outline"
//               size="sm"
//               disabled={page >= products.pageCount}
//             >
//               <Link
//                 href={paginationUrl(page + 1)}
//                 aria-disabled={page >= products.pageCount}
//                 tabIndex={page >= products.pageCount ? -1 : undefined}
//               >
//                 Next
//                 <ChevronRight className="ml-1 h-4 w-4" />
//               </Link>
//             </Button>
//           </div>
//         </div>
//       </Card>
//     </div>
//   );
// }

import Link from "next/link";
import Image from "next/image";

import { listProducts } from "@/services/Product";
import { listCategories } from "@/services/Categories";
import ProductSearch from "@/components/products/product-search";

import {
  Plus,
  Package,
  ChevronLeft,
  ChevronRight,
  Pencil,
  ImageIcon,
  SlidersHorizontal,
  ArrowUpRight,
  Boxes,
  CircleDollarSign,
  AlertTriangle,
  Star,
  Search,
  ShoppingBag,
  Tags,
  ArrowDownUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Prisma } from "@/generated/prisma/client";

type ProductsPageProps = {
  searchParams: Promise<{
    search?: string;
    categoryId?: string;
    page?: string;
  }>;
};

function formatPrice(price: Prisma.Decimal | number | string | null) {
  const amount = Number(price ?? 0);

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}
function OverviewCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  color: "maroon" | "gold" | "orange" | "green";
}) {
  const styles = {
    maroon: {
      icon: "bg-[var(--chart-1)]/10 text-[var(--chart-1)]",
      glow: "from-[var(--chart-1)]/[0.09]",
    },
    gold: {
      icon: "bg-[var(--chart-2)]/15 text-[var(--chart-2)]",
      glow: "from-[var(--chart-2)]/[0.12]",
    },
    orange: {
      icon: "bg-[var(--chart-3)]/15 text-[var(--chart-3)]",
      glow: "from-[var(--chart-3)]/[0.12]",
    },
    green: {
      icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      glow: "from-emerald-500/[0.08]",
    },
  };

  return (
    <Card className="group relative overflow-hidden rounded-2xl border-border/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${styles[color].glow} via-transparent to-transparent opacity-80`}
      />

      <CardContent className="relative flex items-center justify-between gap-3 p-5">
        <div className="min-w-0 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </p>

          <p className="text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
            {value}
          </p>

          <p className="text-xs text-muted-foreground">{description}</p>
        </div>

        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${styles[color].icon}`}
        >
          <Icon className="size-6" />
        </div>
      </CardContent>
    </Card>
  );
}

function getStockBadge(stock: number) {
  if (stock <= 0) {
    return {
      label: "Out of stock",
      className:
        "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400",
      dot: "bg-red-500",
    };
  }

  if (stock <= 5) {
    return {
      label: `${stock} left`,
      className:
        "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
      dot: "bg-amber-500",
    };
  }

  return {
    label: `${stock} units`,
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
  };
}

function paginationUrl(
  targetPage: number,
  search?: string,
  categoryId?: string,
) {
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (categoryId) params.set("categoryId", categoryId);

  params.set("page", String(targetPage));

  return `/admin/products?${params.toString()}`;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;

  const search = params.search?.trim() || undefined;
  const categoryId =
    params.categoryId && params.categoryId !== "all"
      ? params.categoryId
      : undefined;

  const page = Math.max(1, Number(params.page) || 1);

  const [products, categories] = await Promise.all([
    listProducts({
      search,
      categoryId,
      page,
      pageSize: 10,
    }),
    listCategories({
      type: "PRODUCT",
      isActive: true,
      pageSize: 100,
    }),
  ]);

  const selectedCategory = categories.items.find(
    (category) => category.id === categoryId,
  );

  const items = products.items;

  const lowStock = items.filter(
    (product) => product.stock > 0 && product.stock <= 5,
  ).length;

  const outOfStock = items.filter((product) => product.stock <= 0).length;

  const featured = items.filter((product) => product.isFeatured).length;

  const active = items.filter((product) => product.isActive).length;

  const pageCount = Math.max(products.pageCount, 1);
  const currentPage = products.page;

  return (
    <div className="min-h-screen space-y-7 p-4 md:p-7 lg:p-8">
      {/* Page heading */}
      <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-[var(--chart-1)]/[0.08] via-card to-[var(--chart-2)]/[0.10] p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full bg-[var(--chart-2)]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
              <Package className="size-4 text-[var(--chart-1)]" />
              <span>Store Management</span>
              <span>/</span>
              <span className="text-foreground">Products</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Product Catalog
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Manage your products, pricing, inventory and storefront
                visibility from one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400">
                <span className="mr-1.5 size-1.5 rounded-full bg-emerald-500" />
                {active} Active
              </Badge>

              <Badge variant="outline" className="bg-background/60">
                {categories.items.length} Categories
              </Badge>
            </div>
          </div>

          <Button className="h-11 gap-2 self-start rounded-xl bg-[var(--chart-1)] px-5 text-white shadow-lg shadow-[var(--chart-1)]/15 hover:bg-[var(--chart-1)]/90 sm:self-center">
            <Link
              href="/admin/products/new"
              className="flex items-center gap-2"
            >
              <Plus className="size-4" />
              Add New Product
            </Link>
          </Button>
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          title="Total Products"
          value={products.total}
          description="Products in your catalog"
          icon={Boxes}
          color="maroon"
        />

        <OverviewCard
          title="Active Products"
          value={active}
          description="Visible on this page"
          icon={ShoppingBag}
          color="green"
        />

        <OverviewCard
          title="Low Stock"
          value={lowStock}
          description="Products with 5 or fewer units"
          icon={AlertTriangle}
          color="orange"
        />

        <OverviewCard
          title="Featured Products"
          value={featured}
          description="Featured on this page"
          icon={Star}
          color="gold"
        />
      </div>

      {/* Search and filters */}
      <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
        <CardContent className="p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[var(--chart-2)]/15 text-[var(--chart-1)]">
              <SlidersHorizontal className="size-4" />
            </div>

            <div>
              <h2 className="text-sm font-bold">Find Products</h2>
              <p className="text-xs text-muted-foreground">
                Search and filter your catalog
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="min-w-0 flex-1">
              <ProductSearch
                placeholder="Search by product name, SKU, category or slug..."
                resultsHref="/v1/products"
                searchParam="search"
                productHrefPrefix="/admin/products"
                productHrefType="id"
              />
            </div>

            <form
              method="GET"
              action="/admin/products"
              className="flex flex-col gap-2 sm:flex-row"
            >
              <input type="hidden" name="search" value={search ?? ""} />

              <Select name="categoryId" defaultValue={categoryId ?? "all"}>
                <SelectTrigger className="h-10 w-full rounded-xl sm:w-56">
                  <Tags className="mr-2 size-4 text-muted-foreground" />
                  <SelectValue placeholder="All categories">
                    {selectedCategory?.name ?? "All categories"}
                  </SelectValue>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>

                  {categories.items.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                type="submit"
                variant="outline"
                className="h-10 gap-2 rounded-xl"
              >
                <Search className="size-4" />
                Apply Filters
              </Button>
            </form>
          </div>

          {(search || categoryId) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">
                Active filters:
              </span>

              {search && (
                <Badge variant="secondary" className="gap-1">
                  Search: {search}
                </Badge>
              )}

              {selectedCategory && (
                <Badge variant="secondary" className="gap-1">
                  Category: {selectedCategory.name}
                </Badge>
              )}

              <Link
                href="/admin/products"
                className="text-xs font-semibold text-[var(--chart-1)] hover:underline"
              >
                Clear all
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Product catalog */}
      <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-border/60 bg-gradient-to-r from-[var(--chart-1)]/[0.04] via-transparent to-[var(--chart-2)]/[0.07] p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--chart-1)]/10 text-[var(--chart-1)]">
              <Package className="size-5" />
            </div>

            <div>
              <h2 className="font-bold tracking-tight">All Products</h2>
              <p className="text-xs text-muted-foreground">
                Showing {items.length} of {products.total} products
              </p>
            </div>
          </div>

          <Badge
            variant="outline"
            className="w-fit rounded-full bg-background/70 px-3 py-1"
          >
            Page {currentPage} of {pageCount}
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border/70 bg-muted/40 hover:bg-muted/40">
                <TableHead className="min-w-[270px] py-4 pl-5 text-[10px] font-bold uppercase tracking-wider sm:pl-6">
                  Product
                </TableHead>

                <TableHead className="text-[10px] font-bold uppercase tracking-wider">
                  SKU
                </TableHead>

                <TableHead className="text-[10px] font-bold uppercase tracking-wider">
                  Category
                </TableHead>

                <TableHead className="text-[10px] font-bold uppercase tracking-wider">
                  Pricing
                </TableHead>

                <TableHead className="text-[10px] font-bold uppercase tracking-wider">
                  Inventory
                </TableHead>

                <TableHead className="text-[10px] font-bold uppercase tracking-wider">
                  Status
                </TableHead>

                <TableHead className="text-[10px] font-bold uppercase tracking-wider">
                  Featured
                </TableHead>

                <TableHead className="pr-5 text-right text-[10px] font-bold uppercase tracking-wider sm:pr-6">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {items.map((product) => {
                const stockStyle = getStockBadge(product.stock);

                return (
                  <TableRow
                    key={product.id}
                    className="group border-b border-border/50 transition-colors hover:bg-[var(--chart-2)]/[0.055]"
                  >
                    {/* Product */}
                    <TableCell className="py-4 pl-5 sm:pl-6">
                      <div className="flex items-center gap-3">
                        <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-muted/50 shadow-sm">
                          {product.image ? (
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="56px"
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          ) : (
                            <ImageIcon className="size-6 text-muted-foreground" />
                          )}
                        </div>

                        <div className="min-w-0 space-y-1">
                          <p className="max-w-[190px] truncate text-sm font-bold text-foreground">
                            {product.name}
                          </p>

                          <p className="max-w-[190px] truncate text-[11px] text-muted-foreground">
                            {product.slug}
                          </p>

                          {product.isFeatured && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--chart-2)]">
                              <Star className="size-3 fill-current" />
                              Featured item
                            </span>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    {/* SKU */}
                    <TableCell>
                      <span className="rounded-md bg-muted/60 px-2 py-1 font-mono text-xs text-muted-foreground">
                        {product.sku || "—"}
                      </span>
                    </TableCell>

                    {/* Category */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="whitespace-nowrap rounded-lg border-[var(--chart-2)]/30 bg-[var(--chart-2)]/[0.07] text-xs font-medium"
                      >
                        {product.category.name}
                      </Badge>
                    </TableCell>

                    {/* Price */}
                    <TableCell>
                      <div className="space-y-1">
                        <p className="whitespace-nowrap text-sm font-bold tabular-nums">
                          {formatPrice(product.price)}
                        </p>

                        {product.compareAtPrice !== null &&
                          product.compareAtPrice !== undefined &&
                          product.compareAtPrice.greaterThan(product.price) && (
                            <p className="text-[11px] text-muted-foreground line-through">
                              {formatPrice(product.compareAtPrice)}
                            </p>
                          )}
                      </div>
                    </TableCell>

                    {/* Stock */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${stockStyle.className}`}
                      >
                        <span
                          className={`size-1.5 rounded-full ${stockStyle.dot}`}
                        />
                        {stockStyle.label}
                      </Badge>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          product.isActive
                            ? "rounded-full border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "rounded-full border-border bg-muted text-muted-foreground"
                        }
                      >
                        <span
                          className={`mr-1.5 size-1.5 rounded-full ${
                            product.isActive
                              ? "bg-emerald-500"
                              : "bg-muted-foreground"
                          }`}
                        />
                        {product.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>

                    {/* Featured */}
                    <TableCell>
                      {product.isFeatured ? (
                        <Badge className="gap-1 rounded-full border border-[var(--chart-2)]/25 bg-[var(--chart-2)]/15 text-[var(--chart-2)] hover:bg-[var(--chart-2)]/15">
                          <Star className="size-3 fill-current" />
                          Yes
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Not featured
                        </span>
                      )}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="pr-5 text-right sm:pr-6">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 gap-1.5 rounded-lg border-border/70 transition-all hover:border-[var(--chart-1)]/30 hover:bg-[var(--chart-1)]/5 hover:text-[var(--chart-1)]"
                      >
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="flex items-center gap-1"
                        >
                          <Pencil className="size-3.5" />
                          Edit
                          <ArrowUpRight className="size-3 opacity-60" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}

              {items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-72">
                    <div className="flex flex-col items-center justify-center gap-3 text-center">
                      <div className="flex size-16 items-center justify-center rounded-2xl bg-[var(--chart-2)]/10 text-[var(--chart-1)]">
                        <Package className="size-8" />
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-bold">No products found</h3>
                        <p className="max-w-sm text-sm text-muted-foreground">
                          We couldn&apos;t find products matching your search or
                          selected category.
                        </p>
                      </div>

                      <div className="flex flex-wrap justify-center gap-2 pt-2">
                        <Button variant="outline" className="rounded-xl">
                          <Link href="/admin/products">Clear filters</Link>
                        </Button>

                        <Button
                          variant="default"
                          className="rounded-xl bg-[var(--chart-1)] text-white hover:bg-[var(--chart-1)]/90"
                        >
                          <Link href="/admin/products/new">
                            <Plus className="mr-2 size-4" />
                            Add product
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-4 border-t border-border/60 bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <p className="text-sm font-semibold">{products.total} products</p>
            <p className="text-xs text-muted-foreground">
              Page {currentPage} of {pageCount}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={currentPage <= 1}
              className="rounded-lg"
            >
              <Link
                href={paginationUrl(
                  Math.max(1, currentPage - 1),
                  search,
                  categoryId,
                )}
                aria-disabled={currentPage <= 1}
                tabIndex={currentPage <= 1 ? -1 : undefined}
                className={
                  currentPage <= 1
                    ? "pointer-events-none flex items-center gap-2"
                    : " flex items-center gap-2"
                }
              >
                <ChevronLeft className="mr-1 size-4" />
                Previous
              </Link>
            </Button>

            <span className="min-w-16 rounded-lg border border-border/70 bg-background px-3 py-2 text-center text-xs font-semibold tabular-nums">
              {currentPage} / {pageCount}
            </span>

            <Button
              size="sm"
              variant="outline"
              disabled={currentPage >= pageCount}
              className="rounded-lg"
            >
              <Link
                href={paginationUrl(currentPage + 1, search, categoryId)}
                aria-disabled={currentPage >= pageCount}
                tabIndex={currentPage >= pageCount ? -1 : undefined}
                className={
                  currentPage >= pageCount
                    ? "pointer-events-none flex items-center gap-2"
                    : " flex items-center gap-2"
                }
              >
                Next
                <ChevronRight className="ml-1 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
