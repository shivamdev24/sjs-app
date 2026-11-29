import Image from "next/image";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";

import AstrologyDecor from "./ui/AstrologyDecor";
import { Reveal } from "./reveal";
import {
  debugFeaturedServices,
  listFeaturedServices,
} from "@/services/Service";
import Link from "next/link";

const fallbackImages = ["/images/f1.png", "/images/f2.png", "/images/f3.png"];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default async function FeaturedServices() {
  const services = await listFeaturedServices();

  console.log("FEATURED SERVICES:", services);

  if (!services.length) return null;

  return (
    <section
      id="featured-services"
      className="relative isolate overflow-hidden bg-[#FFFAF5] py-16 sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#741010 1px, transparent 1px), linear-gradient(90deg, #741010 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#C79A4A]/10 blur-[100px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#741010]/[0.07] blur-[110px]" />

        <div className="absolute -right-44 top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 rounded-full border border-[#741010]/[0.07] lg:block">
          <div className="absolute inset-8 rounded-full border border-[#C79A4A]/15" />
          <div className="absolute inset-20 rounded-full border border-[#741010]/[0.05]" />
        </div>
      </div>

      <AstrologyDecor variant="services" />

      <div className="section-shell relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal direction="up" delay={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C79A4A]/40 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#741010] shadow-sm sm:text-xs">
              <Sparkles size={14} className="text-[#A47732]" />
              Featured Services
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#4B0808] sm:text-4xl lg:text-5xl">
              Guidance for Life&apos;s
              <span className="mt-1 block text-[#8A641F]">
                Important Questions
              </span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#5F4C48] sm:text-base">
              Discover our featured astrology consultations, combining
              traditional Vedic practices with personalized guidance for the
              questions that matter to you.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.25}>
            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C79A4A]/60" />
              <Sparkles size={15} className="text-[#C79A4A]" />
              <span className="h-px w-10 bg-[#C79A4A]/60" />
            </div>
          </Reveal>
        </div>

        {/* Service cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {services.map((service, index) => (
            <Reveal direction="up" key={service.id} delay={index * 0.12}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#741010]/10 bg-white shadow-[0_6px_28px_rgba(74,17,17,0.045)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C79A4A]/60 hover:shadow-[0_20px_45px_rgba(74,17,17,0.11)]">
                {/* Service image */}
                <div className="relative aspect-[5/3] overflow-hidden bg-[#F8EEDF]">
                  <Image
                    src={service.image || fallbackImages[index]}
                    alt={service.name}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#351010]/55 via-transparent to-[#351010]/10" />

                  <div className="absolute left-4 top-4">
                    <span className="inline-flex max-w-[calc(100%-0rem)] items-center gap-1.5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#741010] shadow-sm backdrop-blur-md sm:text-xs">
                      <Sparkles size={12} className="shrink-0 text-[#A47732]" />
                      <span className="">{service.category.name}</span>
                    </span>
                  </div>

                  <span className="absolute bottom-3 right-4 text-4xl font-bold tracking-tight text-white/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Service details */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold leading-snug text-[#4B0808] transition-colors group-hover:text-[#741010]">
                    {service.name}
                  </h3>

                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-[#6B5A55]">
                    {service.description ||
                      "Get personalized guidance through an individual consultation."}
                  </p>

                  {/* Price */}
                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#741010]/10 pt-5">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#81706A]">
                        Consultation Fee
                      </span>

                      <span className="mt-1 block text-2xl font-bold tracking-tight text-[#741010]">
                        <div className="flex flex-wrap items-baseline gap-1">
                          {service.pricingType === "STARTING_FROM" && (
                            <span className="text-sm text-muted-foreground">
                              Starting from
                            </span>
                          )}

                          <span className="font-bold">
                            ₹{Number(service.price).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-[#C79A4A]/40 bg-[#FFF8ED] text-[#741010] transition-all duration-300 group-hover:border-[#741010] group-hover:bg-[#741010] group-hover:text-white"
                    >
                      <ArrowUpRight size={19} />
                    </div>
                  </div>

                  {/* Booking CTA */}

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

                {/* Bottom accent */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#741010] via-[#A47732] to-[#C79A4A] transition-transform duration-300 group-hover:scale-x-100" />
              </article>
            </Reveal>
          ))}
        </div>

        {/* Trust indicators */}
        <Reveal direction="up" delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2 text-sm text-[#5F4C48]">
              <CheckCircle2 size={17} className="shrink-0 text-[#8A641F]" />
              Personalized consultations
            </div>

            <span className="hidden size-1 rounded-full bg-[#C79A4A] sm:block" />

            <div className="flex items-center gap-2 text-sm text-[#5F4C48]">
              <CheckCircle2 size={17} className="shrink-0 text-[#8A641F]" />
              Traditional Vedic guidance
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
