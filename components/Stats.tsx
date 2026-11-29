"use client";

import { useEffect, useRef, useState } from "react";
import { Star, Users, Smile, Award } from "lucide-react";

const stats = [
  {
    value: 4.8,
    suffix: "/5",
    decimals: 1,
    label: "Rated Across All Platforms",
    icon: Star,
  },
  {
    value: 5.9,
    suffix: "M+",
    decimals: 1,
    label: "Followers Across Social Media",
    icon: Users,
  },
  {
    value: 50,
    suffix: "Lakhs +",
    decimals: 0,
    label: "Happy Customers",
    icon: Smile,
  },
  {
    value: 53,
    suffix: "+",
    decimals: 0,
    label: "Years of Legacy",
    icon: Award,
  },
];

function AnimatedNumber({
  value,
  decimals = 0,
  suffix = "",
  duration = 1800,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      {
        threshold: 0.4,
      },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Smooth ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(value * eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [started, value, duration]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <div className="w-full  bg-white">
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-white">
        <div
          className="
        grid
          grid-cols-2
          lg:grid-cols-4

        "
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="
                flex
                items-center
                gap-4
                px-5
                py-6
                sm:px-8
                lg:px-8
                xl:px-10
              "
              >
                {/* Icon */}
                <div
                  className="
                  flex
                  h-14
                  w-14
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#fff6e2]
                "
                >
                  <Icon
                    size={26}
                    strokeWidth={1.8}
                    className="text-[#8e6b1e]"
                  />
                </div>

                {/* Content */}
                <div className="min-w-0">
                  <div
                    className="
                    text-md
                    sm:text-xl
                    md:text-2xl
                    font-semibold
                    leading-none
                    tracking-tight
                    text-[#523903]
                  "
                  >
                    <AnimatedNumber
                      value={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </div>

                  <div
                    className="
                    mt-2
                    text-xs
                    font-medium
                    leading-tight
                    text-[#8d8582]

                  "
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
