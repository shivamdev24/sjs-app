// import { notFound } from "next/navigation";
// import Link from "next/link";
// import prisma from "@/lib/prisma";
// import { formatDuration } from "@/lib/format";
// import ServiceBookingWizard from "./ServiceCheckoutForm";

// // Checkout data should be resolved at request time.
// export const instant = false;

// type PageProps = {
//   params: Promise<{ slug: string }>;
// };

// export default async function ServiceCheckoutPage({ params }: PageProps) {
//   const { slug } = await params;

//   const service = await prisma.service.findUnique({
//     where: { slug },
//     select: {
//       id: true,
//       name: true,
//       slug: true,
//       description: true,
//       image: true,
//       price: true,
//       pricingType: true,
//       duration: true,
//       isActive: true,
//       category: {
//         select: {
//           name: true,
//         },
//       },
//     },
//   });

//   if (!service || !service.isActive) {
//     notFound();
//   }

//   const price = Number(service.price);
//   const priceLabel =
//     service.pricingType === "FIXED" ? "Price" : "Starting from";

//   const duration = formatDuration(service.duration);

//   return (
//     <main className="min-h-screen bg-[#faf8f5] px-4 py-10 sm:py-14">
//       <div className="mx-auto max-w-6xl">
//         <Link
//           href="/services"
//           className="mb-8 inline-flex items-center text-sm font-medium text-[#741010] hover:underline"
//         >
//           ← Back to services
//         </Link>

//         <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
//           {/* Service information */}
//           <section className="h-fit rounded-2xl border border-[#eadfd6] bg-white p-6 shadow-sm lg:sticky lg:top-6">
//             {service.image && (
//               <div className="mb-5 overflow-hidden rounded-xl">
//                 <img
//                   src={service.image}
//                   alt={service.name}
//                   className="h-64 w-full object-cover"
//                 />
//               </div>
//             )}

//             <p className="text-sm font-semibold uppercase tracking-wider text-[#9a6b42]">
//               {service.category.name}
//             </p>

//             <h1 className="mt-2 text-2xl font-bold text-[#391711] sm:text-3xl">
//               {service.name}
//             </h1>

//             {duration && (
//               <p className="mt-3 text-sm text-gray-500">Duration: {duration}</p>
//             )}

//             {service.description && (
//               <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
//                 {service.description}
//               </p>
//             )}

//             <div className="mt-6 border-t border-[#eadfd6] pt-5">
//               <p className="text-sm text-gray-500">{priceLabel}</p>

//               <p className="mt-1 text-2xl font-bold text-[#741010]">
//                 ₹{price.toLocaleString("en-IN")}
//               </p>

//               {service.pricingType === "STARTING_FROM" && (
//                 <p className="mt-2 text-xs leading-5 text-gray-500">
//                   The final amount will be discussed and confirmed after we
//                   review your requirements.
//                 </p>
//               )}
//             </div>
//           </section>

//           {/* Booking form */}
//           <section className="rounded-2xl border border-[#eadfd6] bg-white p-6 shadow-sm sm:p-8">
//             <ServiceBookingWizard
//               serviceSlug={service.slug}
//               serviceName={service.name}
//               price={price}
//               pricingType={service.pricingType}
//             />
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }

import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  Clock3,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { formatDuration } from "@/lib/format";
import ServiceBookingWizard from "./ServiceCheckoutForm";

export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ServiceCheckoutPage({ params }: PageProps) {
  const { slug } = await params;

  const service = await prisma.service.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      image: true,
      price: true,
      pricingType: true,
      duration: true,
      isActive: true,
      category: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!service || !service.isActive) {
    notFound();
  }

  const price = Number(service.price);
  const priceLabel =
    service.pricingType === "FIXED" ? "Service price" : "Starting from";

  const duration = formatDuration(service.duration);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f2e8] px-4 py-8 dark:bg-[#1b0909] sm:py-12">
      {/* Decorative background accents */}
      <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-[#c89222]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#a80707]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/pooja-katha"
          className="group mb-7 inline-flex items-center gap-2 rounded-full border border-[#e6d9c8] bg-white/80 px-4 py-2.5 text-sm font-semibold text-[#681515] shadow-sm transition hover:border-[#c89222] hover:bg-white dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f2b84b] dark:hover:bg-[#351513]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to services
        </Link>

        <div className="mb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e6d5b7] bg-[#fdf8ed] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#91621e] dark:border-[#604321] dark:bg-[#2b1c10] dark:text-[#f2b84b]">
            <Sparkles className="h-3.5 w-3.5" />
            Personalized service booking
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#5c201d] dark:text-[#f6dfc4] sm:text-4xl lg:text-5xl">
            Book your service
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#806b5d] dark:text-stone-400 sm:text-base">
            Share your requirements and preferred arrangements. Our team will
            review your request and help coordinate the next steps.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          {/* Service information */}
          <aside className="h-fit space-y-5 lg:sticky lg:top-6">
            <section className="overflow-hidden rounded-3xl border border-[#eadfd2] bg-white shadow-[0_12px_40px_rgba(65,29,20,0.07)] dark:border-[#57302b] dark:bg-[#2b1110]">
              {service.image ? (
                <div className="relative h-56 overflow-hidden bg-[#eadfd2] sm:h-64">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5">
                    <span className="rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      {service.category.name}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#6b211c] via-[#8d3025] to-[#b47b32]">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#f8dfad] backdrop-blur">
                    <Sparkles className="h-8 w-8" />
                  </div>
                </div>
              )}

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a66b24]">
                  <Tag className="h-3.5 w-3.5" />
                  {service.category.name}
                </div>

                <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-[#4c1d19] dark:text-[#f6dfc4] sm:text-3xl">
                  {service.name}
                </h2>

                {service.description && (
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-stone-600 dark:text-stone-300">
                    {service.description}
                  </p>
                )}

                <div className="my-6 h-px bg-[#eee5da] dark:bg-[#57302b]" />

                <div className="grid gap-3 sm:grid-cols-2">
                  {duration && (
                    <div className="flex items-center gap-3 rounded-xl bg-[#faf6ef] p-3 dark:bg-[#351715]">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f0e3ce] text-[#85551e] dark:bg-[#4a3018] dark:text-[#f2b84b]">
                        <Clock3 className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          Duration
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#51251f] dark:text-[#f2dfce]">
                          {duration}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 rounded-xl bg-[#faf6ef] p-3 dark:bg-[#351715]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f0e3ce] text-[#85551e] dark:bg-[#4a3018] dark:text-[#f2b84b]">
                      <CalendarCheck className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Booking
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#51251f] dark:text-[#f2dfce]">
                        Request based
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#ead8b9] bg-[#fbf5e9] p-5 dark:border-[#604321] dark:bg-[#2b1c10]">
                  <p className="text-xs font-semibold text-[#80613c] dark:text-[#d5b47f]">
                    {priceLabel}
                  </p>

                  <p className="mt-1 font-serif text-3xl font-bold text-[#a80707] dark:text-[#f2b84b]">
                    ₹{price.toLocaleString("en-IN")}
                  </p>

                  {service.pricingType === "STARTING_FROM" && (
                    <p className="mt-2 text-xs leading-5 text-[#806b5d] dark:text-stone-400">
                      The final amount will be discussed and confirmed after we
                      review your requirements.
                    </p>
                  )}
                </div>
              </div>
            </section>

            <div className="rounded-2xl border border-[#eadfd2] bg-white/80 p-4 dark:border-[#57302b] dark:bg-[#2b1110]">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4ead9] text-[#8d5b20] dark:bg-[#4a3018] dark:text-[#f2b84b]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#51251f] dark:text-[#f6dfc4]">
                    No payment at this stage
                  </p>
                  <p className="mt-1 text-xs leading-5 text-stone-500 dark:text-stone-400">
                    Submit your request first. Our team will confirm
                    availability and pricing before any payment is required.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Booking form */}
          <section className="min-w-0 rounded-3xl border border-[#eadfd2] bg-white p-5 shadow-[0_12px_40px_rgba(65,29,20,0.06)] dark:border-[#57302b] dark:bg-[#2b1110] sm:p-7 lg:p-8">
            <ServiceBookingWizard
              serviceSlug={service.slug}
              serviceName={service.name}
              price={price}
              pricingType={service.pricingType}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
