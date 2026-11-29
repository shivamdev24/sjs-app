// import { notFound } from "next/navigation";
// import Link from "next/link";

// import prisma from "@/lib/prisma";
// import ServiceCheckoutForm from "./ServiceCheckoutForm";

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
//         select: { name: true },
//       },
//     },
//   });

//   if (!service || !service.isActive) {
//     notFound();
//   }

//   const priceLabel =
//     service.pricingType === "FIXED" ? "Price" : "Starting from";

//   return (
//     <main className="min-h-screen bg-[#faf8f5] px-4 py-10 sm:py-14">
//       <div className="mx-auto max-w-6xl">
//         <Link
//           href="/services"
//           className="mb-8 inline-flex items-center text-sm font-medium text-[#741010] hover:underline"
//         >
//           ← Back to services
//         </Link>

//         <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
//           <section className="h-fit rounded-2xl border border-[#eadfd6] bg-white p-6 shadow-sm">
//             {service.image && (
//               <div className="mb-5 overflow-hidden rounded-xl">
//                 {/* Use next/image here if your project image configuration supports this source. */}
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

//             {service.description && (
//               <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
//                 {service.description}
//               </p>
//             )}

//             <div className="mt-6 border-t border-[#eadfd6] pt-5">
//               <p className="text-sm text-gray-500">{priceLabel}</p>
//               <p className="mt-1 text-2xl font-bold text-[#741010]">
//                 ₹{Number(service.price).toLocaleString("en-IN")}
//               </p>
//               {service.pricingType === "STARTING_FROM" && (
//                 <p className="mt-2 text-xs leading-5 text-gray-500">
//                   The final amount will be discussed and confirmed after we
//                   review your requirements.
//                 </p>
//               )}
//             </div>
//           </section>

//           <section className="rounded-2xl border border-[#eadfd6] bg-white p-6 shadow-sm sm:p-8">
//             <div className="mb-7">
//               <p className="text-sm font-semibold text-[#9a6b42]">
//                 SERVICE BOOKING
//               </p>
//               <h2 className="mt-2 text-2xl font-bold text-[#391711]">
//                 Submit your request
//               </h2>
//               <p className="mt-2 text-sm leading-6 text-gray-600">
//                 Share your details and preferred date. Our team will contact you
//                 to discuss the arrangements and confirm the final amount.
//               </p>
//             </div>

//             <ServiceCheckoutForm
//               serviceSlug={service.slug}
//               serviceName={service.name}
//             />
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }
import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { formatDuration } from "@/lib/format";
import ServiceBookingWizard from "./ServiceCheckoutForm";

// Checkout data should be resolved at request time.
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
    service.pricingType === "FIXED" ? "Price" : "Starting from";

  const duration = formatDuration(service.duration);

  return (
    <main className="min-h-screen bg-[#faf8f5] px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/services"
          className="mb-8 inline-flex items-center text-sm font-medium text-[#741010] hover:underline"
        >
          ← Back to services
        </Link>

        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Service information */}
          <section className="h-fit rounded-2xl border border-[#eadfd6] bg-white p-6 shadow-sm lg:sticky lg:top-6">
            {service.image && (
              <div className="mb-5 overflow-hidden rounded-xl">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-64 w-full object-cover"
                />
              </div>
            )}

            <p className="text-sm font-semibold uppercase tracking-wider text-[#9a6b42]">
              {service.category.name}
            </p>

            <h1 className="mt-2 text-2xl font-bold text-[#391711] sm:text-3xl">
              {service.name}
            </h1>

            {duration && (
              <p className="mt-3 text-sm text-gray-500">Duration: {duration}</p>
            )}

            {service.description && (
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
                {service.description}
              </p>
            )}

            <div className="mt-6 border-t border-[#eadfd6] pt-5">
              <p className="text-sm text-gray-500">{priceLabel}</p>

              <p className="mt-1 text-2xl font-bold text-[#741010]">
                ₹{price.toLocaleString("en-IN")}
              </p>

              {service.pricingType === "STARTING_FROM" && (
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  The final amount will be discussed and confirmed after we
                  review your requirements.
                </p>
              )}
            </div>
          </section>

          {/* Booking form */}
          <section className="rounded-2xl border border-[#eadfd6] bg-white p-6 shadow-sm sm:p-8">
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
