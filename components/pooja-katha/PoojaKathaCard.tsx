// import Image from "next/image";
// import Link from "next/link";
// import { ArrowUpRight, Clock3, Sparkles } from "lucide-react";

// const FALLBACK_IMAGE = "/images/f1.png";

// const formatPrice = (value: number) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(value);

// type Props = {
//   index: number;
// };
// import { formatDuration } from "@/lib/format";

// export default function PoojaKathaCard({ service, index }: Props) {
//   const duration = formatDuration(service.duration);
//   return (
//     <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#741010]/10 bg-white shadow-[0_6px_28px_rgba(74,17,17,0.045)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C79A4A]/60 hover:shadow-[0_20px_45px_rgba(74,17,17,0.11)]">
//       <div className="relative aspect-[5/3] overflow-hidden bg-[#F8EEDF]">
//         <Image
//           src={service.image || FALLBACK_IMAGE}
//           alt={service.name}
//           fill
//           sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
//           className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//         />

//         <div className="absolute inset-0 bg-gradient-to-t from-[#351010]/55 via-transparent to-[#351010]/10" />

//         <div className="absolute left-4 top-4">
//           <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#741010] shadow-sm backdrop-blur-md sm:text-xs">
//             <Sparkles size={12} className="shrink-0 text-[#A47732]" />
//             {service.categoryName}
//           </span>
//         </div>

//         <span className="absolute bottom-3 right-4 text-4xl font-bold tracking-tight text-white/60">
//           {String(index + 1).padStart(2, "0")}
//         </span>
//       </div>

//       <div className="flex flex-1 flex-col p-5 sm:p-6">
//         <h3 className="text-xl font-bold leading-snug text-[#4B0808] transition-colors group-hover:text-[#741010]">
//           {service.name}
//         </h3>

//         {duration && (
//           <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#81706A]">
//             <Clock3 size={14} />
//             {duration}
//           </p>
//         )}

//         <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-[#6B5A55]">
//           {service.description ||
//             "A traditional ceremony arranged with an experienced Pandit."}
//         </p>

//         <div className="mt-5 border-t border-[#741010]/10 pt-5">
//           <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#81706A]">
//             {service.pricingType === "STARTING_FROM"
//               ? "Starting from"
//               : "Price"}
//           </span>
//           <span className="mt-1 block text-2xl font-bold tracking-tight text-[#741010]">
//             {formatPrice(service.price)}
//           </span>
//         </div>

//         <Link
//           href={`/checkout/service/${service.slug}`}
//           className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-bold text-white shadow-sm shadow-[#741010]/10 transition-all duration-300 hover:bg-[#5B0808] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A4A] focus-visible:ring-offset-2"
//         >
//           Book This Service
//           <ArrowUpRight
//             size={17}
//             className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//           />
//         </Link>
//       </div>

//       <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#741010] via-[#A47732] to-[#C79A4A] transition-transform duration-300 group-hover:scale-x-100" />
//     </article>
//   );
// }

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Sparkles } from "lucide-react";
import { formatDuration } from "@/lib/format";
import type { CatalogService } from "@/services/poojaKatha";

const FALLBACK_IMAGE = "/images/f1.png";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

type Props = {
  service: CatalogService;
  index: number;
};

export default function PoojaKathaCard({ service, index }: Props) {
  const duration = formatDuration(service.duration);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#741010]/10 bg-white shadow-[0_6px_28px_rgba(74,17,17,0.045)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C79A4A]/60 hover:shadow-[0_20px_45px_rgba(74,17,17,0.11)]">
      <div className="relative aspect-[5/3] overflow-hidden bg-[#F8EEDF]">
        <Image
          src={service.image || FALLBACK_IMAGE}
          alt={service.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#351010]/55 via-transparent to-[#351010]/10" />

        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#741010] shadow-sm backdrop-blur-md sm:text-xs">
            <Sparkles size={12} className="shrink-0 text-[#A47732]" />
            {service.categoryName}
          </span>
        </div>

        <span className="absolute bottom-3 right-4 text-4xl font-bold tracking-tight text-white/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold leading-snug text-[#4B0808] transition-colors group-hover:text-[#741010]">
          {service.name}
        </h3>

        {duration && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#81706A]">
            <Clock3 size={14} />
            {duration}
          </p>
        )}

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-[#6B5A55]">
          {service.description ||
            "A traditional ceremony arranged with an experienced Pandit."}
        </p>

        <div className="mt-5 border-t border-[#741010]/10 pt-5">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#81706A]">
            {service.pricingType === "STARTING_FROM"
              ? "Starting from"
              : "Price"}
          </span>
          <span className="mt-1 block text-2xl font-bold tracking-tight text-[#741010]">
            {formatPrice(service.price)}
          </span>
        </div>

        <Link
          href={`/checkout/service/${service.slug}`}
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-bold text-white shadow-sm shadow-[#741010]/10 transition-all duration-300 hover:bg-[#5B0808] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A4A] focus-visible:ring-offset-2"
        >
          Book This Service
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#741010] via-[#A47732] to-[#C79A4A] transition-transform duration-300 group-hover:scale-x-100" />
    </article>
  );
}
