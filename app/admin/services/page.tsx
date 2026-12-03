// import Link from "next/link";

// import { listServices } from "@/services/Service";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import DeleteServiceButton from "./DeleteServiceButton";
// import Image from "next/image";
// import { ArrowUpRight, Sparkles } from "lucide-react";
// import { Reveal } from "@/components/reveal";

// export default async function ServicesPage() {
//   const result = await listServices({
//     page: 1,
//     pageSize: 100,
//   });
//   console.log("result of service cards:", result);
//   const services = result.items;

//   const activeCount = services.filter((service) => service.isActive).length;
//   const inactiveCount = services.length - activeCount;

//   return (
//     <div className="space-y-6 p-8">
//       {/* Header */}
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight">Services</h1>
//           <p className="text-sm text-muted-foreground">
//             Manage your business services and pricing.
//           </p>
//         </div>

//         <Button>
//           <Link href="/admin/services/create">Add Service</Link>
//         </Button>
//       </div>

//       {/* Statistics */}
//       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Card>
//           <CardHeader className="pb-2">
//             <CardTitle className="text-sm font-medium text-muted-foreground">
//               Total Services
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-2xl font-bold">{result.total}</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="pb-2">
//             <CardTitle className="text-sm font-medium text-muted-foreground">
//               Active Services
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-2xl font-bold">{activeCount}</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="pb-2">
//             <CardTitle className="text-sm font-medium text-muted-foreground">
//               Inactive Services
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-2xl font-bold">{inactiveCount}</p>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Services */}
//       <div className="space-y-4">
//         <div className="flex items-center justify-between">
//           <h2 className="text-lg font-semibold">All Services</h2>
//           <p className="text-sm text-muted-foreground">
//             {services.length} services
//           </p>
//         </div>

//         {/* Featured service cards */}
//         {services.length > 0 && (
//           <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
//             {services.map((service, index) => (
//               <Reveal direction="up" key={service.id} delay={index * 0.12}>
//                 <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#741010]/10 bg-white shadow-[0_6px_28px_rgba(74,17,17,0.045)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C79A4A]/60 hover:shadow-[0_20px_45px_rgba(74,17,17,0.11)]">
//                   {/* Image */}
//                   <div className="relative aspect-[5/3] overflow-hidden bg-[#F8EEDF]">
//                     {service.image ? (
//                       <Image
//                         src={service.image}
//                         alt={service.name}
//                         fill
//                         sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
//                         className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//                       />
//                     ) : (
//                       <div className="flex h-full items-center justify-center text-sm text-[#741010]/60">
//                         Service Image
//                       </div>
//                     )}

//                     <div className="absolute inset-0 bg-gradient-to-t from-[#351010]/55 via-transparent to-[#351010]/10" />

//                     {/* Category */}
//                     <div className="absolute left-4 top-4">
//                       <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#741010] shadow-sm backdrop-blur-md sm:text-xs">
//                         <Sparkles size={12} className="text-[#A47732]" />
//                         {service.category.name}
//                       </span>
//                     </div>

//                     {/* Number */}
//                     <span className="absolute bottom-3 right-4 text-4xl font-bold tracking-tight text-white/60">
//                       {String(index + 1).padStart(2, "0")}
//                     </span>
//                   </div>

//                   {/* Content */}
//                   <div className="flex flex-1 flex-col p-5 sm:p-6">
//                     <h3 className="text-xl font-bold leading-snug text-[#4B0808] transition-colors group-hover:text-[#741010]">
//                       {service.name}
//                     </h3>

//                     <p className="mt-3 flex-1 text-sm leading-6 text-[#6B5A55]">
//                       {service.description ||
//                         "Get personalized guidance from our experts."}
//                     </p>

//                     {/* Price */}
//                     <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#741010]/10 pt-5">
//                       <div>
//                         <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#81706A]">
//                           Consultation
//                         </span>

//                         <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
//                           <span className="text-2xl font-bold tracking-tight text-[#741010]">
//                             ₹{Number(service.price).toLocaleString("en-IN")}
//                           </span>
//                           <span className="text-xs text-[#81706A]">
//                             onwards
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Service Actions */}
//                     <div className="mt-5 flex items-center gap-3">
//                       <Link
//                         href={`/admin/services/${service.id}/edit`}
//                         aria-label={`Edit ${service.name}`}
//                         className="group inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#741010] px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#5B0808] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A4A] focus-visible:ring-offset-2"
//                       >
//                         Edit Service
//                         <ArrowUpRight
//                           size={16}
//                           className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                         />
//                       </Link>

//                       <DeleteServiceButton
//                         serviceId={service.id}
//                         serviceName={service.name}
//                       />
//                     </div>
//                   </div>

//                   {/* Bottom accent */}
//                   <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#741010] via-[#A47732] to-[#C79A4A] transition-transform duration-300 group-hover:scale-x-100" />
//                 </article>
//               </Reveal>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// function isValidImageUrl(value: string | null | undefined): boolean {
//   if (!value || value === "[object File]") return false;

//   try {
//     const url = new URL(value);
//     return url.protocol === "https:" || url.protocol === "http:";
//   } catch {
//     return false;
//   }
// }

import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Plus,
  Sparkles,
  TrendingUp,
  IndianRupee,
  Layers3,
} from "lucide-react";

import { listServices } from "@/services/Service";
import DeleteServiceButton from "./DeleteServiceButton";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  accent,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  accent: "red" | "green" | "amber" | "blue";
}) {
  const styles = {
    red: {
      icon: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
      border: "border-l-red-500",
    },
    green: {
      icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
      border: "border-l-emerald-500",
    },
    amber: {
      icon: "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
      border: "border-l-amber-500",
    },
    blue: {
      icon: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
      border: "border-l-blue-500",
    },
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#eadbc8] border-l-4 ${styles[accent].border} bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#57302b] dark:bg-[#24100f]`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#80564a] dark:text-[#c7a99a]">
            {title}
          </p>

          <p className="mt-3 text-3xl font-black tracking-tight text-[#5c201d] dark:text-[#fff1dc]">
            {value.toLocaleString("en-IN")}
          </p>

          <p className="mt-1 text-xs text-[#9b8170] dark:text-[#b99b8b]">
            {description}
          </p>
        </div>

        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${styles[accent].icon}`}
        >
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  );
}

export default async function ServicesPage() {
  const result = await listServices({
    page: 1,
    pageSize: 100,
  });

  const services = result.items;

  const activeCount = services.filter((service) => service.isActive).length;
  const inactiveCount = services.length - activeCount;

  return (
    <main className="min-h-screen space-y-8 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e9d5] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-[#e4cda9] bg-gradient-to-br from-[#fffaf0] via-[#f8ead7] to-[#f2d7b9] p-6 shadow-sm dark:border-[#57302b] dark:from-[#351715] dark:via-[#29100f] dark:to-[#1b0909] sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[#d69b36]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 size-56 rounded-full bg-[#a80707]/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d8b77f] bg-white/70 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#95651e] dark:border-[#80552b] dark:bg-[#2b1110]/80 dark:text-[#f2b84b]">
                <Sparkles className="size-3.5" />
                Service Management
              </div>

              <div>
                <h1 className="text-3xl font-black tracking-tight text-[#5c201d] dark:text-[#fff1dc] sm:text-4xl">
                  Services
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-[#80564a] dark:text-[#d6b8a7] sm:text-base">
                  Manage your business services, pricing, descriptions, and
                  availability from one place.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#896b58] dark:text-[#c7a99a]">
                <span className="flex items-center gap-1.5">
                  <Layers3 className="size-4 text-[#a80707] dark:text-[#f2b84b]" />
                  {result.total} total services
                </span>

                <span className="size-1 rounded-full bg-[#c89222]" />

                <span className="flex items-center gap-1.5">
                  <TrendingUp className="size-4 text-emerald-600 dark:text-emerald-400" />
                  {activeCount} active
                </span>
              </div>
            </div>

            <Button className="h-12 shrink-0 gap-2 rounded-xl bg-[#a80707] px-5 font-bold text-white shadow-lg shadow-red-900/15 transition-all hover:-translate-y-0.5 hover:bg-[#850505] hover:shadow-xl dark:bg-[#f2b84b] dark:text-[#1b0909] dark:hover:bg-[#dfaa3f]">
              <Link
                href="/admin/services/create"
                className="flex items-center gap-1"
              >
                <Plus className="size-5" />
                Add New Service
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Services"
            value={result.total}
            description="Services in your catalogue"
            icon={BriefcaseBusiness}
            accent="red"
          />

          <StatCard
            title="Active Services"
            value={activeCount}
            description="Currently available services"
            icon={CheckCircle2}
            accent="green"
          />

          <StatCard
            title="Inactive Services"
            value={inactiveCount}
            description="Currently hidden services"
            icon={Clock3}
            accent="amber"
          />
        </section>

        {/* Service list heading */}
        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                  <Layers3 className="size-4" />
                </div>

                <h2 className="text-xl font-black text-[#5c201d] dark:text-[#fff1dc]">
                  All Services
                </h2>
              </div>

              <p className="mt-2 text-sm text-[#947768] dark:text-[#c7a99a]">
                View and manage all services listed in your catalogue.
              </p>
            </div>

            <span className="w-fit rounded-full border border-[#e4cda9] bg-white px-3 py-1.5 text-xs font-bold text-[#80564a] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f2c47b]">
              {services.length} services displayed
            </span>
          </div>

          {/* Service cards */}
          {services.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {services.map((service, index) => (
                <Reveal
                  direction="up"
                  key={service.id}
                  delay={Math.min(index * 0.06, 0.3)}
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#eadbc8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c89222]/60 hover:shadow-xl dark:border-[#57302b] dark:bg-[#24100f]">
                    {/* Image */}
                    <div className="relative aspect-[5/3] overflow-hidden bg-[#f1e5d5] dark:bg-[#351715]">
                      {service.image ? (
                        <Image
                          src={service.image}
                          alt={service.name}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-2 text-[#9b8170] dark:text-[#c7a99a]">
                          <ImageIconFallback />
                          <span className="text-xs font-semibold">
                            No image available
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#260b0b]/65 via-transparent to-[#260b0b]/10" />

                      {/* Category */}
                      <div className="absolute left-4 top-4 max-w-[80%]">
                        <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#741010] shadow-sm backdrop-blur-md sm:text-xs">
                          <Sparkles className="size-3 shrink-0 text-[#a47732]" />
                          <span className="truncate">
                            {service.category.name}
                          </span>
                        </span>
                      </div>

                      {/* Status */}
                      <div className="absolute right-4 top-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold shadow-sm backdrop-blur-md ${
                            service.isActive
                              ? "border-emerald-200/60 bg-emerald-50/95 text-emerald-700"
                              : "border-amber-200/60 bg-amber-50/95 text-amber-700"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              service.isActive
                                ? "bg-emerald-500"
                                : "bg-amber-500"
                            }`}
                          />
                          {service.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>

                      {/* Index */}
                      <span className="absolute bottom-3 right-4 text-4xl font-black tracking-tight text-white/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="line-clamp-2 text-lg font-black leading-snug text-[#5c201d] transition-colors group-hover:text-[#a80707] dark:text-[#fff1dc] dark:group-hover:text-[#f2b84b]">
                        {service.name}
                      </h3>

                      <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-[#80695e] dark:text-[#c7a99a]">
                        {service.description ||
                          "Get personalized guidance from our experts."}
                      </p>

                      {/* Price */}
                      <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#eadbc8] bg-gradient-to-r from-[#fffaf2] to-[#f8eee0] p-4 dark:border-[#57302b] dark:from-[#351715] dark:to-[#2b1110]">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#947768] dark:text-[#c7a99a]">
                            Starting Price
                          </span>

                          <div className="mt-1 flex items-center gap-1">
                            <IndianRupee className="size-4 text-[#a80707] dark:text-[#f2b84b]" />
                            <span className="text-xl font-black tracking-tight text-[#741010] dark:text-[#f2c47b]">
                              {Number(service.price).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>

                        <div className="flex size-10 items-center justify-center rounded-xl bg-[#c89222]/15 text-[#a46b13] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                          <BriefcaseBusiness className="size-5" />
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-5 flex items-center gap-2">
                        <Button className="h-11 flex-1 gap-2 rounded-xl bg-[#a80707] font-bold text-white transition-all hover:bg-[#850505] dark:bg-[#f2b84b] dark:text-[#1b0909] dark:hover:bg-[#dfaa3f]">
                          <Link
                            href={`/admin/services/${service.id}/edit`}
                            aria-label={`Edit ${service.name}`}
                            className="flex h-full w-full items-center justify-center gap-2"
                          >
                            Edit Service
                            <ArrowUpRight className="size-4" />
                          </Link>
                        </Button>

                        <DeleteServiceButton
                          serviceId={service.id}
                          serviceName={service.name}
                        />
                      </div>
                    </div>

                    {/* Bottom accent */}
                    <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#a80707] via-[#c89222] to-[#e7b85d] transition-transform duration-300 group-hover:scale-x-100" />
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#d9c4a8] bg-white/70 px-6 py-16 text-center dark:border-[#57302b] dark:bg-[#24100f]">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                <BriefcaseBusiness className="size-8" />
              </div>

              <h3 className="mt-5 text-lg font-black text-[#5c201d] dark:text-[#fff1dc]">
                No services found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#947768] dark:text-[#c7a99a]">
                Your service catalogue is currently empty. Create your first
                service to get started.
              </p>

              <Button className="mt-6 h-11 gap-2 rounded-xl bg-[#a80707] px-5 font-bold text-white hover:bg-[#850505] dark:bg-[#f2b84b] dark:text-[#1b0909] dark:hover:bg-[#dfaa3f]">
                <Link href="/admin/services/create">
                  <Plus className="size-4" />
                  Create First Service
                </Link>
              </Button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function ImageIconFallback() {
  return (
    <div className="flex size-12 items-center justify-center rounded-2xl bg-white/70 dark:bg-[#2b1110]">
      <BriefcaseBusiness className="size-6" />
    </div>
  );
}
