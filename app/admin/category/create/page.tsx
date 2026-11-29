import Link from "next/link";

import CreateCategoryForm from "@/components/categories/create-category-form";
import { listCategories } from "@/services/Categories";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FolderPlus, Lightbulb, ShieldCheck, ArrowLeft } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default async function CreateCategoryPage() {
  const { items } = await listCategories({
    isActive: true,
    pageSize: 100,
  });

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-8 md:py-12">
        {/* Header */}
        <div className="space-y-4">
          <Button
            variant="ghost"
            className="-ml-3 flex text-muted-foreground hover:text-foreground"
          >
            <Link href="/admin/category" className="flex">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Categories
            </Link>
          </Button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <FolderPlus className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-primary">
                  Category Management
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                Create Category
              </h1>

              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                Create and organize categories for your products and services.
                Keep your catalog structured and easy to navigate.
              </p>
            </div>

            <Badge variant="outline" className="w-fit px-3 py-1.5">
              <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
              New Category
            </Badge>
          </div>
        </div>

        {/* Form Section */}
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          {/* Main Form */}
          <Card className="overflow-hidden rounded-2xl border shadow-sm">
            <CardHeader className="border-b bg-card px-6 py-5">
              <CardTitle className="text-xl">Category Information</CardTitle>
              <CardDescription>
                Fill in the details below to add a new category.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 md:p-8">
              <CreateCategoryForm
                parentCategories={items.map(({ id, name }) => ({
                  id,
                  name,
                }))}
              />
            </CardContent>
          </Card>

          {/* Sidebar Information */}
          <div className="space-y-4">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Lightbulb className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Helpful Tips</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Category Name</p>
                  <p>Choose a clear name that describes the category.</p>
                </div>

                <Separator />

                <div className="space-y-1">
                  <p className="font-medium text-foreground">Slug</p>
                  <p>Use a simple, URL-friendly identifier.</p>
                </div>

                <Separator />

                <div className="space-y-1">
                  <p className="font-medium text-foreground">Category Type</p>
                  <p>
                    Select whether the category is for products, services, or
                    both.
                  </p>
                </div>

                <Separator />

                <div className="space-y-1">
                  <p className="font-medium text-foreground">Status</p>
                  <p>Activate the category when it is ready to be used.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-dashed shadow-none">
              <CardContent className="flex gap-3 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-xs leading-5 text-muted-foreground">
                  Your category information will be saved to your
                  platform&apos;s category database.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
