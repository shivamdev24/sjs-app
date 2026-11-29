import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  CalendarDays,
  Heart,
  Info,
  Lock,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import PoojaKathaCard from "@/components/pooja-katha/PoojaKathaCard";

export const metadata: Metadata = {
  title: "Matrimonial Services",
  description:
    "Horoscope matching, muhurat planning, and wedding consultations with experienced Pandits.",
};

const TRUST_POINTS = [
  { icon: ShieldCheck, label: "No payment at enquiry" },
  { icon: Lock, label: "Your details stay private" },
  { icon: Users, label: "Family-friendly process" },
];

const BENEFITS = [
  {
    icon: Heart,
    title: "Horoscope matching",
    description: "Compare kundlis with guidance from an experienced Pandit.",
  },
  {
    icon: CalendarDays,
    title: "Muhurat planning",
    description: "Find an auspicious date for engagement and wedding rituals.",
  },
  {
    icon: Users,
    title: "Family involvement",
    description: "Plan around both families' customs and preferences.",
  },
  {
    icon: ShieldCheck,
    title: "Clear process",
    description: "Review requirements and pricing before any payment.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Send an enquiry",
    description:
      "Choose a service and share your preferred date, location and contact details.",
  },
  {
    number: "02",
    title: "Share the birth details",
    description:
      "Provide the date, time and place of birth for both partners so the Pandit can review the charts.",
  },
  {
    number: "03",
    title: "Consultation",
    description:
      "Our team contacts you to discuss the findings, the arrangements and the final quotation.",
  },
  {
    number: "04",
    title: "Ceremony",
    description:
      "Once everything is agreed, the Pandit performs the ritual at your chosen venue or online.",
  },
];

const FAQ = [
  {
    question: "What is horoscope matching?",
    answer:
      "It is a traditional comparison of the birth charts of two people, reviewed with a Pandit. It is one consideration among many and does not decide a marriage on its own.",
  },
  {
    question: "What details do I need to prepare?",
    answer:
      "Full names, date, time and place of birth for both partners, along with your preferred date and city.",
  },
  {
    question: "Do I have to pay when I submit a request?",
    answer:
      "No. Submitting a request is an enquiry only. Final pricing and scheduling are confirmed by our team before any payment is taken.",
  },
  {
    question: "Can the ceremony be held online?",
    answer:
      "Some services can be arranged by video call, subject to availability. We confirm this with you after you submit your request.",
  },
];

export default function MatrimonialPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FCFAF6] text-stone-800">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-orange-100/70 bg-gradient-to-br from-[#fff9ed] via-[#FCFAF6] to-[#f7ead8]">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.13]"
          style={{
            backgroundImage:
              "radial-gradient(#a16207 0.8px, transparent 0.8px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -right-20 top-16 -z-10 h-72 w-72 rounded-full bg-orange-200/30 blur-[100px]" />
        <div className="absolute -left-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-amber-200/30 blur-[90px]" />

        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.17em] text-orange-800 shadow-sm">
            <Sparkles size={14} />
            Matrimonial Services
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#641414] sm:text-5xl lg:text-6xl">
            Begin a union
            <span className="mt-2 block italic text-[#B66B21]">
              rooted in tradition.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-stone-600 sm:text-lg">
            Horoscope matching, muhurat planning, and wedding consultations,
            guided by experienced Pandits who will walk your family through each
            step.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#services"
              className="inline-flex h-12 items-center rounded-xl bg-[#681515] px-7 text-sm font-semibold text-white shadow-lg shadow-red-950/10 hover:bg-[#4f1010]"
            >
              Explore Services
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center rounded-xl border border-orange-200 bg-white/70 px-7 text-sm font-semibold text-[#681515] hover:bg-orange-50"
            >
              How it works
            </a>
          </div>

          <ul className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-stone-600 sm:flex-row sm:gap-6">
            {TRUST_POINTS.map((point) => (
              <li key={point.label} className="flex items-center gap-2">
                <point.icon size={16} className="text-[#8A641F]" />
                {point.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {BENEFITS.map((item) => (
          <div
            key={item.title}
            className="flex gap-3 rounded-2xl border border-stone-200/80 bg-white p-5 transition-colors hover:border-orange-200"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-800">
              <item.icon size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900">{item.title}</h3>
              <p className="mt-1 text-xs leading-5 text-stone-500">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
            Process
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#641414] sm:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-sm leading-6 text-stone-500">
            A clear, unhurried process from the first enquiry to the ceremony.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <span className="font-serif text-3xl font-semibold text-[#B66B21]/70">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-bold text-[#641414]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
            Services
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#641414] sm:text-4xl">
            Choose your service
          </h2>
          <p className="mt-3 text-sm leading-6 text-stone-500">
            Select a service to see its details and send an enquiry.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-semibold text-[#641414] sm:text-4xl">
            Common questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-stone-200 bg-white p-5 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-stone-900">
                {item.question}
                <span className="text-xl leading-none text-orange-700 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-4xl px-5 pb-10 sm:px-8">
        <div className="rounded-3xl bg-[#681515] px-6 py-12 text-center text-white shadow-xl shadow-red-950/10 sm:px-12">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Ready to begin?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Send an enquiry and our team will get back to you to discuss the
            next steps with your family.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#services"
              className="inline-flex h-12 items-center rounded-xl bg-white px-7 text-sm font-semibold text-[#681515] hover:bg-orange-50"
            >
              View services
            </a>
            <Link
              href="/services"
              className="inline-flex h-12 items-center rounded-xl border border-white/30 px-7 text-sm font-semibold text-white hover:bg-white/10"
            >
              Browse all services
            </Link>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-700" />
          <p className="text-sm leading-6 text-stone-600">
            Horoscope interpretation, muhurat timings, and ceremony customs vary
            by family and region. Confirm the details with your Pandit before
            making decisions.
          </p>
        </div>
      </section>
    </main>
  );
}

function ServicesSkeleton() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-96 animate-pulse rounded-3xl bg-[#F8EEDF]" />
      ))}
    </div>
  );
}
