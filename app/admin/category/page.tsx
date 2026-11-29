import Link from "next/link";
import { listCategories } from "@/services/Categories";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Folder,
  Package,
  BriefcaseBusiness,
  Plus,
  ArrowUpRight,
  Layers3,
} from "lucide-react";

export const instant = false;

export default async function CategoriesDashboard() {
  const { items } = await listCategories({
    page: 1,
    pageSize: 100,
  });

  const total = items.length;
  const active = items.filter((item) => item.isActive).length;
  const products = items.filter(
    (item) => item.type === "PRODUCT" || item.type === "BOTH",
  ).length;
  const services = items.filter(
    (item) => item.type === "SERVICE" || item.type === "BOTH",
  ).length;

  return (
    <main className="space-y-8 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and organize your product and service categories.
          </p>
        </div>

        <Button>
          <Link href="/admin/category/create" className="flex gap-2">
            <Plus className="mr-2 h-4 w-4" />
            Create Category
          </Link>
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Categories
            </CardTitle>
            <Folder className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{total}</div>
            <p className="text-xs text-muted-foreground">
              All registered categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Active Categories
            </CardTitle>
            <Layers3 className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{active}</div>
            <p className="text-xs text-muted-foreground">Currently available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Product Categories
            </CardTitle>
            <Package className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{products}</div>
            <p className="text-xs text-muted-foreground">
              Product and combined categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Service Categories
            </CardTitle>
            <BriefcaseBusiness className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{services}</div>
            <p className="text-xs text-muted-foreground">
              Service and combined categories
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>All Categories</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              View and manage your categories.
            </p>
          </div>
          <Badge variant="secondary">{total} categories</Badge>
        </CardHeader>

        <CardContent>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Folder className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="text-lg font-semibold">No categories found</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Create your first category to get started.
              </p>
              <Button className="mt-4">
                <Link href="/admin/category/create">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Category
                </Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {items.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell>
                        <div className="font-medium">{category.name}</div>
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {category.slug}
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">{category.type}</Badge>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={category.isActive ? "default" : "secondary"}
                        >
                          {category.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {new Date(category.createdAt).toLocaleDateString(
                          "en-IN",
                        )}
                      </TableCell>

                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Link
                            href={`/admin/category/${category.id}`}
                            className="flex gap-1 items-center"
                          >
                            View
                            <ArrowUpRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
