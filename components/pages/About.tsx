"use client";

import React from "react";
import Link from "next/link";
import {
  MessageCircle,
  MapPin,
  Sun,
  BookOpen,
  Globe,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Star,
  HeartHandshake,
  Compass,
  Flower2,
  Users,
  ScrollText,
  BriefcaseBusiness,
  Gem,
  GraduationCap,
  HandHeart,
  Home,
  MoonStar,
  UsersRound,
  WalletCards,
  Heart,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Services from "../Services";
import { Reveal } from "../reveal";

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

const principles = [
  {
    icon: BookOpen,
    title: "Scriptural Foundation",
    description:
      "Our approach draws on classical Jyotisha traditions and established interpretive principles.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Guidance",
    description:
      "Clear service information, understandable processes, and honest communication at every step.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Attention",
    description:
      "Thoughtful conversations that respect individual circumstances, family traditions, and privacy.",
  },
  {
    icon: Globe,
    title: "Accessible Worldwide",
    description:
      "Connect with our services remotely, subject to availability and the requirements of each ceremony.",
  },
];

const journey = [
  {
    step: "01",
    title: "Choose Your Service",
    description: "Explore our astrology, Kundali, pooja, and katha offerings.",
    icon: ScrollText,
  },
  {
    step: "02",
    title: "Share Your Details",
    description: "Provide the information needed for your selected service.",
    icon: Users,
  },
  {
    step: "03",
    title: "Discuss Requirements",
    description:
      "Clarify timings, ceremony arrangements, and any special requests.",
    icon: MessageCircle,
  },
  {
    step: "04",
    title: "Begin Your Journey",
    description:
      "Proceed with the agreed service and receive the relevant next steps.",
    icon: Sparkles,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-800 shadow-sm">
        <Sparkles className="h-3.5 w-3.5" />
        {eyebrow}
      </div>

      <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#600d0d] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
        {description}
      </p>
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FCFAF6] font-sans text-gray-800">
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#8f1717 1px, transparent 1px), linear-gradient(90deg, #8f1717 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-orange-300/20 blur-[110px]" />
          <div className="absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-red-200/20 blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-amber-200/20 blur-[90px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="relative z-10">
            <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-2.5 text-[10px] font-bold tracking-[0.13em] text-[#8a3b12] shadow-sm backdrop-blur sm:text-xs sm:tracking-[0.17em]">
              <Sun className="h-4 w-4 shrink-0 text-orange-600" />
              SHRI GANESHAY NAMAH
              <span className="text-orange-300">•</span>
              <span className="hidden sm:inline">VEDIC WISDOM & TRADITION</span>
              <span className="sm:hidden">VEDIC TRADITION</span>
            </div>

            <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-[1.13] tracking-tight text-[#600d0d] sm:text-5xl lg:text-[4.25rem]">
              Ancient Wisdom.
              <span className="mt-2 block italic text-orange-800">
                Meaningful Guidance.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg sm:leading-9">
              At{" "}
              <span className="font-semibold text-[#600d0d]">
                Sanskar Jyotish Sagar
              </span>
              , we bring traditional Vedic astrology, Kundali services, and
              sacred Hindu ceremonies closer to modern families through a
              thoughtful, accessible experience.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button className="h-14 rounded-full bg-[#600d0d] px-7 text-base text-white shadow-lg shadow-red-950/10 transition-all hover:-translate-y-0.5 hover:bg-[#4a0a0a] hover:shadow-xl">
                <Link href="/kundali" className="flex items-center">
                  Generate Your Kundali
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                className="h-14 rounded-full border-orange-200 bg-white/80 px-7 text-base text-[#600d0d] transition-all hover:border-orange-300 hover:bg-orange-50"
              >
                <Link href="/pooja-katha" className="flex items-center">
                  <Flower2 className="mr-2 h-4 w-4" />
                  Explore Pooja & Katha
                </Link>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-orange-200/70 pt-7 sm:grid-cols-3 sm:gap-5">
              {[
                {
                  icon: BookOpen,
                  title: "Vedic Traditions",
                  text: "Rooted in classical knowledge",
                },
                {
                  icon: ShieldCheck,
                  title: "Personal Guidance",
                  text: "A thoughtful approach",
                },
                {
                  icon: Globe,
                  title: "Digital Access",
                  text: "Connect from anywhere",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-white text-orange-700 shadow-sm">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-br from-orange-200/60 via-transparent to-red-200/60 blur-2xl" />

            <div className="relative rounded-[32px] border border-white bg-white p-2.5 shadow-2xl shadow-red-950/10 sm:rounded-[40px] sm:p-3">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[25px] sm:rounded-[30px]">
                <Image
                  width={1200}
                  height={1200}
                  src="https://images.unsplash.com/photo-1548054238-3ad2739292c1?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                  alt="Traditional Hindu worship and sacred offerings"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#260707]/90 via-[#260707]/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md">
                    <Star className="h-3.5 w-3.5 fill-orange-300 text-orange-300" />
                    Rooted in Sanatan Tradition
                  </div>

                  <h2 className="font-serif text-2xl leading-tight sm:text-3xl">
                    Tradition that guides.
                    <span className="block italic text-orange-200">
                      Wisdom that connects.
                    </span>
                  </h2>

                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
                    Explore astrology, spiritual practices, and rituals through
                    one accessible platform.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-2 flex max-w-[260px] items-center gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-xl sm:-left-7 sm:gap-4 sm:p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-[#8a3510]">
                <Flower2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#600d0d]">
                  Sacred Services
                </p>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Pooja, Katha & Vedic Guidance
                </p>
              </div>
            </div>

            <div className="absolute -right-1 top-7 hidden items-center gap-2 rounded-2xl border border-orange-100 bg-white/95 px-4 py-3 text-xs font-semibold text-[#600d0d] shadow-xl backdrop-blur sm:flex sm:-right-5">
              <Sun className="h-5 w-5 text-orange-600" />A Tradition of Devotion
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
      </section>

      {/* ABOUT US */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-[40px] border-l-2 border-t-2 border-orange-300/80 sm:-left-6 sm:-top-6" />

            <div className="relative overflow-hidden rounded-[28px] border-[7px] border-white shadow-xl sm:rounded-[36px] sm:border-[10px]">
              <Image
                width={1200}
                height={1200}
                src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Sacred Indian spiritual traditions"
                className="aspect-[4/4.3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#600d0d] text-white">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#600d0d]">
                      Our Purpose
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Connecting timeless Indian traditions with the needs of
                      today&apos;s families.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white px-4 py-3 shadow-lg sm:-right-5 sm:px-5">
              <MapPin className="h-5 w-5 text-orange-700" />
              <div>
                <p className="text-xs font-bold text-[#600d0d]">
                  Inspired by Tradition
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Rooted in Vedic Heritage
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 lg:pt-0">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
              <span className="h-px w-8 bg-orange-500" />
              Who We Are
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#600d0d] sm:text-4xl lg:text-5xl">
              Preserving Ancient Wisdom for a Modern World
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Sanskar Jyotish Sagar brings together the traditional study of
              Jyotisha, spiritual guidance, and Hindu religious ceremonies in
              one accessible place. Our aim is to help people explore their
              traditions with greater clarity and confidence.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
              From birth-chart services and marriage compatibility to poojas,
              havans, and devotional kathas, we strive to make the process
              easier to understand, arrange, and experience.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Traditional approaches explained in accessible language",
                "Service details and arrangements communicated clearly",
                "Respect for individual traditions and family requirements",
                "Digital access for devotees in different locations",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-700" />
                  <p className="text-sm leading-6 text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <Button className="mt-9 h-12 rounded-full bg-[#600d0d] px-6 text-white hover:bg-[#4a0a0a]">
              <Link href="/pooja-katha" className="flex items-center">
                Explore Our Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* OUR PRINCIPLES */}
      <section className="border-y border-orange-100 bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Our Principles"
            title="Tradition Guided by Care and Clarity"
            description="A meaningful spiritual experience begins with thoughtful guidance, respect for tradition, and a clear understanding of what each service offers."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
              <Card
                key={item.title}
                className="group h-full rounded-3xl border border-orange-100/80 bg-[#FCFAF6] shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-white hover:shadow-xl hover:shadow-orange-950/5"
              >
                <CardContent className="p-6 sm:p-7">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#600d0d] shadow-sm ring-1 ring-orange-100 transition-colors group-hover:bg-[#600d0d] group-hover:text-white">
                    <item.icon className="h-6 w-6" />
                  </div>

                  <p className="mb-3 text-xs font-bold tracking-[0.16em] text-orange-700">
                    PRINCIPLE 0{index + 1}
                  </p>

                  <h3 className="font-serif text-xl font-semibold text-[#600d0d]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F6EFE6] to-[#FCFAF6] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-36 top-20 h-80 w-80 rounded-full bg-orange-200/30 blur-[100px]" />
        <div className="pointer-events-none absolute -left-36 bottom-0 h-80 w-80 rounded-full bg-red-200/20 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* <SectionHeading
            eyebrow="Our Services"
            title="Explore Your Spiritual Journey"
            description="Discover services designed around traditional Vedic astrology, marriage-related guidance, sacred ceremonies, and personal consultations."
          /> */}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* {services.map((service) => (
              <Card
                key={service.number}
                className="group flex h-full flex-col overflow-hidden rounded-[26px]  bg-white  transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-950/10"
              >
                <div className="relative  -mt-2 m-2 rounded-[26px] overflow-hidden">
                  <Image
                    width={400}
                    height={400}
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full aspect-square w-full object-cover transition-transform duration-700 rounded-3xl group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#270707]/85 via-black/10 to-black/5" />

                  <div className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/25 px-3 py-1.5 text-[10px] font-bold tracking-[0.15em] text-white backdrop-blur-md">
                    {service.eyebrow}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-md">
                      <service.icon className="h-5 w-5" />
                    </div>

                    <span className="rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#600d0d]">
                      {service.tag}
                    </span>
                  </div>
                </div>

                <CardContent className="flex flex-1 flex-col p-6">
                  <div className=" flex items-center gap-2">
                    <span className="font-serif text-sm text-orange-600">
                      {service.number}
                    </span>
                    <span className="h-px flex-1 bg-orange-100" />
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#600d0d]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <div className="my-5 space-y-3 border-t border-orange-100 pt-5">
                    {service.details.map((detail) => (
                      <div
                        key={detail}
                        className="flex items-start gap-2 text-xs leading-5 text-gray-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" />
                        {detail}
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-gray-100 pt-4">
                    <Link
                      href={service.href}
                      className="inline-flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-bold text-[#600d0d] transition-colors hover:bg-orange-50"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))} */}
          </div>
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

          <div className="mt-10 text-center">
            <p className="text-sm leading-6 text-gray-500">
              Need help choosing? Start with the service that best matches your
              requirements.
            </p>

            <Button
              variant="outline"
              className="mt-4 h-12 rounded-full border-orange-200 bg-white px-6 text-[#600d0d] hover:bg-orange-50"
            >
              <Link
                href="/pooja-katha"
                className="flex items-center justify-center"
              >
                Browse Pooja & Katha
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A Simple Process"
            title="From Discovery to Guidance"
            description="We've organized the experience into clear steps so you can understand the service, communicate your needs, and prepare for what's next."
          />

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-orange-200 lg:block" />

            {journey.map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200 bg-white text-[#600d0d] shadow-sm">
                  <item.icon className="h-6 w-6" />
                </div>

                <p className="mt-5 text-xs font-bold tracking-[0.18em] text-orange-700">
                  STEP {item.step}
                </p>

                <h3 className="mt-2 font-serif text-xl font-semibold text-[#600d0d]">
                  {item.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#4a0a0a] shadow-2xl shadow-red-950/15 sm:rounded-[40px]">
          <img
            src="https://images.unsplash.com/photo-1602410381014-41dffec76da8?auto=format&fit=crop&w=1800&q=85"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-[#3b0707]/95 via-[#600d0d]/90 to-[#7c3213]/85" />

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative z-10 px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-24 lg:py-24">
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-orange-200 backdrop-blur-sm">
              <Sun className="h-8 w-8" />
            </div>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-orange-200">
              Our Sacred Mission
            </p>

            <h2 className="mx-auto max-w-4xl font-serif text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl">
              Keeping Timeless Traditions Relevant for Every Generation
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-white/75 sm:text-base sm:leading-9">
              Our mission is to make traditional Vedic astrology, sacred
              ceremonies, and spiritual guidance easier to discover and access
              while honoring the cultural heritage, personal meaning, and
              traditions that make each journey unique.
            </p>

            <div className="mx-auto my-9 h-px w-24 bg-gradient-to-r from-transparent via-orange-300 to-transparent" />

            <p className="font-serif text-lg italic leading-8 text-orange-100 sm:text-xl">
              &quot;ज्योतिषं वेदानां चक्षुः&quot;
            </p>

            <p className="mt-2 text-xs text-white/55 sm:text-sm">
              Jyotisha is traditionally described as the eye of the Vedas.
            </p>

            <Button className="mt-9 h-13 rounded-full bg-white px-7 py-6 text-[#600d0d] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-orange-50">
              <Link href="/kundali" className="flex  items-center">
                Begin Your Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-9 overflow-hidden rounded-[28px] border border-orange-100 bg-white p-7 shadow-xl shadow-orange-950/5 sm:rounded-[36px] sm:p-10 lg:flex-row lg:justify-between lg:p-14">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-orange-100/70 blur-3xl" />

          <div className="relative z-10 max-w-xl text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
              <Sparkles className="h-4 w-4" />
              Your Next Step
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#600d0d] sm:text-4xl">
              Ready to Explore Your Spiritual Path?
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Whether you need a birth chart, marriage compatibility guidance, a
              sacred ceremony, or a personal consultation, start by exploring
              the service that suits your needs.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs text-gray-500 lg:justify-start">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-700" />
                Clear service details
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-700" />
                Personalized requirements
              </span>
            </div>
          </div>

          <div className="relative z-10 flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
            <Button className="h-13 rounded-2xl bg-[#600d0d] px-6 py-6 text-white shadow-lg shadow-red-950/10 hover:bg-[#4a0a0a]">
              <Link
                href="/kundali"
                className="flex items-center justify-center"
              >
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
