// import { notFound } from "next/navigation";
// import Link from "next/link";

// import { getCategoryById, deleteCategory } from "@/services/Categories";
// import UpdateCategoryForm from "@/components/categories/update-category-form";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import DeleteCategoryButton from "@/components/categories/delete-category-button";

// export default async function CategoryDetailPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;

//   let category;

//   try {
//     category = await getCategoryById(id);
//     console.log("d-page", category);
//   } catch {
//     notFound();
//   }

//   if (!category) notFound();

//   return (
//     <main className="mx-auto max-w-4xl space-y-6 p-6">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <Button variant="ghost" className="mb-2 -ml-3">
//             <Link href="/admin/category">← Back to Categories</Link>
//           </Button>

//           <h1 className="text-2xl font-bold tracking-tight">
//             Category Details
//           </h1>

//           <p className="text-sm text-muted-foreground">
//             View and manage category information.
//           </p>
//         </div>

//         <Badge variant={category.isActive ? "default" : "secondary"}>
//           {category.isActive ? "Active" : "Inactive"}
//         </Badge>
//       </div>

//       {/* Category Information */}
//       <Card>
//         <CardHeader>
//           <CardTitle>{category.name}</CardTitle>
//           <CardDescription>
//             Category information and configuration.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-6">
//           <div className="grid gap-6 sm:grid-cols-2">
//             <div>
//               <p className="text-sm text-muted-foreground">Category Name</p>
//               <p className="mt-1 font-medium">{category.name}</p>
//             </div>

//             <div>
//               <p className="text-sm text-muted-foreground">Slug</p>
//               <p className="mt-1 font-medium">{category.slug}</p>
//             </div>

//             <div>
//               <p className="text-sm text-muted-foreground">Category Type</p>
//               <div className="mt-1">
//                 <Badge variant="outline">{category.type}</Badge>
//               </div>
//             </div>

//             <div>
//               <p className="text-sm text-muted-foreground">Status</p>
//               <div className="mt-1">
//                 <Badge variant={category.isActive ? "default" : "secondary"}>
//                   {category.isActive ? "Active" : "Inactive"}
//                 </Badge>
//               </div>
//             </div>

//             <div>
//               <p className="text-sm text-muted-foreground">Created At</p>
//               <p className="mt-1 text-sm">
//                 {new Date(category.createdAt).toLocaleString("en-IN")}
//               </p>
//             </div>

//             <div>
//               <p className="text-sm text-muted-foreground">Updated At</p>
//               <p className="mt-1 text-sm">
//                 {new Date(category.updatedAt).toLocaleString("en-IN")}
//               </p>
//             </div>
//           </div>

//           <Separator />

//           {/* Update Form */}
//           <div>
//             <h2 className="mb-4 text-lg font-semibold">Update Category</h2>

//             <UpdateCategoryForm category={category} />
//           </div>

//           <Separator />

//           {/* Delete */}
//           <div className="flex flex-wrap items-center justify-between gap-4">
//             <div>
//               <h3 className="font-semibold text-destructive">
//                 Delete Category
//               </h3>
//               <p className="text-sm text-muted-foreground">
//                 Permanently delete this category.
//               </p>
//             </div>

//             <DeleteCategoryButton id={category.id} />
//           </div>
//         </CardContent>
//       </Card>
//     </main>
//   );
// }

import { notFound } from "next/navigation";
import Link from "next/link";

import { getCategoryById } from "@/services/Categories";
import UpdateCategoryForm from "@/components/categories/update-category-form";
import DeleteCategoryButton from "@/components/categories/delete-category-button";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import {
  ArrowLeft,
  Folder,
  CalendarDays,
  Clock,
  Tag,
  Settings2,
  ShieldCheck,
  Trash2,
  Pencil,
} from "lucide-react";

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let category;

  try {
    category = await getCategoryById(id);
  } catch {
    notFound();
  }

  if (!category) notFound();

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-8 md:py-12">
        {/* Header */}
        <div className="space-y-4">
          <Button
            variant="ghost"
            className="-ml-3 text-muted-foreground hover:text-foreground"
          >
            <Link href="/admin/category" className="flex gap-2">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Categories
            </Link>
          </Button>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Folder className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <p className="text-sm font-medium text-primary">
                    Category Management
                  </p>
                  <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                    {category.name}
                  </h1>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                View, update, and manage your category information.
              </p>
            </div>

            <Badge
              variant={category.isActive ? "default" : "secondary"}
              className="w-fit px-3 py-1.5"
            >
              <span
                className={`mr-2 h-2 w-2 rounded-full ${
                  category.isActive ? "bg-green-300" : "bg-gray-400"
                }`}
              />
              {category.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Folder className="h-5 w-5 text-primary" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Category Name</p>
                <p className="truncate font-semibold">{category.name}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10">
                <Tag className="h-5 w-5 text-blue-500" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Category Type</p>
                <p className="font-semibold">{category.type}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10">
                <CalendarDays className="h-5 w-5 text-green-600" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Created On</p>
                <p className="font-semibold">
                  {new Date(category.createdAt).toLocaleDateString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10">
                <Clock className="h-5 w-5 text-orange-500" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Last Updated</p>
                <p className="font-semibold">
                  {new Date(category.updatedAt).toLocaleDateString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
          {/* Category Details + Update */}
          <div className="space-y-6">
            {/* Category Information */}
            <Card className="overflow-hidden rounded-2xl shadow-sm">
              <CardHeader className="border-b">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Settings2 className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <CardTitle>Category Information</CardTitle>
                    <CardDescription>
                      Basic category details and configuration.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="grid gap-6 p-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Category Name
                  </p>
                  <p className="font-semibold">{category.name}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    URL Slug
                  </p>
                  <p className="font-medium text-muted-foreground">
                    {category.slug}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Category Type
                  </p>
                  <Badge variant="outline" className="mt-1">
                    {category.type}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Status
                  </p>
                  <Badge
                    variant={category.isActive ? "default" : "secondary"}
                    className="mt-1"
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Update Category */}
            <Card className="overflow-hidden rounded-2xl shadow-sm">
              <CardHeader className="border-b">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                    <Pencil className="h-5 w-5 text-blue-500" />
                  </div>

                  <div>
                    <CardTitle>Update Category</CardTitle>
                    <CardDescription>
                      Modify category name, slug, type, and status.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 md:p-8">
                <UpdateCategoryForm category={category} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
                  <ShieldCheck className="h-5 w-5 text-green-600" />
                </div>

                <CardTitle className="text-base">Category Status</CardTitle>
                <CardDescription>
                  Current availability of this category.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between rounded-xl border p-3">
                  <span className="text-sm font-medium">Visibility</span>

                  <Badge variant={category.isActive ? "default" : "secondary"}>
                    {category.isActive ? "Enabled" : "Disabled"}
                  </Badge>
                </div>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {category.isActive
                    ? "This category is currently active and available for use."
                    : "This category is currently inactive."}
                </p>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="overflow-hidden rounded-2xl border-destructive/30 shadow-sm">
              <CardHeader className="border-b border-destructive/20 bg-destructive/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10">
                    <Trash2 className="h-5 w-5 text-destructive" />
                  </div>

                  <div>
                    <CardTitle className="text-base text-destructive">
                      Danger Zone
                    </CardTitle>
                    <CardDescription>Irreversible actions.</CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div>
                  <p className="font-semibold">Delete Category</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Permanently remove this category. This action cannot be
                    undone.
                  </p>
                </div>

                <DeleteCategoryButton id={category.id} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
