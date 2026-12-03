"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Banner = {
  id: string;
  title: string;
  description: string | null;
  image: string;
  buttonText: string | null;
  buttonLink: string | null;
};

const SHOW_DELAY_MS = 1500;

async function fetchBanner(signal: AbortSignal): Promise<Banner | null> {
  const res = await fetch("/api/v1/banner", {
    signal,
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data: { banner: Banner | null } = await res.json();

  return data.banner;
}

export function BannerModal() {
  const [banner, setBanner] = useState<Banner | null>(null);
  const [delayPassed, setDelayPassed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Fetch banner and start display timer.
  useEffect(() => {
    const controller = new AbortController();

    const timer = window.setTimeout(() => {
      setDelayPassed(true);
    }, SHOW_DELAY_MS);

    fetchBanner(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setBanner(result);
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Failed to fetch banner:", error);
        }
      });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const isOpen = delayPassed && !!banner && !dismissed;

  // Handle Escape and prevent background scrolling.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDismissed(true);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen || !banner) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          setDismissed(true);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="banner-modal-title"
        className="animate-in fade-in zoom-in-95 relative w-full max-w-2xl overflow-hidden rounded-2xl bg-background shadow-2xl duration-300"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close banner"
          autoFocus
          className="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
        >
          <X className="size-5" />
        </button>

        {/* Banner image */}
        <div className="relative w-full h-[90vh] max-w-6xl overflow-hidden rounded-2xl bg-background shadow-2xl">
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 672px"
            className="object-cover"
          />

          {/* Image overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

          {/* Banner content */}
          <div className="absolute inset-x-0 bottom-0 z-10 space-y-3 p-5 text-center sm:p-8">
            <h2
              id="banner-modal-title"
              className="text-2xl font-bold leading-tight text-white sm:text-3xl"
            >
              {banner.title}
            </h2>

            {banner.description && (
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                {banner.description}
              </p>
            )}

            {banner.buttonText && banner.buttonLink && (
              <Button size="lg" className="mt-2 w-full sm:w-auto">
                <Link
                  href={banner.buttonLink}
                  onClick={() => setDismissed(true)}
                  className="flex items-center justify-center"
                >
                  {banner.buttonText}
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
