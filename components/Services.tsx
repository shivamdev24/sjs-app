import {
  BriefcaseBusiness,
  Gem,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Home,
  MoonStar,
  Sparkles,
  Sun,
  UsersRound,
  WalletCards,
  Heart,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import AstrologyDecor from "./ui/AstrologyDecor";
import { Reveal } from "./reveal";
import Link from "next/link";

const items = [
  {
    title: "Marriage Astrology",
    desc: "Explore marriage prospects, compatibility, relationship patterns, and auspicious timings.",
    icon: Heart,
    tag: "Relationships",
  },
  {
    title: "Career & Job",
    desc: "Seek traditional astrological guidance for career choices, job changes, and professional growth.",
    icon: BriefcaseBusiness,
    tag: "Career",
  },
  {
    title: "Business Astrology",
    desc: "Explore business opportunities, partnerships, and important professional decisions.",
    icon: WalletCards,
    tag: "Business",
  },
  {
    title: "Child & Family",
    desc: "Receive personalized guidance for family matters, relationships, and important life transitions.",
    icon: HeartHandshake,
    tag: "Family",
  },
  {
    title: "Education Astrology",
    desc: "Explore educational paths, study goals, and career direction through traditional astrology.",
    icon: GraduationCap,
    tag: "Education",
  },
  {
    title: "House & Griha Pravesh",
    desc: "Get guidance on housewarming ceremonies, auspicious dates, and traditional Vastu principles.",
    icon: Home,
    tag: "Home & Vastu",
  },
  {
    title: "Health Astrology",
    desc: "Understand traditional astrological perspectives on wellbeing. This is not a substitute for medical care.",
    icon: Sun,
    tag: "Wellbeing",
  },
  {
    title: "Puja & Rituals",
    desc: "Discover traditional pujas, mantra recitations, and Vedic rituals suited to your requirements.",
    icon: HandHeart,
    tag: "Spirituality",
  },
  {
    title: "Gemstone Consultation",
    desc: "Explore traditional gemstone recommendations, selection, and customary wearing practices.",
    icon: Gem,
    tag: "Gemstones",
  },
  {
    title: "Muhurat Consultation",
    desc: "Find traditionally auspicious timings for ceremonies, new beginnings, and important occasions.",
    icon: MoonStar,
    tag: "Auspicious Timing",
  },
  {
    title: "Vastu Consultation",
    desc: "Explore traditional Vastu principles for residential, workplace, and business environments.",
    icon: Sparkles,
    tag: "Vastu",
  },
  {
    title: "Personal Consultation",
    desc: "Discuss your questions and circumstances in a one-to-one astrology consultation.",
    icon: UsersRound,
    tag: "Personal Guidance",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-[#FFFAF5] py-16 sm:py-20 lg:py-24"
    >
      {/* Background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#741010 1px, transparent 1px), linear-gradient(90deg, #741010 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#C79A4A]/10 blur-[100px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#741010]/[0.07] blur-[110px]" />
      </div>

      <AstrologyDecor variant="services" />

      <div className="section-shell relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section heading */}
        <Reveal direction="up" delay={0.05}>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C79A4A]/40 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#741010] shadow-sm sm:text-xs">
              <Sparkles size={14} className="text-[#A47732]" />
              Traditional Wisdom, Personal Guidance
            </div>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#4B0808] sm:text-4xl lg:text-5xl">
              Vedic Astrology Services
              <span className="mt-1 block text-[#8A641F]">
                for Every Stage of Life
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#5F4C48] sm:text-base">
              From relationships and career decisions to muhurat, Vastu, and
              spiritual rituals, explore personalized consultations rooted in
              traditional Vedic practices.
            </p>

            <div className="mx-auto mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C79A4A]/60" />
              <Sparkles size={15} className="text-[#C79A4A]" />
              <span className="h-px w-10 bg-[#C79A4A]/60" />
            </div>
          </div>
        </Reveal>

        {/* Services summary */}
        <Reveal direction="up" delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-[#741010]/10 bg-white/70 px-5 py-4 shadow-sm backdrop-blur-sm sm:gap-x-10">
            <div className="flex items-center gap-2 text-sm text-[#5F4C48]">
              <CheckCircle2 size={17} className="shrink-0 text-[#8A641F]" />
              <span>Personalized guidance</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#5F4C48]">
              <CheckCircle2 size={17} className="shrink-0 text-[#8A641F]" />
              <span>Traditional Vedic practices</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#5F4C48]">
              <CheckCircle2 size={17} className="shrink-0 text-[#8A641F]" />
              <span>One-to-one consultation</span>
            </div>
          </div>
        </Reveal>

        {/* Service cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                direction="up"
                delay={(index % 4) * 0.06}
              >
                <a
                  href="#contact"
                  aria-label={`Learn more about ${item.title}`}
                  className="inline-flex min-h-11 group items-center gap-2 text-sm font-semibold text-[#741010] transition-colors hover:text-[#8A641F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A4A] focus-visible:ring-offset-4"
                >
                  <article className=" relative flex h-full min-h-[250px] flex-col overflow-hidden rounded-3xl border border-[#741010]/10 bg-white/90 p-5 shadow-[0_4px_20px_rgba(74,17,17,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C79A4A]/60 hover:bg-white hover:shadow-[0_16px_36px_rgba(74,17,17,0.09)] sm:p-6">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C79A4A]/25 bg-gradient-to-br from-[#FFF8ED] to-[#F9EBDD] text-[#741010] transition-all duration-300 group-hover:border-[#741010]/10  group-hover:text-accent">
                        <Icon size={26} strokeWidth={1.7} />
                      </div>

                      <span className="pt-1 text-xs font-semibold tracking-[0.16em] text-[#741010]/25 transition-colors group-hover:text-[#8A641F]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Category */}
                    <div className="mt-5">
                      <span className="inline-flex rounded-full bg-[#FFF8ED] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#8A641F]">
                        {item.tag}
                      </span>

                      <h3 className="mt-3 text-lg font-bold leading-snug text-[#4B0808] transition-colors group-hover:text-[#741010]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#6B5A55]">
                        {item.desc}
                      </p>
                    </div>

                    {/* Bottom accent */}
                    <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#741010] via-[#A47732] to-[#C79A4A] transition-transform duration-300 group-hover:scale-x-100" />
                  </article>
                </a>
              </Reveal>
            );
          })}
        </div>

        {/* Consultation CTA */}
        <Reveal direction="up" delay={0.15}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-[#C79A4A]/30 bg-gradient-to-br from-[#FFF8ED] via-white to-[#F9EBDD] px-6 py-8 text-center shadow-sm sm:mt-16 sm:px-10 sm:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-[#C79A4A]/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-9 h-32 w-32 rounded-full border border-[#741010]/10"
            />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C79A4A]/30 bg-white text-[#741010] shadow-sm">
                <MoonStar size={23} strokeWidth={1.7} />
              </div>

              <h3 className="mt-4 text-xl font-bold text-[#4B0808] sm:text-2xl">
                Looking for the Right Guidance?
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#5F4C48] sm:text-base">
                Tell us what you need help with, and we can help you explore the
                consultation that best fits your questions.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#741010] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#741010]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5B0808] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A4A] focus-visible:ring-offset-2"
              >
                <Sparkles size={16} />
                Talk to an Astrologer
                <ArrowUpRight size={16} />
              </Link>

              <p className="mt-4 text-xs text-[#6B5A55]">
                Personal attention • Traditional insight • Clear guidance
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
