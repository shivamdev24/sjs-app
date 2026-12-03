// import { notFound } from "next/navigation";

// import { getServiceById } from "@/services/Service";
// import { listCategories } from "@/services/Categories";

// import EditServiceForm from "./edit-service-form";
// import Link from "next/link";

// interface EditServicePageProps {
//   params: Promise<{
//     id: string;
//   }>;
// }

// export default async function EditServicePage({
//   params,
// }: EditServicePageProps) {
//   const { id } = await params;

//   const [service, categoryResult] = await Promise.all([
//     getServiceById(id),
//     listCategories({
//       isActive: true,
//       pageSize: 100,
//     }),
//   ]);

//   if (!service) {
//     notFound();
//   }

//   const categories = categoryResult.items
//     .filter(
//       (category) => category.type === "SERVICE" || category.type === "BOTH",
//     )
//     .map((category) => ({
//       id: category.id,
//       name: category.name,
//     }));

//   // Include the current category even if it is now inactive.
//   const currentCategoryExists = categories.some(
//     (category) => category.id === service.categoryId,
//   );

//   if (!currentCategoryExists && service.category) {
//     categories.push({
//       id: service.category.id,
//       name: service.category.name,
//     });
//   }

//   return (
//     <div className="space-y-6 p-8">
//       <div>
//         <Link href="/admin/services/" className="bg-white p-2 rounded-md">
//           Back to Services
//         </Link>
//         <h1 className="text-2xl font-bold tracking-tight">Edit Service</h1>
//         <p className="text-sm text-muted-foreground">
//           Update service details, pricing, and availability.
//         </p>
//       </div>

//       <EditServiceForm
//         categories={categories}
//         service={{
//           id: service.id,
//           name: service.name,
//           slug: service.slug,
//           description: service.description ?? "",
//           image: service.image ?? "",
//           price: Number(service.price),
//           pricingType: service.pricingType,
//           duration: service.duration,
//           categoryId: service.categoryId,
//           isActive: service.isActive,
//           isFeatured: service.isFeatured,
//         }}
//       />
//     </div>
//   );
// }

import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  Sparkles,
} from "lucide-react";

import { getServiceById } from "@/services/Service";
import { listCategories } from "@/services/Categories";

import EditServiceForm from "./edit-service-form";

interface EditServicePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditServicePage({
  params,
}: EditServicePageProps) {
  const { id } = await params;

  const [service, categoryResult] = await Promise.all([
    getServiceById(id),
    listCategories({
      isActive: true,
      pageSize: 100,
    }),
  ]);

  if (!service) {
    notFound();
  }

  const categories = categoryResult.items
    .filter(
      (category) => category.type === "SERVICE" || category.type === "BOTH",
    )
    .map((category) => ({
      id: category.id,
      name: category.name,
    }));

  // Include the current category even if it is now inactive.
  const currentCategoryExists = categories.some(
    (category) => category.id === service.categoryId,
  );

  if (!currentCategoryExists && service.category) {
    categories.push({
      id: service.category.id,
      name: service.category.name,
    });
  }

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
                  Edit Service
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                  Update your service information, pricing, image, and
                  availability.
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
                  Availability
                </span>
              </div>
            </div>

            <div className="hidden size-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-inner sm:flex">
              <BriefcaseBusiness className="size-12 text-[#f4c66c]" />
            </div>
          </div>
        </section>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#e8dccb] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#92786b] dark:text-[#bda195]">
              <BriefcaseBusiness className="size-4 text-[#a80707] dark:text-[#f2b84b]" />
              SERVICE
            </div>
            <p className="mt-2 truncate text-base font-bold text-[#5c201d] dark:text-[#f8e9d0]">
              {service.name}
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8dccb] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#92786b] dark:text-[#bda195]">
              <Clock3 className="size-4 text-[#c89222]" />
              DURATION
            </div>
            <p className="mt-2 text-base font-bold text-[#5c201d] dark:text-[#f8e9d0]">
              {service.duration
                ? `${service.duration} minutes`
                : "Not specified"}
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8dccb] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#92786b] dark:text-[#bda195]">
              <ArrowUpRight className="size-4 text-emerald-600 dark:text-emerald-400" />
              VISIBILITY
            </div>
            <p className="mt-2 text-base font-bold text-[#5c201d] dark:text-[#f8e9d0]">
              {service.isActive ? "Active" : "Inactive"}
            </p>
          </div>
        </div>

        <EditServiceForm
          categories={categories}
          service={{
            id: service.id,
            name: service.name,
            slug: service.slug,
            description: service.description ?? "",
            image: service.image ?? "",
            price: Number(service.price),
            pricingType: service.pricingType,
            duration: service.duration,
            categoryId: service.categoryId,
            isActive: service.isActive,
            isFeatured: service.isFeatured,
          }}
        />
      </div>
    </main>
  );
}
