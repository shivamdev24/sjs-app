"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface CarouselImage {
  src: string;
  alt?: string;
}

interface VanishingCarouselProps {
  images: CarouselImage[];
  interval?: number;
  className?: string;
  imageClassName?: string;
  showIndicators?: boolean;
  pauseOnHover?: boolean;
}

export function VanishingCarousel({
  images,
  interval = 4000,
  className,
  imageClassName,
  showIndicators = true,
  pauseOnHover = true,
}: VanishingCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (images.length <= 1) return;
    if (pauseOnHover && hovered) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval, hovered, pauseOnHover]);

  if (!images.length) return null;

  return (
    <div
      className={cn("relative aspect-square w-full overflow-hidden", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(12px)",
          }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            scale: 0.94,
            filter: "blur(10px)",
          }}
          transition={{
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src={images[current].src}
            alt={images[current].alt ?? `Slide ${current + 1}`}
            fill
            quality={90}
            priority={current === 0}
            sizes="(max-width: 768px) 100vw, 400px"
            className={cn("object-cover aspect-square", imageClassName)}
          />
        </motion.div>
      </AnimatePresence>

      {showIndicators && images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show image ${index + 1}`}
              onClick={() => setCurrent(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === current
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/50 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
