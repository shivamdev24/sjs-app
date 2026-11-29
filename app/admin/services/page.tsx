import Link from "next/link";

import { listServices } from "@/services/Service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DeleteServiceButton from "./DeleteServiceButton";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";

export default async function ServicesPage() {
  const result = await listServices({
    page: 1,
    pageSize: 100,
  });
  console.log("result of service cards:", result);
  const services = result.items;

  const activeCount = services.filter((service) => service.isActive).length;
  const inactiveCount = services.length - activeCount;

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Services</h1>
          <p className="text-sm text-muted-foreground">
            Manage your business services and pricing.
          </p>
        </div>

        <Button>
          <Link href="/admin/services/create">Add Service</Link>
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Services
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{result.total}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Services
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{activeCount}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Inactive Services
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{inactiveCount}</p>
          </CardContent>
        </Card>
      </div>

      {/* Services */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">All Services</h2>
          <p className="text-sm text-muted-foreground">
            {services.length} services
          </p>
        </div>

        {/* Featured service cards */}
        {services.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {services.map((service, index) => (
              <Reveal direction="up" key={service.id} delay={index * 0.12}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#741010]/10 bg-white shadow-[0_6px_28px_rgba(74,17,17,0.045)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C79A4A]/60 hover:shadow-[0_20px_45px_rgba(74,17,17,0.11)]">
                  {/* Image */}
                  <div className="relative aspect-[5/3] overflow-hidden bg-[#F8EEDF]">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#741010]/60">
                        Service Image
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#351010]/55 via-transparent to-[#351010]/10" />

                    {/* Category */}
                    <div className="absolute left-4 top-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#741010] shadow-sm backdrop-blur-md sm:text-xs">
                        <Sparkles size={12} className="text-[#A47732]" />
                        {service.category.name}
                      </span>
                    </div>

                    {/* Number */}
                    <span className="absolute bottom-3 right-4 text-4xl font-bold tracking-tight text-white/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-bold leading-snug text-[#4B0808] transition-colors group-hover:text-[#741010]">
                      {service.name}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-6 text-[#6B5A55]">
                      {service.description ||
                        "Get personalized guidance from our experts."}
                    </p>

                    {/* Price */}
                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#741010]/10 pt-5">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#81706A]">
                          Consultation
                        </span>

                        <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                          <span className="text-2xl font-bold tracking-tight text-[#741010]">
                            ₹{Number(service.price).toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs text-[#81706A]">
                            onwards
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Service Actions */}
                    <div className="mt-5 flex items-center gap-3">
                      <Link
                        href={`/admin/services/${service.id}/edit`}
                        aria-label={`Edit ${service.name}`}
                        className="group inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#741010] px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#5B0808] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A4A] focus-visible:ring-offset-2"
                      >
                        Edit Service
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>

                      <DeleteServiceButton
                        serviceId={service.id}
                        serviceName={service.name}
                      />
                    </div>
                  </div>

                  {/* Bottom accent */}
                  <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#741010] via-[#A47732] to-[#C79A4A] transition-transform duration-300 group-hover:scale-x-100" />
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function isValidImageUrl(value: string | null | undefined): boolean {
  if (!value || value === "[object File]") return false;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
