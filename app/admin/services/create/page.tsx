// import { listCategories } from "@/services/Categories";
// import ServiceForm from "./service-form";
// import Link from "next/link";

// export default async function CreateServicePage() {
//   const result = await listCategories({
//     isActive: true,
//     pageSize: 100,
//   });

//   const categories = result.items
//     .filter(
//       (category) => category.type === "SERVICE" || category.type === "BOTH",
//     )
//     .map((category) => ({
//       id: category.id,
//       name: category.name,
//     }));

//   return (
//     <div className="space-y-6 p-8">
//       <div>
//         <Link href="/admin/services/" className="bg-white p-2 rounded-md">
//           Back to Services
//         </Link>
//         <h1 className="text-2xl font-bold tracking-tight mt-3">
//           Create Service
//         </h1>
//         <p className="text-sm text-muted-foreground">
//           Add a new service to your business.
//         </p>
//       </div>

//       {categories.length === 0 ? (
//         <div className="rounded-lg border p-6">
//           <p className="font-medium">No service categories available</p>
//           <p className="mt-1 text-sm text-muted-foreground">
//             Create an active category with type SERVICE or BOTH before adding a
//             service.
//           </p>
//         </div>
//       ) : (
//         <ServiceForm categories={categories} />
//       )}
//     </div>
//   );
// }

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  FolderOpen,
  Sparkles,
} from "lucide-react";

import { listCategories } from "@/services/Categories";
import ServiceForm from "./service-form";

export default async function CreateServicePage() {
  const result = await listCategories({
    isActive: true,
    pageSize: 100,
  });

  const categories = result.items
    .filter(
      (category) => category.type === "SERVICE" || category.type === "BOTH",
    )
    .map((category) => ({
      id: category.id,
      name: category.name,
    }));

  return (
    <main className="min-h-screen bg-[#f7f2e8] px-4 py-6 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e9d0] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-2 rounded-xl border border-[#d9c8a9] bg-white px-4 py-2.5 text-sm font-semibold text-[#702722] shadow-sm transition hover:border-[#a80707] hover:bg-[#fffaf0] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f2b84b] dark:hover:bg-[#3a1916]"
        >
          <ArrowLeft className="size-4" />
          Back to Services
        </Link>

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#651d1b] via-[#8b2520] to-[#a80707] p-6 text-white shadow-xl shadow-[#651d1b]/15 sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 right-40 size-64 rounded-full bg-[#e8a83d]/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#ffe4a8]">
                <Sparkles className="size-3.5" />
                SERVICE MANAGEMENT
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Create New Service
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                  Add a service to your business, configure its pricing, and
                  make it available to your customers.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  Service details
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  Pricing configuration
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  Image upload
                </span>
              </div>
            </div>

            <div className="hidden size-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-inner sm:flex">
              <BriefcaseBusiness className="size-12 text-[#f4c66c]" />
            </div>
          </div>
        </section>

        {categories.length === 0 ? (
          <div className="rounded-3xl border border-amber-300 bg-white p-7 shadow-sm dark:border-amber-800 dark:bg-[#2b1110]">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
              <FolderOpen className="size-6" />
            </div>

            <h2 className="mt-4 text-lg font-bold">
              No service categories available
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#876b5e] dark:text-[#c7a99a]">
              Create an active category with type SERVICE or BOTH before adding
              a service.
            </p>

            <Link
              href="/admin/category/create"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#a80707] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#35120e] dark:hover:bg-[#e4a72f]"
            >
              Create Category
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        ) : (
          <ServiceForm categories={categories} />
        )}
      </div>
    </main>
  );
}
