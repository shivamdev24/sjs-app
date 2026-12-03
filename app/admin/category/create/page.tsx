// import Link from "next/link";

// import CreateCategoryForm from "@/components/categories/create-category-form";
// import { listCategories } from "@/services/Categories";

// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { FolderPlus, Lightbulb, ShieldCheck, ArrowLeft } from "lucide-react";

// import { Separator } from "@/components/ui/separator";
// import { Badge } from "@/components/ui/badge";

// export default async function CreateCategoryPage() {
//   const { items } = await listCategories({
//     isActive: true,
//     pageSize: 100,
//   });

//   return (
//     <main className="min-h-screen bg-muted/30">
//       <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-8 md:py-12">
//         {/* Header */}
//         <div className="space-y-4">
//           <Button
//             variant="ghost"
//             className="-ml-3 flex text-muted-foreground hover:text-foreground"
//           >
//             <Link href="/admin/category" className="flex">
//               <ArrowLeft className="mr-2 h-4 w-4" />
//               Back to Categories
//             </Link>
//           </Button>

//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <div className="space-y-2">
//               <div className="flex items-center gap-2">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
//                   <FolderPlus className="h-5 w-5 text-primary" />
//                 </div>
//                 <span className="text-sm font-medium text-primary">
//                   Category Management
//                 </span>
//               </div>

//               <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
//                 Create Category
//               </h1>

//               <p className="max-w-xl text-sm leading-6 text-muted-foreground">
//                 Create and organize categories for your products and services.
//                 Keep your catalog structured and easy to navigate.
//               </p>
//             </div>

//             <Badge variant="outline" className="w-fit px-3 py-1.5">
//               <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
//               New Category
//             </Badge>
//           </div>
//         </div>

//         {/* Form Section */}
//         <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
//           {/* Main Form */}
//           <Card className="overflow-hidden rounded-2xl border shadow-sm">
//             <CardHeader className="border-b bg-card px-6 py-5">
//               <CardTitle className="text-xl">Category Information</CardTitle>
//               <CardDescription>
//                 Fill in the details below to add a new category.
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="p-6 md:p-8">
//               <CreateCategoryForm
//                 parentCategories={items.map(({ id, name }) => ({
//                   id,
//                   name,
//                 }))}
//               />
//             </CardContent>
//           </Card>

//           {/* Sidebar Information */}
//           <div className="space-y-4">
//             <Card className="rounded-2xl shadow-sm">
//               <CardHeader>
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
//                   <Lightbulb className="h-5 w-5 text-primary" />
//                 </div>
//                 <CardTitle className="text-base">Helpful Tips</CardTitle>
//               </CardHeader>

//               <CardContent className="space-y-4 text-sm text-muted-foreground">
//                 <div className="space-y-1">
//                   <p className="font-medium text-foreground">Category Name</p>
//                   <p>Choose a clear name that describes the category.</p>
//                 </div>

//                 <Separator />

//                 <div className="space-y-1">
//                   <p className="font-medium text-foreground">Slug</p>
//                   <p>Use a simple, URL-friendly identifier.</p>
//                 </div>

//                 <Separator />

//                 <div className="space-y-1">
//                   <p className="font-medium text-foreground">Category Type</p>
//                   <p>
//                     Select whether the category is for products, services, or
//                     both.
//                   </p>
//                 </div>

//                 <Separator />

//                 <div className="space-y-1">
//                   <p className="font-medium text-foreground">Status</p>
//                   <p>Activate the category when it is ready to be used.</p>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="rounded-2xl border-dashed shadow-none">
//               <CardContent className="flex gap-3 p-4">
//                 <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
//                 <p className="text-xs leading-5 text-muted-foreground">
//                   Your category information will be saved to your
//                   platform&apos;s category database.
//                 </p>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";

import CreateCategoryForm from "@/components/categories/create-category-form";
import { listCategories } from "@/services/Categories";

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
  FolderPlus,
  Lightbulb,
  ShieldCheck,
  ArrowLeft,
  Layers3,
  Tag,
  FolderTree,
  CheckCircle2,
  Sparkles,
  Package,
  BriefcaseBusiness,
} from "lucide-react";

export default async function CreateCategoryPage() {
  const { items } = await listCategories({
    isActive: true,
    pageSize: 100,
  });

  const parentCategories = items.map(({ id, name }) => ({
    id,
    name,
  }));

  return (
    <main className="min-h-screen space-y-7 p-4 md:p-6 lg:p-8">
      {/* Back navigation */}
      <Button
        variant="ghost"
        className="-ml-3 w-fit text-muted-foreground hover:text-[#a80707] dark:hover:text-[#f2b84b]"
      >
        <Link href="/admin/category" className="flex items-center gap-2">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Categories
        </Link>
      </Button>

      {/* Hero header */}
      <section className="relative overflow-hidden rounded-2xl border border-[#a80707]/15 bg-gradient-to-br from-[#fffaf0] via-card to-[#f8ead5] p-6 shadow-sm dark:from-[#351312] dark:via-card dark:to-[#26100f] md:p-8">
        <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[#c89222]/10 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-[#a80707]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:text-[#f2b84b]">
                <FolderPlus className="h-5 w-5" />
              </div>

              <Badge
                variant="outline"
                className="border-[#c89222]/40 bg-[#c89222]/10 text-[#8a6419] dark:text-[#f2b84b]"
              >
                Catalog Management
              </Badge>

              <Badge className="border-0 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300">
                <Sparkles className="mr-1 h-3 w-3" />
                New Category
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Create Category
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">
                Build a well-organized catalog by creating categories for your
                products and services. Define the category type, hierarchy, and
                visibility.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5 text-blue-600" />
                Product categories
              </span>
              <span className="flex items-center gap-1.5">
                <BriefcaseBusiness className="h-3.5 w-3.5 text-purple-600" />
                Service categories
              </span>
              <span className="flex items-center gap-1.5">
                <Layers3 className="h-3.5 w-3.5 text-[#c89222]" />
                Flexible hierarchy
              </span>
            </div>
          </div>

          <div className="hidden shrink-0 items-center justify-center rounded-2xl border border-[#c89222]/20 bg-white/50 p-6 dark:bg-white/5 md:flex">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#a80707]/10">
              <FolderTree className="h-10 w-10 text-[#a80707] dark:text-[#f2b84b]" />
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
        {/* Form */}
        <Card className="overflow-hidden border-border/70 shadow-sm">
          <CardHeader className="border-b bg-muted/20 px-5 py-5 md:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:text-[#f2b84b]">
                <Tag className="h-5 w-5" />
              </div>

              <div>
                <CardTitle className="text-lg">Category Information</CardTitle>
                <CardDescription className="mt-1">
                  Enter the details required to create your category.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 md:p-7">
            <CreateCategoryForm parentCategories={parentCategories} />
          </CardContent>
        </Card>

        {/* Sidebar */}
        <aside className="space-y-4">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c89222]/15 text-[#9a6e17] dark:text-[#f2b84b]">
                <Lightbulb className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">Helpful Tips</CardTitle>
              <CardDescription>
                A few things to keep in mind while creating a category.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 text-sm">
              <div className="flex gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
                  <Tag className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <p className="font-medium">Category Name</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Choose a clear and descriptive name that customers can
                    easily understand.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
                  <Layers3 className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <p className="font-medium">Category Type</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Select Product, Service, or Both depending on what the
                    category will contain.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <p className="font-medium">Category Status</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Keep a category active when it is ready to be used in your
                    catalog.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-dashed border-[#c89222]/40 bg-white shadow-none">
            <CardContent className="flex gap-3 p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#a80707] dark:text-[#f2b84b]" />
              <div className="space-y-1">
                <p className="text-sm font-semibold">Secure category storage</p>
                <p className="text-xs leading-5 text-muted-foreground">
                  Your category information is submitted to your platform&apos;s
                  category API and stored in your database.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div>
                <p className="text-sm font-medium">Available parent options</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Active categories
                </p>
              </div>
              <div className="rounded-xl bg-[#a80707]/10 px-3 py-2 text-lg font-bold text-[#a80707] dark:text-[#f2b84b]">
                {parentCategories.length}
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
