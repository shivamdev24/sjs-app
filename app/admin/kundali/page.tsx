// import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";
// import prisma from "@/lib/prisma";

// import { saveKundaliPrice } from "@/actions/kundali/actions";

// const OPTIONS = [
//   {
//     slug: "KUNDALI_EMAIL",
//     title: "Kundali PDF by Email",
//     description: "Digital Kundali PDF delivered by email.",
//   },
//   {
//     slug: "KUNDALI_PHYSICAL",
//     title: "Printed Kundali",
//     description: "Printed Kundali delivered to the customer's address.",
//   },
//   {
//     slug: "KUNDALI_BOTH",
//     title: "PDF + Printed Kundali",
//     description: "Digital PDF and printed Kundali.",
//   },
// ] as const;

// export default async function KundaliAdminPage() {
//   await requireMatrimonialStaff();

//   const services = await prisma.service.findMany({
//     where: {
//       category: {
//         slug: "kundali",
//       },
//     },
//   });

//   const serviceMap = new Map(
//     services.map((service) => [service.slug, service]),
//   );

//   return (
//     <div className="space-y-8 p-6">
//       <div>
//         <h1 className="text-2xl font-bold">Kundali Management</h1>
//         <p className="mt-2 text-sm text-muted-foreground">
//           Configure fixed prices for Kundali delivery options.
//         </p>
//       </div>

//       <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//         {OPTIONS.map((option) => {
//           const service = serviceMap.get(option.slug);

//           return (
//             <div
//               key={option.slug}
//               className="rounded-xl border bg-card p-6 shadow-sm"
//             >
//               <h2 className="text-lg font-semibold">{option.title}</h2>

//               <p className="mt-2 text-sm text-muted-foreground">
//                 {option.description}
//               </p>

//               <div className="my-5">
//                 <p className="text-sm text-muted-foreground">Current price</p>

//                 <p className="text-2xl font-bold">
//                   {service
//                     ? `₹${Number(service.price).toFixed(2)}`
//                     : "Not configured"}
//                 </p>
//               </div>

//               <form action={saveKundaliPrice} className="space-y-4">
//                 <input type="hidden" name="slug" value={option.slug} />

//                 <div>
//                   <label
//                     htmlFor={`price-${option.slug}`}
//                     className="mb-2 block text-sm font-medium"
//                   >
//                     Price (INR)
//                   </label>

//                   <input
//                     id={`price-${option.slug}`}
//                     type="number"
//                     name="price"
//                     min="0.01"
//                     step="0.01"
//                     required
//                     defaultValue={service?.price.toString() ?? ""}
//                     placeholder="Enter price"
//                     className="w-full rounded-lg border bg-background px-3 py-2"
//                   />
//                 </div>

//                 <label className="flex items-center gap-2 text-sm">
//                   <input
//                     type="checkbox"
//                     name="isActive"
//                     defaultChecked={service?.isActive ?? true}
//                   />
//                   Enable this option for customers
//                 </label>

//                 <button
//                   type="submit"
//                   className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90"
//                 >
//                   Save Price
//                 </button>
//               </form>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  IndianRupee,
  Layers3,
  Mail,
  Package,
  Save,
  Sparkles,
  Star,
} from "lucide-react";
import Link from "next/link";

import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";
import prisma from "@/lib/prisma";

import { saveKundaliPrice } from "@/actions/kundali/actions";
import { Label } from "@/components/ui/label";

const OPTIONS = [
  {
    slug: "KUNDALI_EMAIL",
    title: "Kundali PDF by Email",
    description:
      "Digital Kundali PDF delivered directly to the customer's email.",
    shortDescription: "Digital delivery",
    icon: Mail,
    accent: "blue",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    slug: "KUNDALI_PHYSICAL",
    title: "Printed Kundali",
    description: "Printed Kundali delivered to the customer's address.",
    shortDescription: "Physical delivery",
    icon: Package,
    accent: "orange",
    gradient: "from-orange-500 to-amber-600",
  },
  {
    slug: "KUNDALI_BOTH",
    title: "PDF + Printed Kundali",
    description: "Digital PDF along with a printed Kundali delivery.",
    shortDescription: "Complete package",
    icon: Layers3,
    accent: "purple",
    gradient: "from-purple-500 to-fuchsia-600",
  },
] as const;

const accentStyles = {
  blue: {
    icon: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    badge: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-900/70",
    focus: "focus:border-blue-500 focus:ring-blue-500/20",
  },
  orange: {
    icon: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    badge:
      "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-900/70",
    focus: "focus:border-orange-500 focus:ring-orange-500/20",
  },
  purple: {
    icon: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
    badge:
      "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-900/70",
    focus: "focus:border-purple-500 focus:ring-purple-500/20",
  },
} as const;

export default async function KundaliAdminPage() {
  await requireMatrimonialStaff();

  const services = await prisma.service.findMany({
    where: {
      category: {
        slug: "kundali",
      },
    },
  });

  const serviceMap = new Map(
    services.map((service) => [service.slug, service]),
  );

  const configuredCount = OPTIONS.filter((option) =>
    serviceMap.has(option.slug),
  ).length;

  const activeCount = OPTIONS.filter(
    (option) => serviceMap.get(option.slug)?.isActive,
  ).length;

  return (
    <main className="min-h-screen bg-[#f7f2e8] px-4 py-6 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e8d0] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 rounded-full border border-[#d9c5a4] bg-white/80 px-4 py-2 text-sm font-semibold text-[#7b3028] shadow-sm transition hover:border-[#a80707] hover:bg-[#fff8ec] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f2b84b] dark:hover:bg-[#391715]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl border border-[#e4d2b5] bg-gradient-to-br from-white via-[#fff8ec] to-[#f3e3c7] p-6 shadow-sm dark:border-[#57302b] dark:from-[#351513] dark:via-[#2b1110] dark:to-[#1f0c0b] sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-[#d9a441]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#a80707]/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d7b66f]/60 bg-[#f7e9c9] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#8a5a12] dark:border-[#8d6328] dark:bg-[#4a3015] dark:text-[#f2c56c]">
                <Sparkles className="h-3.5 w-3.5" />
                Service Configuration
              </div>

              <div>
                <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                  Kundali Management
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#87645a] dark:text-[#c9a99a] sm:text-base">
                  Manage fixed prices and availability for your Kundali delivery
                  services. Keep your offerings and customer pricing up to date.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#765047] dark:bg-white/5 dark:text-[#e5c7b4]">
                  <IndianRupee className="h-3.5 w-3.5 text-[#a80707] dark:text-[#f2b84b]" />
                  INR Pricing
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#765047] dark:bg-white/5 dark:text-[#e5c7b4]">
                  <BookOpen className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
                  3 Delivery Options
                </span>
              </div>
            </div>

            <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-[#dfc58e] bg-gradient-to-br from-[#a80707] to-[#641b18] text-white shadow-xl shadow-[#7a201a]/20 sm:flex">
              <BookOpen className="h-12 w-12" />
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#ead9bd] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fce8e4] text-[#a80707] dark:bg-[#4a201c] dark:text-[#ff9b88]">
                <Layers3 className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-[#a80707] dark:text-[#ff9b88]">
                Available options
              </span>
            </div>
            <p className="mt-4 text-3xl font-black tabular-nums">3</p>
            <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
              Total Kundali services
            </p>
          </div>

          <div className="rounded-2xl border border-[#ead9bd] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f7ed] text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Configured
              </span>
            </div>
            <p className="mt-4 text-3xl font-black tabular-nums">
              {configuredCount}
              <span className="ml-1 text-lg font-semibold text-[#a58b7e]">
                / 3
              </span>
            </p>
            <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
              Services with saved prices
            </p>
          </div>

          <div className="rounded-2xl border border-[#ead9bd] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fbf0d8] text-[#a56d12] dark:bg-[#493315] dark:text-[#f2b84b]">
                <Star className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-[#a56d12] dark:text-[#f2b84b]">
                Customer visibility
              </span>
            </div>
            <p className="mt-4 text-3xl font-black tabular-nums">
              {activeCount}
              <span className="ml-1 text-lg font-semibold text-[#a58b7e]">
                / 3
              </span>
            </p>
            <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
              Currently enabled services
            </p>
          </div>
        </section>

        {/* Service Cards */}
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-black">Delivery Options</h2>
              <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
                Update pricing and customer availability for each option.
              </p>
            </div>
            <p className="text-xs font-medium text-[#a58b7e] dark:text-[#b99a8d]">
              All prices are in Indian Rupees (INR)
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {OPTIONS.map((option) => {
              const service = serviceMap.get(option.slug);
              const Icon = option.icon;
              const styles = accentStyles[option.accent];
              const isConfigured = Boolean(service);
              const isActive = service?.isActive ?? true;

              return (
                <article
                  key={option.slug}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-[#2b1110] ${styles.border} ${option.accent === "blue" ? "hover:shadow-blue-900/10" : option.accent === "orange" ? "hover:shadow-orange-900/10" : "hover:shadow-purple-900/10"}`}
                >
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#a80707] via-[#d28b2d] to-[#e9bd65]" />

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles.icon}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          isActive
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                            : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300"
                        }`}
                      >
                        {isActive ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <div className="mt-5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${styles.badge}`}
                      >
                        {option.shortDescription}
                      </span>

                      <h3 className="mt-3 text-lg font-black text-[#5c201d] dark:text-[#f8e8d0]">
                        {option.title}
                      </h3>

                      <p className="mt-2 min-h-10 text-sm leading-6 text-[#96766a] dark:text-[#c4a296]">
                        {option.description}
                      </p>
                    </div>

                    <div className="my-5 rounded-2xl border border-[#eee1cd] bg-[#fffaf1] p-4 dark:border-[#57302b] dark:bg-[#1f0c0b]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#a58b7e] dark:text-[#b99a8d]">
                        Current Price
                      </p>

                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-xl font-bold text-[#a56d12] dark:text-[#f2b84b]">
                          ₹
                        </span>
                        <span className="text-3xl font-black tracking-tight text-[#5c201d] dark:text-[#f8e8d0]">
                          {service
                            ? Number(service.price).toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })
                            : "—"}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                        {isConfigured
                          ? "Saved service price"
                          : "Price not configured yet"}
                      </p>
                    </div>

                    <form
                      action={saveKundaliPrice}
                      className="mt-auto space-y-4"
                    >
                      <input type="hidden" name="slug" value={option.slug} />

                      <div className="space-y-2">
                        <Label
                          htmlFor={`price-${option.slug}`}
                          className="text-sm font-bold text-[#70443b] dark:text-[#e7c7b6]"
                        >
                          Set Price (INR)
                        </Label>

                        <div className="relative">
                          <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a58b7e]" />
                          <input
                            id={`price-${option.slug}`}
                            type="number"
                            name="price"
                            min="0.01"
                            step="0.01"
                            required
                            defaultValue={service?.price.toString() ?? ""}
                            placeholder="Enter amount"
                            className={`h-12 w-full rounded-xl border border-[#e6d7c1] bg-[#fffdf9] pl-10 pr-4 text-sm font-semibold text-[#5c201d] outline-none transition focus:ring-4 dark:border-[#65413a] dark:bg-[#1f0c0b] dark:text-[#f8e8d0] ${styles.focus}`}
                          />
                        </div>
                      </div>

                      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#eee1cd] bg-[#fffaf1] p-3 transition hover:bg-[#fff5e4] dark:border-[#57302b] dark:bg-[#1f0c0b] dark:hover:bg-[#391715]">
                        <span>
                          <span className="block text-sm font-bold text-[#70443b] dark:text-[#e7c7b6]">
                            Customer availability
                          </span>
                          <span className="mt-0.5 block text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                            Show this option to customers
                          </span>
                        </span>

                        <input
                          type="checkbox"
                          name="isActive"
                          defaultChecked={service?.isActive ?? true}
                          className="h-5 w-5 shrink-0 cursor-pointer accent-[#a80707] dark:accent-[#f2b84b]"
                        />
                      </label>

                      <button
                        type="submit"
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#a80707] to-[#7d1714] px-4 text-sm font-bold text-white shadow-md shadow-[#7a201a]/10 transition hover:from-[#8e0606] hover:to-[#64110f] dark:from-[#f2b84b] dark:to-[#d9952e] dark:text-[#351513] dark:hover:from-[#e2a333] dark:hover:to-[#c78320]"
                      >
                        <Save className="h-4 w-4" />
                        Save Price & Settings
                      </button>
                    </form>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <div className="flex items-start gap-3 rounded-2xl border border-[#dfc58e] bg-[#fff8e9] p-4 dark:border-[#80552a] dark:bg-[#30200e]">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3dfb5] text-[#946018] dark:bg-[#62451d] dark:text-[#f2c56c]">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#68451b] dark:text-[#f2d59a]">
              Pricing configuration
            </p>
            <p className="mt-1 text-xs leading-5 text-[#8d7049] dark:text-[#d6b878]">
              Saving a price updates the selected Kundali service. Make sure the
              service is enabled if you want customers to see and purchase that
              delivery option.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
