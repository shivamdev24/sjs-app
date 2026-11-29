"use client"


import Image from "next/image";
import { ArrowRight, Check, MessageCircle, Moon, Play, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Reveal } from "./reveal";
import { VanishingCarousel } from "./ui/vanishing-carousel";

import { Button } from "./ui/button";
import GoldButton, { OutlineButton } from "./PageComponent/Button";
import { AnimatePresence, motion } from "framer-motion";
function AstrologyWatermark() {
  return (
    <svg
      className="
        pointer-events-none
        absolute
        -left-[50vw]
        inset-y-0
        h-full
        w-full
        text-[#f5c65f]
        opacity-[0.08]
        animate-spin
        [animation-duration:120s]
      "
      viewBox="0 0 900 620"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="450" cy="300" r="245" stroke="currentColor" strokeWidth="2" />

      <circle
        cx="450"
        cy="300"
        r="190"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <circle
        cx="450"
        cy="300"
        r="115"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;

        const x = 450 + Math.cos(a) * 245;
        const y = 300 + Math.sin(a) * 245;

        const x2 = 450 - Math.cos(a) * 245;
        const y2 = 300 - Math.sin(a) * 245;

        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1"
          />
        );
      })}

      <path
        d="M450 55 525 300 450 545 375 300Z"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M205 300 450 225 695 300 450 375Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}


const images = [
  {
    src: "/images/h1.jpg",
    alt: "BMW front view",
  },
  {
    src: "/images/h2.jpg",
    alt: "BMW side view",
  },
  {
    src: "/images/h3.jpg",
    alt: "BMW interior",
  },
  {
    src: "/images/guru.png",
    alt: "BMW interior",
  },
  {
    src: "/images/owner.png",
    alt: "BMW interior",
  },
];



export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative isolate overflow-hidden border-b border-[#e8e2d6] bg-[#f7f5ef]"
      >
      
        <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#ead9a4]/35 blur-3xl" />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/images/herobgvideo.mp4" type="video/mp4" />
        </video>

        {/* Video overlay */}
        <div className="absolute inset-0 bg-black/60" />
        <Container className="relative grid min-h-[620px] items-center gap-12 py-14 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
          <div className="relative z-10">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#dfd1aa] bg-[#f3eddb] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.15em] text-[#87651b]">
                <Sparkles size={12} /> Your journey, written in the stars
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] tracking-tight text-[#e7e6e6] sm:text-5xl lg:text-6xl">
                Find clarity in your{" "}
                <span className="italic text-[#f9b005]">celestial story.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-sm leading-7 text-[#c0bfbd] sm:text-base">
                Thoughtful Vedic astrology, personalized birth-chart readings,
                and time-honored wisdom to help you explore life’s questions
                with greater perspective.
              </p>
            </Reveal>
            <Reveal delay={0.23}>
              <div className="mt-8 flex flex-wrap gap-3">
                <GoldButton
                  onClick={() =>
                    document
                      .querySelector("#kundli")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore your chart <ArrowRight size={16} />
                </GoldButton>
                <OutlineButton href="#services">
                  <Play size={14} /> Explore services
                </OutlineButton>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#e5dece] pt-6 text-xs text-[#777264]">
                <span className="flex items-center gap-2">
                  <span className="flex -space-x-2">
                    {["A", "S", "M"].map((x) => (
                      <span
                        key={x}
                        className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f7f5ef] bg-[#e8dfca] text-[9px] font-semibold text-[#77633a]"
                      >
                        {x}
                      </span>
                    ))}
                  </span>{" "}
                  Trusted by curious seekers
                </span>
                <span className="flex items-center gap-1.5 text-[#a17b25]">
                  <Star size={13} fill="currentColor" /> 4.9/5{" "}
                  <span className="text-[#777264]">client satisfaction</span>
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="relative">
            <div className="relative mx-auto max-w-[540px]">
              <div className="absolute -inset-3 rounded-[2rem] border border-[#d9c89c]" />
              <div className="relative aspect-[3/3] overflow-hidden rounded-[1.6rem] bg-[#e9e1cf]">
                {/* <Image
                src={photo("photo-1519681393784-d120267933ba", 1200)}
                alt="Starry night sky over a mountain landscape"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              /> */}

                <VanishingCarousel images={images} interval={3500} className="" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1a15]/75 via-transparent to-[#1c1a15]/5" />
                {/* <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                  <p className="text-[10px] uppercase tracking-[.2em] text-[#f0d477]">
                    A moment for perspective
                  </p>
                  <p className="mt-2 max-w-sm font-display text-2xl leading-tight sm:text-3xl">
                    The stars offer a map. Your choices shape the journey.
                  </p>
                </div> */}
              </div>
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-2 top-1 rounded-xl border border-[#e8e2d6] bg-[#fffdf8]/95 p-3 shadow-xl sm:-left-10 sm:p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-[#f3eddb] p-2 text-[#a17b25]">
                    <Moon size={19} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-[#9b7725]">
                      Lunar note
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#29271f]">
                      Pause, reflect, realign
                    </p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-2 -bottom-6 rounded-xl p-3 shadow-xl   sm:p-4"
              >

              <div className=" flex items-center gap-3 rounded-xl border border-[#e8e2d6] bg-[#fffdf8] p-3 shadow-xl sm:right-8 sm:p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2e5b9] text-[#98721e]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold">Personalized guidance</p>
                  <p className="mt-1 text-[10px] text-[#777264]">
                    Rooted in tradition, made for you
                  </p>
                </div>
              </div>
              </motion.div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}



function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}









