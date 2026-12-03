// import Link from "next/link";
// import { listCategories } from "@/services/Categories";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// import {
//   Folder,
//   Package,
//   BriefcaseBusiness,
//   Plus,
//   ArrowUpRight,
//   Layers3,
// } from "lucide-react";

// export default async function CategoriesDashboard() {
//   const { items } = await listCategories({
//     page: 1,
//     pageSize: 100,
//   });

//   const total = items.length;
//   const active = items.filter((item) => item.isActive).length;
//   const products = items.filter(
//     (item) => item.type === "PRODUCT" || item.type === "BOTH",
//   ).length;
//   const services = items.filter(
//     (item) => item.type === "SERVICE" || item.type === "BOTH",
//   ).length;

//   return (
//     <main className="space-y-8 p-6 md:p-8">
//       {/* Header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
//           <p className="mt-1 text-sm text-muted-foreground">
//             Manage and organize your product and service categories.
//           </p>
//         </div>

//         <Button>
//           <Link href="/admin/category/create" className="flex gap-2">
//             <Plus className="mr-2 h-4 w-4" />
//             Create Category
//           </Link>
//         </Button>
//       </div>

//       {/* Statistics */}
//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between pb-2">
//             <CardTitle className="text-sm font-medium">
//               Total Categories
//             </CardTitle>
//             <Folder className="h-5 w-5 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-3xl font-bold">{total}</div>
//             <p className="text-xs text-muted-foreground">
//               All registered categories
//             </p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between pb-2">
//             <CardTitle className="text-sm font-medium">
//               Active Categories
//             </CardTitle>
//             <Layers3 className="h-5 w-5 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-3xl font-bold">{active}</div>
//             <p className="text-xs text-muted-foreground">Currently available</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between pb-2">
//             <CardTitle className="text-sm font-medium">
//               Product Categories
//             </CardTitle>
//             <Package className="h-5 w-5 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-3xl font-bold">{products}</div>
//             <p className="text-xs text-muted-foreground">
//               Product and combined categories
//             </p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between pb-2">
//             <CardTitle className="text-sm font-medium">
//               Service Categories
//             </CardTitle>
//             <BriefcaseBusiness className="h-5 w-5 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-3xl font-bold">{services}</div>
//             <p className="text-xs text-muted-foreground">
//               Service and combined categories
//             </p>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Category Table */}
//       <Card>
//         <CardHeader className="flex flex-row items-center justify-between">
//           <div>
//             <CardTitle>All Categories</CardTitle>
//             <p className="mt-1 text-sm text-muted-foreground">
//               View and manage your categories.
//             </p>
//           </div>
//           <Badge variant="secondary">{total} categories</Badge>
//         </CardHeader>

//         <CardContent>
//           {items.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-16 text-center">
//               <Folder className="mb-4 h-12 w-12 text-muted-foreground" />
//               <h3 className="text-lg font-semibold">No categories found</h3>
//               <p className="mt-1 text-sm text-muted-foreground">
//                 Create your first category to get started.
//               </p>
//               <Button className="mt-4">
//                 <Link href="/admin/category/create">
//                   <Plus className="mr-2 h-4 w-4" />
//                   Create Category
//                 </Link>
//               </Button>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Category</TableHead>
//                     <TableHead>Slug</TableHead>
//                     <TableHead>Type</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Created</TableHead>
//                     <TableHead className="text-right">Action</TableHead>
//                   </TableRow>
//                 </TableHeader>

//                 <TableBody>
//                   {items.map((category) => (
//                     <TableRow key={category.id}>
//                       <TableCell>
//                         <div className="font-medium">{category.name}</div>
//                       </TableCell>

//                       <TableCell className="text-muted-foreground">
//                         {category.slug}
//                       </TableCell>

//                       <TableCell>
//                         <Badge variant="outline">{category.type}</Badge>
//                       </TableCell>

//                       <TableCell>
//                         <Badge
//                           variant={category.isActive ? "default" : "secondary"}
//                         >
//                           {category.isActive ? "Active" : "Inactive"}
//                         </Badge>
//                       </TableCell>

//                       <TableCell className="text-muted-foreground">
//                         {new Date(category.createdAt).toLocaleDateString(
//                           "en-IN",
//                         )}
//                       </TableCell>

//                       <TableCell className="text-right">
//                         <Button variant="ghost" size="sm">
//                           <Link
//                             href={`/admin/category/${category.id}`}
//                             className="flex gap-1 items-center"
//                           >
//                             View
//                             <ArrowUpRight className="ml-2 h-4 w-4" />
//                           </Link>
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </main>
//   );
// }

import Link from "next/link";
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
  CircleCheck,
  CircleX,
  FolderOpen,
  Tag,
  CalendarDays,
  Sparkles,
} from "lucide-react";

function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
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
      };
    case "SERVICE":
      return {
        label: "Service",
        icon: BriefcaseBusiness,
        className:
          "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-300",
      };
    case "BOTH":
      return {
        label: "Product & Service",
        icon: Layers3,
        className:
          "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
      };
    default:
      return {
        label: type,
        icon: Tag,
        className: "border-border bg-muted text-muted-foreground",
      };
  }
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
  iconBackground,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  iconClass: string;
  iconBackground: string;
}) {
  return (
    <Card className="relative overflow-hidden border-border/70 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0 space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight tabular-nums">
            {value.toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconBackground}`}>
          <Icon className={`h-5 w-5 ${iconClass}`} />
        </div>
      </CardContent>
    </Card>
  );
}

export default async function CategoriesDashboard() {
  const { items } = await listCategories({
    page: 1,
    pageSize: 100,
  });

  console.log("Fetched categories:", items);

  const total = items.length;
  const active = items.filter((item) => item.isActive).length;
  const inactive = total - active;

  const products = items.filter(
    (item) => item.type === "PRODUCT" || item.type === "BOTH",
  ).length;

  const services = items.filter(
    (item) => item.type === "SERVICE" || item.type === "BOTH",
  ).length;

  return (
    <main className="min-h-screen space-y-7 p-4 md:p-6 lg:p-8">
      {/* Page header */}
      <section className="relative overflow-hidden rounded-2xl border border-[#a80707]/15 bg-gradient-to-br from-[#fffaf0] via-card to-[#f8ead5] p-6 shadow-sm dark:from-[#351312] dark:via-card dark:to-[#26100f] md:p-8">
        <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[#c89222]/10 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-[#a80707]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-[#a80707]/10 p-2 text-[#a80707] dark:text-[#f2b84b]">
                <FolderOpen className="h-5 w-5" />
              </div>
              <Badge
                variant="outline"
                className="border-[#c89222]/40 bg-[#c89222]/10 text-[#8a6419] dark:text-[#f2b84b]"
              >
                Catalog Management
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Categories
              </h1>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground md:text-base">
                Organize your products and services into meaningful categories.
                Manage visibility, classification, and your catalog structure.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CircleCheck className="h-3.5 w-3.5 text-emerald-600" />
                {active} active
              </span>
              <span className="flex items-center gap-1.5">
                <CircleX className="h-3.5 w-3.5 text-rose-500" />
                {inactive} inactive
              </span>
              <span className="flex items-center gap-1.5">
                <Layers3 className="h-3.5 w-3.5 text-[#c89222]" />
                {total} total categories
              </span>
            </div>
          </div>

          <Button className="h-11 shrink-0 bg-[#a80707] px-5 text-white shadow-md shadow-[#a80707]/15 hover:bg-[#850606]">
            <Link
              href="/admin/category/create"
              className="flex items-center gap-2"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Category
            </Link>
          </Button>
        </div>
      </section>

      {/* Statistics */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#c89222]" />
          <h2 className="text-sm font-semibold">Category Overview</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Categories"
            value={total}
            description="All registered categories"
            icon={Folder}
            iconClass="text-[#a80707] dark:text-[#f2b84b]"
            iconBackground="bg-[#a80707]/10"
          />

          <StatCard
            title="Active Categories"
            value={active}
            description="Currently available categories"
            icon={CircleCheck}
            iconClass="text-emerald-600"
            iconBackground="bg-emerald-500/10"
          />

          <StatCard
            title="Product Categories"
            value={products}
            description="Product and combined categories"
            icon={Package}
            iconClass="text-blue-600"
            iconBackground="bg-blue-500/10"
          />

          <StatCard
            title="Service Categories"
            value={services}
            description="Service and combined categories"
            icon={BriefcaseBusiness}
            iconClass="text-purple-600"
            iconBackground="bg-purple-500/10"
          />
        </div>
      </section>

      {/* Category list */}
      <Card className="overflow-hidden border-border/70 shadow-sm">
        <CardHeader className="flex flex-col gap-4 border-b bg-muted/20 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Folder className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
              All Categories
            </CardTitle>
            <CardDescription>
              View, organize, and manage your catalog categories.
            </CardDescription>
          </div>

          <Badge
            variant="secondary"
            className="w-fit rounded-full px-3 py-1 font-medium"
          >
            {total} {total === 1 ? "category" : "categories"}
          </Badge>
        </CardHeader>

        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
              <div className="mb-5 rounded-2xl bg-[#a80707]/10 p-5">
                <FolderOpen className="h-10 w-10 text-[#a80707] dark:text-[#f2b84b]" />
              </div>

              <h3 className="text-lg font-semibold">No categories yet</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Your catalog is waiting for its first category. Create one to
                start organizing your products and services.
              </p>

              <Button className="mt-6 bg-[#a80707] text-white hover:bg-[#850606]">
                <Link href="/admin/category/create">
                  <Plus className="mr-2 h-4 w-4" />
                  Create your first category
                </Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableHead className="min-w-[220px] pl-5">
                      Category
                    </TableHead>
                    <TableHead className="min-w-[160px]">Slug</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="min-w-[130px]">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" />
                        Created
                      </span>
                    </TableHead>
                    <TableHead className="pr-5 text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {items.map((category) => {
                    const typeDetails = getTypeDetails(category.type);
                    const TypeIcon = typeDetails.icon;

                    return (
                      <TableRow
                        key={category.id}
                        className="group transition-colors hover:bg-muted/30"
                      >
                        <TableCell className="pl-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c89222]/20 bg-[#c89222]/10 text-[#9a6e17] dark:text-[#f2b84b]">
                              <Folder className="h-5 w-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold">{category.name}</p>
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                Category ID: {category.id.slice(0, 10)}...
                              </p>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell>
                          <code className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                            {category.slug}
                          </code>
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`gap-1.5 whitespace-nowrap ${typeDetails.className}`}
                          >
                            <TypeIcon className="h-3 w-3" />
                            {typeDetails.label}
                          </Badge>
                        </TableCell>

                        <TableCell>
                          {category.isActive ? (
                            <Badge className="gap-1 border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                              <CircleCheck className="h-3 w-3" />
                              Active
                            </Badge>
                          ) : (
                            <Badge
                              variant="secondary"
                              className="gap-1 border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                            >
                              <CircleX className="h-3 w-3" />
                              Inactive
                            </Badge>
                          )}
                        </TableCell>

                        <TableCell className="text-sm text-muted-foreground">
                          {formatDate(category.createdAt)}
                        </TableCell>

                        <TableCell className="pr-5 text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-1.5 border-border/70 transition-all group-hover:border-[#a80707]/30 group-hover:text-[#a80707] dark:group-hover:text-[#f2b84b]"
                          >
                            <Link
                              href={`/admin/category/${category.id}`}
                              className="flex items-center gap-1"
                            >
                              View
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}

          {items.length > 0 && (
            <div className="flex flex-col gap-2 border-t bg-muted/10 px-5 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <span>
                Showing {items.length}{" "}
                {items.length === 1 ? "category" : "categories"}
              </span>
              <span>Manage your catalog structure from this dashboard.</span>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
