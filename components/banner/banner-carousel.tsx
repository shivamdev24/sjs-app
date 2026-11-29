"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Banner = {
  id: string;
  title: string;
  description: string | null;
  image: string;
  buttonText: string | null;
  buttonLink: string | null;
};

type Props = {
  banners: Banner[];
};

export default function BannerCarousel({ banners }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        current === banners.length - 1 ? 0 : current + 1,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [banners.length]);

  if (!banners.length) {
    return null;
  }

  const banner = banners[activeIndex];

  function previous() {
    setActiveIndex((current) =>
      current === 0 ? banners.length - 1 : current - 1,
    );
  }

  function next() {
    setActiveIndex((current) =>
      current === banners.length - 1 ? 0 : current + 1,
    );
  }

  return (
    <section
      aria-label="Website banners"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="relative min-h-[380px] w-full md:min-h-[520px]">
        <Image
          key={banner.id}
          src={banner.image}
          alt={banner.title}
          fill
          priority={activeIndex === 0}
          sizes="100vw"
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        {/* Banner content */}
        <div className="relative z-10 flex min-h-[380px] items-center md:min-h-[520px]">
          <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-12">
            <div className="max-w-2xl space-y-5 text-white">
              <h1 className="text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">
                {banner.title}
              </h1>

              {banner.description && (
                <p className="max-w-xl text-base text-white/85 md:text-lg">
                  {banner.description}
                </p>
              )}

              {banner.buttonText && banner.buttonLink && (
                <Button size="lg" className="mt-4">
                  <Link href={banner.buttonLink}>{banner.buttonText}</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {banners.length > 1 && (
        <>
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label="Previous banner"
            onClick={previous}
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label="Next banner"
            onClick={next}
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {banners.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to banner ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
