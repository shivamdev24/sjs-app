// import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
// import { Reveal } from "./reveal";
// import Link from "next/link";

// export default function PromoBanner() {
//   return (
//     <section className="section-shell py-16   px-5 lg:px-8">
//       <div className="group relative bg-[#571602] overflow-hidden rounded-[42px]  p-6 text-black shadow-[0_20px_60px_rgba(120,20,10,0.18)] sm:p-8 lg:p-10 max-w-7xl mx-auto">
//         {/* <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#8f0909] via-[#a80707] to-[#c52a12] p-6 text-white shadow-[0_20px_60px_rgba(120,20,10,0.18)] sm:p-8 lg:p-10 max-w-7xl mx-auto"> */}
//         {/* Background decoration */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           {/* Large circle */}
//           <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[28px] border-white/5 transition-transform duration-700 group-hover:scale-110" />

//           <div className="absolute -right-5 -top-20 h-52 w-52 rounded-full border border-[#ffd88b]/20" />

//           {/* Astrology mandala */}
//           <div className="absolute -bottom-32 right-[18%] h-72 w-72 rounded-full border border-[#ffd88b]/10">
//             <div className="absolute inset-8 rounded-full border border-[#ffd88b]/10" />
//             <div className="absolute inset-20 rounded-full border border-white/10" />
//           </div>

//           {/* Glow */}
//           <div className="absolute -left-20 bottom-[-100px] h-64 w-64 rounded-full bg-[#ffd88b]/10 blur-[80px]" />

//           {/* Stars */}
//           <Sparkles className="absolute right-[35%] top-8 h-5 w-5 text-[#ffd88b]/40" />
//           <Sparkles className="absolute bottom-8 right-10 h-4 w-4 text-[#ffd88b]/30" />
//           <span className="absolute left-[45%] top-8 text-[#ffd88b]/30">✦</span>
//         </div>

//         <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
//           {/* Content */}
//           <div className="max-w-2xl">
//             <Reveal direction="up" delay={0}>
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#ffd88b]/30 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#ffd88b] backdrop-blur-sm">
//                 <BookOpen size={14} />
//                 Spiritual Knowledge
//               </div>
//             </Reveal>
//             <Reveal direction="up" delay={0.1}>
//               <h2 className="mt-4 text-2xl font-bold text-white leading-tight sm:text-3xl lg:text-4xl">
//                 Explore the Wisdom of
//                 <span className="block text-[#ffd88b]">
//                   Astrology & Sanatan Tradition
//                 </span>
//               </h2>
//             </Reveal>
//             <Reveal direction="up" delay={0.2}>
//               <p className="mt-4 max-w-xl text-sm leading-6 text-white">
//                 Discover useful insights about Vedic astrology, spiritual
//                 traditions and classical wisdom — explained in a simple and
//                 practical way.
//               </p>
//             </Reveal>

//             {/* Small highlights */}
//             <div className="mt-5 flex flex-wrap gap-3 text-[10px] font-medium  text-white">
//               <Reveal direction="up" delay={0.3}>
//                 <span className="rounded-full bg-[#a80707]/50 px-3 py-1.5">
//                   Vedic Astrology
//                 </span>
//               </Reveal>

//               <Reveal direction="up" delay={0.4}>
//                 <span className="rounded-full bg-[#a80707]/50 px-3 py-1.5">
//                   Sanatan Wisdom
//                 </span>
//               </Reveal>
//               <Reveal direction="up" delay={0.5}>
//                 <span className="rounded-full bg-[#a80707]/50 px-3 py-1.5">
//                   Spiritual Guidance
//                 </span>
//               </Reveal>
//             </div>
//           </div>

//           {/* CTA */}
//           <Link
//             href="/contact"
//             className="group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-xs font-bold text-[#a80707] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-fit"
//           >
//             Read Our Articles
//             <ArrowRight
//               size={15}
//               className="transition-transform duration-300 group-hover/btn:translate-x-1"
//             />
//           </Link>
//         </div>

//         {/* Bottom accent */}
//         <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ffd88b] transition-all duration-700 group-hover:w-full" />
//       </div>
//     </section>
//   );
// }

import {
  ArrowRight,
  BookOpen,
  Flame,
  ScrollText,
  Sparkles,
  Star,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "./reveal";

const topics = [
  {
    icon: Star,
    title: "Vedic Astrology",
    description:
      "Understand how planetary positions shape timing, strengths, and life decisions.",
  },
  {
    icon: ScrollText,
    title: "Sanatan Wisdom",
    description:
      "Classical texts and traditions explained in clear, everyday language.",
  },
  {
    icon: Flame,
    title: "Spiritual Guidance",
    description:
      "Practical reflections on devotion, discipline, and inner peace.",
  },
];

export default function PromoBanner() {
  return (
    <section className="section-shell px-5 py-16 lg:px-8">
      <div className="group relative mx-auto max-w-7xl overflow-hidden rounded-[42px] bg-[#571602] p-6 text-white shadow-[0_20px_60px_rgba(120,20,10,0.18)] sm:p-10 lg:p-14">
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-24 -top-24 size-72 rounded-full bg-[#a80707]/40 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 size-80 rounded-full bg-[#ffd88b]/10 blur-3xl" />
          <div className="absolute -right-16 -top-16 size-64 rounded-full border-[24px] border-white/5 transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute -bottom-24 -right-24 size-96 rounded-full border border-dashed border-[#ffd88b]/15 motion-safe:animate-[spin_90s_linear_infinite]" />
          <Sparkles className="absolute right-[42%] top-10 size-5 text-[#ffd88b]/40" />
          <Sparkles className="absolute bottom-10 left-[46%] size-4 text-[#ffd88b]/30" />
        </div>

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Message and CTA */}
          <div>
            <Reveal direction="up" delay={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd88b]/30 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#ffd88b] backdrop-blur-sm">
                <BookOpen size={14} aria-hidden="true" />
                Spiritual Knowledge
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Explore the Wisdom of
                <span className="mt-1 block text-[#ffd88b]">
                  Astrology &amp; Sanatan Tradition
                </span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/85">
                Discover useful insights about Vedic astrology, spiritual
                traditions and classical wisdom, explained in a simple and
                practical way.
              </p>
            </Reveal>
          </div>

          {/* Topic panel */}
          <div className="space-y-3 rounded-3xl border border-[#ffd88b]/20 bg-white/5 p-4 backdrop-blur-sm sm:p-5">
            <p className="px-2 pt-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#ffd88b]/80">
              Topics you will explore
            </p>

            {topics.map((topic, index) => (
              <Reveal
                key={topic.title}
                direction="up"
                delay={0.3 + index * 0.1}
              >
                <div className="flex items-start gap-4 rounded-2xl bg-[#a80707]/40 p-4 transition-colors duration-300 hover:bg-[#a80707]/60">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#ffd88b] text-[#571602]">
                    <topic.icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{topic.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/75">
                      {topic.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom accent line that grows on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#ffd88b] transition-transform duration-700 group-hover:scale-x-100"
        />
      </div>
    </section>
  );
}
