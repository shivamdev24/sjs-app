import Link from "next/link";
import Image from "next/image";

import { listProducts } from "@/services/Product";
import { listCategories } from "@/services/Categories";
import ProductSearch from "@/components/products/product-search";

import {
  Plus,
  Search,
  Package,
  ChevronLeft,
  ChevronRight,
  Pencil,
  ImageIcon,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Separator } from "@/components/ui/separator";

type ProductsPageProps = {
  searchParams: Promise<{
    search?: string;
    categoryId?: string;
    page?: string;
  }>;
};
export const instant = false;

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;

  const search = params.search?.trim() || undefined;
  const categoryId = params.categoryId || undefined;
  const page = Math.max(1, Number(params.page) || 1);

  // Fetch data first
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

  const pro = products;
  console.log("product", pro);
  // Calculate selected category after fetching
  const selectedCategory = categories.items.find(
    (category) => category.id === categoryId,
  );

  const queryParams = new URLSearchParams();

  if (search) queryParams.set("search", search);
  if (categoryId) queryParams.set("categoryId", categoryId);

  function paginationUrl(targetPage: number) {
    const query = new URLSearchParams(queryParams);
    query.set("page", String(targetPage));
    return `/admin/products?${query.toString()}`;
  }

  return (
    <div className="space-y-8 p-4 md:p-8">
      {/* Page header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Package className="h-4 w-4" />
            <span>Store management</span>
            <span>/</span>
            <span>Products</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight">Products</h1>

          <p className="text-sm text-muted-foreground">
            Manage your catalog, inventory, pricing and product visibility.
          </p>
        </div>

        <Button className="gap-2">
          <Link href="/admin/products/new">
            <Plus className="h-4 w-4" />
            Add product
          </Link>
        </Button>
      </div>

      {/* Overview cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Total products</p>
              <p className="mt-2 text-2xl font-bold tabular-nums">
                {products.total}
              </p>
            </div>

            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <Package className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Current page</p>
              <p className="mt-2 text-2xl font-bold tabular-nums">
                {products.page} / {Math.max(products.pageCount, 1)}
              </p>
            </div>

            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <SlidersHorizontal className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator />
      {/* Search and filters */}

      <div className="flex flex-col gap-3 md:flex-row">
        <div className="flex-1">
          <ProductSearch
            placeholder="Search by name, SKU, category, slug or description..."
            resultsHref="/v1/products"
            searchParam="search"
            productHrefPrefix="/admin/products"
            productHrefType="id"
          />
        </div>

        <form method="GET" className="flex gap-2">
          <input type="hidden" name="search" value={search ?? ""} />

          <div className="w-full md:w-64">
            <Select name="categoryId" defaultValue={categoryId ?? "all"}>
              <SelectTrigger className="w-full">
                <SelectValue>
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
          </div>

          <Button type="submit" variant="outline">
            Filter
          </Button>
        </form>
      </div>
      <Separator />

      {/* Product table */}
      <Card className="overflow-hidden">
        <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">Product catalog</h2>
            <p className="text-sm text-muted-foreground">
              Showing {products.items.length} of {products.total} products
            </p>
          </div>

          <Badge variant="secondary">
            Page {products.page} of {products.pageCount}
          </Badge>
        </div>

        <Separator />

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead className="min-w-[260px]">Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {products.items.map((product) => (
                <TableRow key={product.id} className="group">
                  {/* Product */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="font-medium leading-none">
                          {product.name}
                        </p>
                        <p className="mt-1 max-w-[180px] truncate text-xs text-muted-foreground">
                          {product.slug}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  {/* SKU */}
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {product.sku || "—"}
                    </span>
                  </TableCell>

                  {/* Category */}
                  <TableCell>
                    <Badge variant="outline">{product.category.name}</Badge>
                  </TableCell>

                  {/* Price */}
                  <TableCell>
                    <div className="font-medium tabular-nums">
                      ₹{Number(product.price).toFixed(2)}
                    </div>

                    {product.compareAtPrice && (
                      <div className="text-xs text-muted-foreground line-through">
                        ₹{Number(product.compareAtPrice).toFixed(2)}
                      </div>
                    )}
                  </TableCell>

                  {/* Stock */}
                  <TableCell>
                    <Badge
                      variant={
                        product.stock === 0
                          ? "destructive"
                          : product.stock <= 5
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {product.stock === 0
                        ? "Out of stock"
                        : product.stock <= 5
                          ? `${product.stock} left`
                          : `${product.stock} units`}
                    </Badge>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <Badge variant={product.isActive ? "default" : "secondary"}>
                      {product.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>

                  {/* Featured */}
                  <TableCell>
                    {product.isFeatured ? (
                      <Badge variant="outline">Featured</Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Link href={`/admin/products/${product.id}/edit`}>
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                        <ArrowUpRight className="h-3 w-3 opacity-50" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

              {products.items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-64">
                    <div className="flex flex-col items-center justify-center gap-3 text-center">
                      <div className="rounded-full bg-muted p-4">
                        <Package className="h-8 w-8 text-muted-foreground" />
                      </div>

                      <div>
                        <h3 className="font-semibold">No products found</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Try changing your search or category filter.
                        </p>
                      </div>

                      <Button variant="outline">
                        <Link href="/admin/products">Clear filters</Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <Separator />

        {/* Pagination */}
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {products.total} products in your catalog
          </p>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={page <= 1}>
              <Link
                href={paginationUrl(Math.max(1, page - 1))}
                aria-disabled={page <= 1}
                tabIndex={page <= 1 ? -1 : undefined}
              >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Previous
              </Link>
            </Button>

            <span className="px-2 text-sm text-muted-foreground">
              {products.page} / {Math.max(products.pageCount, 1)}
            </span>

            <Button
              variant="outline"
              size="sm"
              disabled={page >= products.pageCount}
            >
              <Link
                href={paginationUrl(page + 1)}
                aria-disabled={page >= products.pageCount}
                tabIndex={page >= products.pageCount ? -1 : undefined}
              >
                Next
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
