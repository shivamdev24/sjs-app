// import { notFound } from "next/navigation";
// import Link from "next/link";

// import { getCategoryById } from "@/services/Categories";
// import UpdateCategoryForm from "@/components/categories/update-category-form";
// import DeleteCategoryButton from "@/components/categories/delete-category-button";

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

// import {
//   ArrowLeft,
//   Folder,
//   CalendarDays,
//   Clock,
//   Tag,
//   Settings2,
//   ShieldCheck,
//   Trash2,
//   Pencil,
// } from "lucide-react";

// export default async function CategoryDetailPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;

//   let category;

//   try {
//     category = await getCategoryById(id);
//   } catch {
//     notFound();
//   }

//   if (!category) notFound();

//   return (
//     <main className="min-h-screen bg-muted/30">
//       <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-8 md:py-12">
//         {/* Header */}
//         <div className="space-y-4">
//           <Button
//             variant="ghost"
//             className="-ml-3 text-muted-foreground hover:text-foreground"
//           >
//             <Link href="/admin/category" className="flex gap-2">
//               <ArrowLeft className="mr-2 h-4 w-4" />
//               Back to Categories
//             </Link>
//           </Button>

//           <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//             <div className="space-y-3">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
//                   <Folder className="h-6 w-6 text-primary" />
//                 </div>

//                 <div>
//                   <p className="text-sm font-medium text-primary">
//                     Category Management
//                   </p>
//                   <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
//                     {category.name}
//                   </h1>
//                 </div>
//               </div>

//               <p className="text-sm text-muted-foreground">
//                 View, update, and manage your category information.
//               </p>
//             </div>

//             <Badge
//               variant={category.isActive ? "default" : "secondary"}
//               className="w-fit px-3 py-1.5"
//             >
//               <span
//                 className={`mr-2 h-2 w-2 rounded-full ${
//                   category.isActive ? "bg-green-300" : "bg-gray-400"
//                 }`}
//               />
//               {category.isActive ? "Active" : "Inactive"}
//             </Badge>
//           </div>
//         </div>

//         {/* Information Cards */}
//         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <Card className="rounded-2xl shadow-sm">
//             <CardContent className="flex items-center gap-4 p-5">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
//                 <Folder className="h-5 w-5 text-primary" />
//               </div>

//               <div className="min-w-0">
//                 <p className="text-xs text-muted-foreground">Category Name</p>
//                 <p className="truncate font-semibold">{category.name}</p>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="rounded-2xl shadow-sm">
//             <CardContent className="flex items-center gap-4 p-5">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10">
//                 <Tag className="h-5 w-5 text-blue-500" />
//               </div>

//               <div className="min-w-0">
//                 <p className="text-xs text-muted-foreground">Category Type</p>
//                 <p className="font-semibold">{category.type}</p>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="rounded-2xl shadow-sm">
//             <CardContent className="flex items-center gap-4 p-5">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10">
//                 <CalendarDays className="h-5 w-5 text-green-600" />
//               </div>

//               <div>
//                 <p className="text-xs text-muted-foreground">Created On</p>
//                 <p className="font-semibold">
//                   {new Date(category.createdAt).toLocaleDateString("en-IN")}
//                 </p>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="rounded-2xl shadow-sm">
//             <CardContent className="flex items-center gap-4 p-5">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10">
//                 <Clock className="h-5 w-5 text-orange-500" />
//               </div>

//               <div>
//                 <p className="text-xs text-muted-foreground">Last Updated</p>
//                 <p className="font-semibold">
//                   {new Date(category.updatedAt).toLocaleDateString("en-IN")}
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Main Content */}
//         <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
//           {/* Category Details + Update */}
//           <div className="space-y-6">
//             {/* Category Information */}
//             <Card className="overflow-hidden rounded-2xl shadow-sm">
//               <CardHeader className="border-b">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
//                     <Settings2 className="h-5 w-5 text-primary" />
//                   </div>

//                   <div>
//                     <CardTitle>Category Information</CardTitle>
//                     <CardDescription>
//                       Basic category details and configuration.
//                     </CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="grid gap-6 p-6 sm:grid-cols-2">
//                 <div className="space-y-1">
//                   <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//                     Category Name
//                   </p>
//                   <p className="font-semibold">{category.name}</p>
//                 </div>

//                 <div className="space-y-1">
//                   <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//                     URL Slug
//                   </p>
//                   <p className="font-medium text-muted-foreground">
//                     {category.slug}
//                   </p>
//                 </div>

//                 <div className="space-y-1">
//                   <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//                     Category Type
//                   </p>
//                   <Badge variant="outline" className="mt-1">
//                     {category.type}
//                   </Badge>
//                 </div>

//                 <div className="space-y-1">
//                   <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//                     Status
//                   </p>
//                   <Badge
//                     variant={category.isActive ? "default" : "secondary"}
//                     className="mt-1"
//                   >
//                     {category.isActive ? "Active" : "Inactive"}
//                   </Badge>
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Update Category */}
//             <Card className="overflow-hidden rounded-2xl shadow-sm">
//               <CardHeader className="border-b">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
//                     <Pencil className="h-5 w-5 text-blue-500" />
//                   </div>

//                   <div>
//                     <CardTitle>Update Category</CardTitle>
//                     <CardDescription>
//                       Modify category name, slug, type, and status.
//                     </CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="p-6 md:p-8">
//                 <UpdateCategoryForm category={category} />
//               </CardContent>
//             </Card>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6">
//             <Card className="rounded-2xl shadow-sm">
//               <CardHeader>
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
//                   <ShieldCheck className="h-5 w-5 text-green-600" />
//                 </div>

//                 <CardTitle className="text-base">Category Status</CardTitle>
//                 <CardDescription>
//                   Current availability of this category.
//                 </CardDescription>
//               </CardHeader>

//               <CardContent>
//                 <div className="flex items-center justify-between rounded-xl border p-3">
//                   <span className="text-sm font-medium">Visibility</span>

//                   <Badge variant={category.isActive ? "default" : "secondary"}>
//                     {category.isActive ? "Enabled" : "Disabled"}
//                   </Badge>
//                 </div>

//                 <p className="mt-3 text-xs leading-5 text-muted-foreground">
//                   {category.isActive
//                     ? "This category is currently active and available for use."
//                     : "This category is currently inactive."}
//                 </p>
//               </CardContent>
//             </Card>

//             {/* Danger Zone */}
//             <Card className="overflow-hidden rounded-2xl border-destructive/30 shadow-sm">
//               <CardHeader className="border-b border-destructive/20 bg-destructive/5">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10">
//                     <Trash2 className="h-5 w-5 text-destructive" />
//                   </div>

//                   <div>
//                     <CardTitle className="text-base text-destructive">
//                       Danger Zone
//                     </CardTitle>
//                     <CardDescription>Irreversible actions.</CardDescription>
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-4 p-5">
//                 <div>
//                   <p className="font-semibold">Delete Category</p>
//                   <p className="mt-1 text-xs leading-5 text-muted-foreground">
//                     Permanently remove this category. This action cannot be
//                     undone.
//                   </p>
//                 </div>

//                 <DeleteCategoryButton id={category.id} />
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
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
  Layers3,
  Package,
  BriefcaseBusiness,
  CircleCheck,
  CircleX,
  Hash,
  Sparkles,
  ExternalLink,
  FolderTree,
} from "lucide-react";

function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}

function formatDateTime(date: Date | string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}

function getTypeDetails(type: string) {
  switch (type) {
    case "PRODUCT":
      return {
        label: "Product",
        icon: Package,
        className:
          "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300",
        iconClass: "bg-blue-500/10 text-blue-600",
        description: "This category is intended for products.",
      };

    case "SERVICE":
      return {
        label: "Service",
        icon: BriefcaseBusiness,
        className:
          "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-300",
        iconClass: "bg-purple-500/10 text-purple-600",
        description: "This category is intended for services.",
      };

    case "BOTH":
      return {
        label: "Products & Services",
        icon: Layers3,
        className:
          "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
        iconClass: "bg-amber-500/10 text-amber-600",
        description: "This category supports both products and services.",
      };

    default:
      return {
        label: type,
        icon: Tag,
        className: "border-border bg-muted text-muted-foreground",
        iconClass: "bg-muted text-muted-foreground",
        description: "Category classification.",
      };
  }
}

function OverviewCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <Card className="border-border/70 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex items-start justify-between gap-3 p-5">
        <div className="min-w-0 space-y-2">
          <p className="text-xs font-medium text-muted-foreground">{title}</p>
          <p className="truncate text-lg font-bold tracking-tight">{value}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}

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

  const typeDetails = getTypeDetails(category.type);
  const TypeIcon = typeDetails.icon;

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

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-[#c89222]/40 bg-[#c89222]/10 text-[#8a6419] dark:text-[#f2b84b]"
              >
                <Folder className="mr-1.5 h-3 w-3" />
                Category Management
              </Badge>

              <Badge
                className={
                  category.isActive
                    ? "border-0 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300"
                    : "border-0 bg-rose-500/10 text-rose-700 hover:bg-rose-500/10 dark:text-rose-300"
                }
              >
                {category.isActive ? (
                  <CircleCheck className="mr-1 h-3 w-3" />
                ) : (
                  <CircleX className="mr-1 h-3 w-3" />
                )}
                {category.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>

            <div className="flex items-start gap-4">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#a80707]/10 text-[#a80707] dark:text-[#f2b84b] sm:flex">
                <Folder className="h-7 w-7" />
              </div>

              <div className="min-w-0">
                <h1 className="break-words text-2xl font-bold tracking-tight md:text-3xl">
                  {category.name}
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                  Manage category information, configuration, and visibility.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`${typeDetails.className} gap-1.5 flex items-center px-2 py-1 text-xs font-medium`}
                  >
                    <TypeIcon className="h-3 w-3" />
                    {typeDetails.label}
                  </Badge>

                  <span className="text-xs text-muted-foreground">
                    /{category.slug}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button variant="outline" className="bg-background/70">
              <Link href="/admin/category" className="flex items-center gap-2">
                <FolderTree className="mr-2 h-4 w-4" />
                All Categories
              </Link>
            </Button>

            <Button className="bg-[#a80707] text-white shadow-md shadow-[#a80707]/15 hover:bg-[#850606]">
              <Link href="#update-category" className="flex items-center gap-2">
                <Pencil className="mr-2 h-4 w-4" />
                Edit Category
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#c89222]" />
          <h2 className="text-sm font-semibold">Category Overview</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <OverviewCard
            title="Category Name"
            value={category.name}
            description="Current category name"
            icon={Folder}
            iconClass="bg-[#a80707]/10 text-[#a80707] dark:text-[#f2b84b]"
          />

          <OverviewCard
            title="Category Type"
            value={typeDetails.label}
            description="Assigned classification"
            icon={TypeIcon}
            iconClass={typeDetails.iconClass}
          />

          <OverviewCard
            title="Created On"
            value={formatDate(category.createdAt)}
            description="Category creation date"
            icon={CalendarDays}
            iconClass="bg-emerald-500/10 text-emerald-600"
          />

          <OverviewCard
            title="Last Updated"
            value={formatDate(category.updatedAt)}
            description="Most recent modification"
            icon={Clock}
            iconClass="bg-orange-500/10 text-orange-600"
          />
        </div>
      </section>

      {/* Main content */}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
        {/* Main column */}
        <div className="min-w-0 space-y-6">
          {/* Category details */}
          <Card className="overflow-hidden border-border/70 shadow-sm">
            <CardHeader className="border-b bg-muted/20 px-5 py-5 md:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:text-[#f2b84b]">
                  <Settings2 className="h-5 w-5" />
                </div>

                <div>
                  <CardTitle className="text-lg">
                    Category Information
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Basic details and configuration of this category.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5 md:p-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <Folder className="h-3.5 w-3.5" />
                    Category Name
                  </p>
                  <p className="break-words text-sm font-semibold">
                    {category.name}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <Hash className="h-3.5 w-3.5" />
                    Category ID
                  </p>
                  <code className="block break-all rounded-lg bg-muted px-3 py-2 text-xs">
                    {category.id}
                  </code>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <ExternalLink className="h-3.5 w-3.5" />
                    URL Slug
                  </p>
                  <code className="block break-all rounded-lg bg-muted px-3 py-2 text-xs">
                    {category.slug}
                  </code>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <Layers3 className="h-3.5 w-3.5" />
                    Category Type
                  </p>
                  <Badge
                    variant="outline"
                    className={`w-fit gap-1.5 ${typeDetails.className}`}
                  >
                    <TypeIcon className="h-3 w-3" />
                    {typeDetails.label}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Current Status
                  </p>
                  <Badge
                    className={
                      category.isActive
                        ? "border-0 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300"
                        : "border-0 bg-rose-500/10 text-rose-700 hover:bg-rose-500/10 dark:text-rose-300"
                    }
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Created At
                  </p>
                  <p className="text-sm font-medium">
                    {formatDateTime(category.createdAt)}
                  </p>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    Last Updated
                  </p>
                  <p className="text-sm font-medium">
                    {formatDateTime(category.updatedAt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Update category */}
          <Card
            id="update-category"
            className="scroll-mt-6 overflow-hidden border-border/70 shadow-sm"
          >
            <CardHeader className="border-b bg-muted/20 px-5 py-5 md:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                  <Pencil className="h-5 w-5" />
                </div>

                <div>
                  <CardTitle className="text-lg">Update Category</CardTitle>
                  <CardDescription className="mt-1">
                    Modify the category name, slug, type, and visibility.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5 md:p-7">
              <UpdateCategoryForm category={category} />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          {/* Status card */}
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <CardTitle className="text-base">Category Status</CardTitle>
              <CardDescription>
                Current availability of this category.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-xl border p-3">
                <span className="text-sm font-medium">Visibility</span>

                <Badge
                  className={
                    category.isActive
                      ? "border-0 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300"
                      : "border-0 bg-rose-500/10 text-rose-700 hover:bg-rose-500/10 dark:text-rose-300"
                  }
                >
                  {category.isActive ? "Enabled" : "Disabled"}
                </Badge>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border p-3">
                <span className="text-sm font-medium">Category Type</span>
                <Badge variant="outline" className={typeDetails.className}>
                  {typeDetails.label}
                </Badge>
              </div>

              <Separator />

              <div className="flex items-start gap-2">
                {category.isActive ? (
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <CircleX className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                )}

                <p className="text-xs leading-5 text-muted-foreground">
                  {category.isActive
                    ? "This category is active and available for use in your catalog."
                    : "This category is inactive and may not be available for new catalog assignments."}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Category metadata */}
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Category Metadata</CardTitle>
              <CardDescription>Important category timestamps.</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-[#c89222]/10 p-2 text-[#9a6e17] dark:text-[#f2b84b]">
                  <CalendarDays className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Created</p>
                  <p className="mt-1 text-sm font-medium">
                    {formatDate(category.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-orange-500/10 p-2 text-orange-600">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Last Modified</p>
                  <p className="mt-1 text-sm font-medium">
                    {formatDate(category.updatedAt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Danger zone */}
          <Card className="overflow-hidden border-rose-200 shadow-sm dark:border-rose-900/50">
            <CardHeader className="border-b border-rose-200 bg-rose-50/70 dark:border-rose-900/50 dark:bg-rose-950/20">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600">
                  <Trash2 className="h-5 w-5" />
                </div>

                <div>
                  <CardTitle className="text-base text-rose-700 dark:text-rose-400">
                    Danger Zone
                  </CardTitle>
                  <CardDescription>Destructive actions.</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 p-5">
              <div>
                <p className="text-sm font-semibold">Delete Category</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Permanently remove this category. This action may affect
                  associated catalog records depending on your database rules.
                </p>
              </div>

              <DeleteCategoryButton id={category.id} />
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
