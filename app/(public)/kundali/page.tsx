"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  Heart,
  LockKeyhole,
  MapPin,
  Menu,
  Moon,
  Orbit,
  Sparkles,
  Star,
  Sun,
  UserRound,
  X,
} from "lucide-react";

import { useRouter } from "next/navigation";

import type { FreeKundaliChart, FreeKundaliResponse } from "@/types/kundali";

import { getBirthTimezoneOffset } from "@/lib/kundali/timezone";
import NorthIndianChart from "@/components/kundali/NorthIndianChart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { VanishingCarousel } from "@/components/ui/vanishing-carousel";

const images = [
  { src: "/images/h1.jpg", alt: "Celestial landscape" },
  { src: "/images/h2.jpg", alt: "Cosmic photography" },
  { src: "/images/h3.jpg", alt: "Celestial details" },
  { src: "/images/guru.png", alt: "Vedic astrology" },
  { src: "/images/owner.png", alt: "Astrology practitioner" },
];

const signs = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];

const zodiacSymbols = [
  "♈",
  "♉",
  "♊",
  "♋",
  "♌",
  "♍",
  "♎",
  "♏",
  "♐",
  "♑",
  "♒",
  "♓",
];

const planets = [
  {
    name: "Sun",
    symbol: "☉",
    sign: "Leo",
    degree: "14° 22′",
    house: "01",
    meaning: "Identity & vitality",
  },
  {
    name: "Moon",
    symbol: "☽",
    sign: "Aries",
    degree: "05° 10′",
    house: "09",
    meaning: "Mind & emotions",
  },
  {
    name: "Mars",
    symbol: "♂",
    sign: "Scorpio",
    degree: "22° 45′",
    house: "04",
    meaning: "Drive & courage",
  },
  {
    name: "Mercury",
    symbol: "☿",
    sign: "Virgo",
    degree: "02° 18′",
    house: "02",
    meaning: "Thinking & speech",
  },
  {
    name: "Jupiter",
    symbol: "♃",
    sign: "Sagittarius",
    degree: "18° 30′",
    house: "05",
    meaning: "Growth & wisdom",
  },
  {
    name: "Venus",
    symbol: "♀",
    sign: "Libra",
    degree: "29° 05′",
    house: "03",
    meaning: "Love & harmony",
  },
  {
    name: "Saturn",
    symbol: "♄",
    sign: "Capricorn",
    degree: "11° 15′",
    house: "06",
    meaning: "Discipline & lessons",
  },
];

const features = [
  {
    icon: Orbit,
    title: "Lagna & Rashi",
    text: "Explore your Ascendant and Moon sign.",
  },
  {
    icon: Moon,
    title: "Nakshatra",
    text: "Discover your lunar constellation.",
  },
  {
    icon: Sun,
    title: "Planetary positions",
    text: "Explore signs, degrees and houses.",
  },
  {
    icon: Compass,
    title: "12 houses",
    text: "Understand the traditional chart structure.",
  },
];

const faqs = [
  {
    q: "What is a Vedic Kundali?",
    a: "A Kundali is a birth chart used in Vedic astrology. It maps planetary positions using your date, time and place of birth.",
  },
  {
    q: "Why does my birth time matter?",
    a: "Birth time helps determine the Ascendant and house placements. Inaccurate birth times can lead to different chart calculations.",
  },
  {
    q: "Is the basic Kundali free?",
    a: "Your basic chart can be offered for free, with any paid report or premium features clearly explained before purchase.",
  },
  {
    q: "What is included in a detailed report?",
    a: "A detailed reading may include planetary placements, traditional dasha analysis, compatibility and interpretations of different life areas.",
  },
];

type KundaliForm = {
  fullName: string;
  gender: string;
  dob: string;
  tob: string;
  pob: string;
};

const emptyForm: KundaliForm = {
  fullName: "",
  gender: "",
  dob: "",
  tob: "",
  pob: "",
};

const zodiacIndex = (sign: string) => signs.indexOf(sign);

type KundaliDeliveryMethod = "EMAIL" | "PHYSICAL" | "BOTH";

type KundaliPricingOption = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  currency: string;
};

type KundaliLocation = {
  id: number;
  name: string;
  region: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  timezone: string;
  label: string;
};

type PlanetPosition = {
  zodiac_sign_name: string;
  normDegree: number;
  fullDegree?: number;
  house_number: number;
  nakshatra_name?: string;
  nakshatra_pada?: number;
  isRetro?: string | boolean;
};

const DELIVERY_OPTIONS: {
  method: KundaliDeliveryMethod;
  slug: string;
  title: string;
  description: string;
}[] = [
  {
    method: "EMAIL",
    slug: "KUNDALI_EMAIL",
    title: "PDF by Email",
    description: "Receive your Kundali digitally by email.",
  },
  {
    method: "PHYSICAL",
    slug: "KUNDALI_PHYSICAL",
    title: "Printed Kundali",
    description: "Receive a printed Kundali at your address.",
  },
  {
    method: "BOTH",
    slug: "KUNDALI_BOTH",
    title: "PDF + Printed Copy",
    description: "Get both digital and printed versions.",
  },
];

export default function KundaliPage() {
  const [form, setForm] = useState<KundaliForm>(emptyForm);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [activeSign, setActiveSign] = useState("Leo");
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [pricing, setPricing] = useState<KundaliPricingOption[]>([]);
  const [selectedDelivery, setSelectedDelivery] =
    useState<KundaliDeliveryMethod>("EMAIL");
  const [pricingLoading, setPricingLoading] = useState(true);
  const [pricingError, setPricingError] = useState("");
  const [deliveryEmail, setDeliveryEmail] = useState("");
  const [deliveryPhone, setDeliveryPhone] = useState("");

  const [locations, setLocations] = useState<KundaliLocation[]>([]);
  const [selectedLocation, setSelectedLocation] =
    useState<KundaliLocation | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState("");

  const [freeChart, setFreeChart] = useState<FreeKundaliChart | null>(null);
  const [generationError, setGenerationError] = useState("");
  const [today, setToday] = useState("");

  const [shippingAddress, setShippingAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const [savedRecordId, setSavedRecordId] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    async function loadPricing() {
      try {
        setPricingLoading(true);
        setPricingError("");

        const response = await fetch("/api/v1/kundali/pricing", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load pricing.");
        }

        if (!cancelled) {
          const options: KundaliPricingOption[] = data.options ?? [];
          setPricing(options);

          if (
            options.length > 0 &&
            !options.some(
              (item) =>
                item.slug ===
                DELIVERY_OPTIONS.find(
                  (option) => option.method === selectedDelivery,
                )?.slug,
            )
          ) {
            const firstAvailable = DELIVERY_OPTIONS.find((option) =>
              options.some((item) => item.slug === option.slug),
            );

            if (firstAvailable) {
              setSelectedDelivery(firstAvailable.method);
            }
          }
        }
      } catch (error) {
        if (!cancelled) {
          setPricingError(
            error instanceof Error
              ? error.message
              : "Unable to load Kundali pricing.",
          );
        }
      } finally {
        if (!cancelled) setPricingLoading(false);
      }
    }

    loadPricing();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const query = form.pob.trim();

    if (selectedLocation?.label === query || query.length < 2) {
      return;
    }

    const controller = new AbortController();

    const timeout = window.setTimeout(async () => {
      try {
        setLocationLoading(true);
        setLocationError("");

        const params = new URLSearchParams({
          q: query,
          countryCode: "IN",
        });

        const response = await fetch(
          `/api/v1/kundali/locations?${params.toString()}`,
          {
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Location search failed.");
        }

        if (!controller.signal.aborted) {
          setLocations(data.locations ?? []);

          if (!data.locations?.length) {
            setLocationError("No matching locations found.");
          }
        }
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setLocationError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLocationLoading(false);
        }
      }
    }, 450);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [form.pob, selectedLocation]);

  const selectedPrice = pricing.find(
    (item) =>
      item.slug ===
      DELIVERY_OPTIONS.find((option) => option.method === selectedDelivery)
        ?.slug,
  );

  const requiresShipping =
    selectedDelivery === "PHYSICAL" || selectedDelivery === "BOTH";

  const progress = useMemo(
    () => Object.values(form).filter(Boolean).length,
    [form],
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMobileMenu(false);
  };

  const update = (key: keyof KundaliForm, value: string) => {
    setForm((old) => ({ ...old, [key]: value }));

    if (key === "pob") {
      setSelectedLocation(null);
      setLocations([]);
    }

    setFreeChart(null);
    setIsGenerated(false);
    setGenerationError("");
  };

  async function handleGenerate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isLoading) return;

    if (!form.fullName.trim()) {
      setGenerationError("Please enter your full name.");
      return;
    }

    if (!selectedLocation) {
      setGenerationError("Please search for and select your birth location.");
      return;
    }

    if (!form.dob || !form.tob) {
      setGenerationError("Please enter your date and time of birth.");
      return;
    }

    setIsLoading(true);
    setGenerationError("");
    setFreeChart(null);
    setIsGenerated(false);
    setSavedRecordId(null);
    setIsSaved(false);

    try {
      const timezone = getBirthTimezoneOffset(
        form.dob,
        form.tob,
        selectedLocation.timezone,
      );

      const response = await fetch("/api/v1/kundali/free", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          gender: form.gender || null,
          birthDate: form.dob,
          birthTime: form.tob,
          birthPlace: selectedLocation.label,
          latitude: selectedLocation.latitude,
          longitude: selectedLocation.longitude,
          timezone,
        }),
      });

      const data = (await response.json()) as FreeKundaliResponse & {
        saved?: boolean;
        recordId?: string | null;
        message?: string;
      };

      if (!response.ok || !data.success || !data.chart) {
        throw new Error(data.message || "Unable to generate your Kundali.");
      }

      if (!data.chart.ascendant || !data.chart.planets) {
        throw new Error(
          "The astrology service returned incomplete chart data.",
        );
      }

      setFreeChart(data.chart);
      setSavedRecordId(data.recordId ?? null);
      setIsSaved(Boolean(data.saved && data.recordId));
      setIsGenerated(true);
      setActiveTab("overview");

      window.setTimeout(() => scrollTo("kundali-results"), 150);
    } catch (error) {
      setGenerationError(
        error instanceof Error
          ? error.message
          : "Unable to generate Kundali. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#302c24]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

        .font-display {
          font-family: 'Playfair Display', Georgia, serif;
        }
        .font-interface {
          font-family: 'DM Sans', sans-serif;
        }
        .gold-text { color: #9c792d; }
        .gold-bg { background-color: #efd56d; }
        .line-soft { border-color: #e6e0d2; }
        .kundali-grid {
          background-image:
            linear-gradient(rgba(189,158,93,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(189,158,93,.08) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1480px] px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        {/* Hero */}
        <section id="home" className="grid gap-5 lg:grid-cols-[1.45fr_.8fr]">
          <div className="relative min-h-[460px] overflow-hidden rounded-2xl bg-[#391711] sm:min-h-[510px]">
            <VanishingCarousel
              images={images}
              interval={4000}
              className="absolute inset-0 h-full w-full opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#391711] via-[#391711]/90 to-[#391711]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#29100d]/45 to-transparent" />

            <div className="relative flex min-h-[460px] flex-col justify-center p-6 sm:min-h-[510px] sm:p-10 lg:p-14">
              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#d9bd7a]/40 bg-white/[.07] px-3 py-2 text-[9px] uppercase tracking-[.16em] text-[#e8d2a2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#efd56d]" />
                Your personal birth chart
              </div>

              <h1 className="font-display max-w-[700px] text-4xl leading-[1.12] tracking-tight text-[#fffaf0] sm:text-5xl lg:text-[64px]">
                The stars at your birth.
                <span className="mt-1 block italic text-[#e8ca83]">
                  Your story, mapped.
                </span>
              </h1>

              <p className="mt-5 max-w-[480px] text-sm leading-7 text-[#e2d5c8] sm:text-[15px]">
                Explore your Vedic Kundali through your Lagna, Rashi, Nakshatra
                and planetary placements, starting with your exact birth
                details.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  onClick={() => scrollTo("kundali-form")}
                  className="h-11 rounded-lg bg-[#efd56d] px-5 text-xs font-semibold text-[#3d2810] hover:bg-[#f6e3a0]"
                >
                  Generate free Kundali <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => scrollTo("how-it-works")}
                  className="h-11 rounded-lg border-white/30 bg-white/[.06] px-5 text-xs text-white hover:bg-white/10 hover:text-white"
                >
                  How it works <ArrowDown className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="mt-10 grid max-w-[480px] grid-cols-3 border-t border-white/15 pt-5">
                {[
                  ["12", "Houses"],
                  ["9", "Grahas"],
                  ["27", "Nakshatras"],
                ].map(([n, label]) => (
                  <div key={label}>
                    <p className="font-display text-2xl text-[#f1d995]">{n}</p>
                    <p className="mt-1 text-[10px] text-[#d0bfb0]">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Birth chart information panel */}
          <div className="flex flex-col rounded-2xl border border-[#e6e0d2] bg-white/80 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-[.17em] text-[#9b7c3c]">
                  Discover your chart
                </p>
                <h2 className="font-display mt-2 text-2xl">
                  A universe of meaning
                </h2>
              </div>
              <span className="rounded-xl bg-[#f2ecdd] p-3 text-[#9b7c3c]">
                <Orbit size={23} />
              </span>
            </div>

            <p className="mt-3 text-xs leading-6 text-[#80786b]">
              Begin with your birth information, then explore the key elements
              of a traditional Vedic birth chart.
            </p>

            <div className="mt-5 flex flex-1 flex-col divide-y divide-[#e9e3d8]">
              {features.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-3 py-4">
                  <div className="rounded-lg bg-[#f5f0e4] p-2.5 text-[#9b7c3c]">
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold">{title}</p>
                    <p className="mt-1 text-[10px] leading-5 text-[#8b8477]">
                      {text}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="ml-auto shrink-0 text-[#b29a62]"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollTo("kundali-form")}
              className="mt-4 flex items-center justify-between rounded-lg border border-[#e6e0d2] px-4 py-3 text-left text-xs transition hover:border-[#c6a954]"
            >
              Start your birth chart
              <ArrowRight size={15} className="text-[#9b7c3c]" />
            </button>
          </div>
        </section>

        {/* Zodiac selector */}
        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[9px] uppercase tracking-[.16em] text-[#8e836f]">
                Explore the zodiac
              </p>
              <h2 className="font-display mt-1 text-xl">
                Twelve signs, one sky
              </h2>
            </div>
            <button
              onClick={() => setActiveSign("Leo")}
              className="text-[10px] text-[#96732c] hover:underline"
            >
              Reset selection
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {signs.map((sign, index) => (
              <button
                key={sign}
                onClick={() => setActiveSign(sign)}
                className={`flex min-w-[88px] shrink-0 flex-col items-center gap-1.5 rounded-xl border px-3 py-3 transition ${
                  activeSign === sign
                    ? "border-[#c6a650] bg-[#f1e5be] text-[#624916] shadow-sm"
                    : "border-[#e6e0d2] bg-white/70 text-[#6c6559] hover:border-[#c6a650]"
                }`}
              >
                <span className="font-display text-2xl">
                  {zodiacSymbols[index]}
                </span>
                <span className="text-[10px]">{sign}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-[#8c8374]">
            Selected sign:{" "}
            <span className="font-semibold text-[#94712b]">{activeSign}</span>.
            Your actual birth chart must be calculated from your birth details.
          </p>
        </section>

        {/* Form and supporting panel */}
        <section id="kundali-form" className="mt-10 scroll-mt-24">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                Your birth information
              </p>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl">
                Start with your birth moment.
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-6 text-[#80786b]">
                Enter the details as accurately as possible. Birth time and
                location are particularly important for house and Ascendant
                calculations.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#817869]">
              <LockKeyhole size={14} className="text-[#9b7c3c]" />
              Your information should be handled securely.
            </div>
          </div>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
            <div className="rounded-2xl border border-[#e6e0d2] bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#eee8dc] pb-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-[#f2ecdd] p-3 text-[#9b7c3c]">
                    <CalendarDays size={19} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">Birth details</h3>
                    <p className="mt-1 text-[10px] text-[#8c8374]">
                      Five fields to get started
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#e6e0d2] px-3 py-1.5 text-[10px] text-[#8a7445]">
                  {progress}/5 complete
                </span>
              </div>

              <form onSubmit={handleGenerate} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="fullName"
                      className="text-xs text-[#625b4f]"
                    >
                      Full name
                    </Label>
                    <div className="relative">
                      <UserRound
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9c927f]"
                      />
                      <Input
                        id="fullName"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => update("fullName", e.target.value)}
                        placeholder="Enter your full name"
                        className="h-11 rounded-lg border-[#e6e0d2] bg-[#fbfaf6] pl-9 text-xs placeholder:text-[#aaa294] focus-visible:ring-[#c6a650]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-xs text-[#625b4f]">
                      Gender <span className="text-[#9b9284]">(optional)</span>
                    </Label>
                    <Select
                      value={form.gender ?? ""}
                      onValueChange={(value) => update("gender", value ?? "")}
                    >
                      <SelectTrigger
                        id="gender"
                        className="h-11 rounded-lg border-[#e6e0d2] bg-[#fbfaf6] text-xs"
                      >
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">
                          Other / prefer not to say
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dob" className="text-xs text-[#625b4f]">
                      Date of birth
                    </Label>
                    <div className="relative">
                      <CalendarDays
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9c927f]"
                      />
                      <Input
                        id="dob"
                        type="date"
                        required
                        max={today || undefined}
                        value={form.dob}
                        onChange={(e) => update("dob", e.target.value)}
                        className="h-11 rounded-lg border-[#e6e0d2] bg-[#fbfaf6] pl-9 text-xs focus-visible:ring-[#c6a650]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tob" className="text-xs text-[#625b4f]">
                      Time of birth
                    </Label>
                    <div className="relative">
                      <Clock3
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9c927f]"
                      />
                      <Input
                        id="tob"
                        type="time"
                        required
                        value={form.tob}
                        onChange={(e) => update("tob", e.target.value)}
                        className="h-11 rounded-lg border-[#e6e0d2] bg-[#fbfaf6] pl-9 text-xs focus-visible:ring-[#c6a650]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="pob" className="text-xs text-[#625b4f]">
                      Place of birth
                    </Label>

                    <div className="relative">
                      <MapPin
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9c927f]"
                      />

                      <Input
                        id="pob"
                        required
                        autoComplete="off"
                        value={form.pob}
                        onChange={(e) => update("pob", e.target.value)}
                        placeholder="Search city, state or country"
                        className="h-11 rounded-lg border-[#e6e0d2] bg-[#fbfaf6] pl-9 text-xs placeholder:text-[#aaa294] focus-visible:ring-[#c6a650]"
                      />

                      {locationLoading && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#928878]">
                          Searching...
                        </span>
                      )}

                      {locations.length > 0 && (
                        <div className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-[#e6e0d2] bg-white shadow-lg">
                          {locations.map((location) => (
                            <button
                              key={location.id}
                              type="button"
                              onClick={() => {
                                setSelectedLocation(location);
                                setForm((old) => ({
                                  ...old,
                                  pob: location.label,
                                }));
                                setLocations([]);
                                setLocationError("");
                              }}
                              className="block w-full border-b border-[#eee8dc] px-4 py-3 text-left last:border-0 hover:bg-[#f7f3e9]"
                            >
                              <span className="block text-xs font-semibold text-[#302c24]">
                                {location.name}
                              </span>
                              <span className="mt-1 block text-[10px] text-[#8c8374]">
                                {[location.region, location.country]
                                  .filter(Boolean)
                                  .join(", ")}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {selectedLocation ? (
                      <p className="text-[10px] text-green-700">
                        <Check className="mr-1 inline h-3 w-3" />
                        Location selected · {selectedLocation.timezone}
                      </p>
                    ) : (
                      <p className="text-[10px] text-[#928878]">
                        Search and select your actual birth city from the
                        suggestions.
                      </p>
                    )}

                    {locationError && (
                      <p className="text-[10px] text-red-600">
                        {locationError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t border-[#eee8dc] pt-5">
                  <div className="mb-4">
                    <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                      Choose your report
                    </p>
                    <h3 className="font-display mt-2 text-2xl">
                      How would you like your Kundali?
                    </h3>
                  </div>

                  {pricingLoading ? (
                    <p className="text-xs text-[#8c8374]">
                      Loading available options...
                    </p>
                  ) : pricingError ? (
                    <p className="text-xs text-red-600">{pricingError}</p>
                  ) : pricing.length === 0 ? (
                    <p className="text-xs text-[#8c8374]">
                      No Kundali delivery options are currently available.
                    </p>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-3">
                      {DELIVERY_OPTIONS.map((option) => {
                        const service = pricing.find(
                          (item) => item.slug === option.slug,
                        );

                        if (!service) return null;

                        const selected = selectedDelivery === option.method;

                        return (
                          <button
                            key={option.method}
                            type="button"
                            onClick={() => setSelectedDelivery(option.method)}
                            aria-pressed={selected}
                            className={`rounded-xl border p-4 text-left transition ${
                              selected
                                ? "border-[#b19756] bg-[#f7f0dc] ring-1 ring-[#b19756]"
                                : "border-[#e6e0d2] bg-[#fbfaf6] hover:border-[#c6a650]"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs font-semibold">
                                {option.title}
                              </span>
                              {selected && (
                                <Check
                                  size={16}
                                  className="shrink-0 text-[#94712b]"
                                />
                              )}
                            </div>

                            <p className="mt-2 min-h-10 text-[10px] leading-5 text-[#847b6c]">
                              {option.description}
                            </p>

                            <p className="font-display mt-3 text-2xl text-[#94712b]">
                              {new Intl.NumberFormat("en-IN", {
                                style: "currency",
                                currency: service.currency,
                                maximumFractionDigits: 2,
                              }).format(service.price)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="space-y-5 border-t border-[#eee8dc] pt-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                      Delivery information
                    </p>
                    <h3 className="font-display mt-2 text-2xl">
                      Where should we send your Kundali?
                    </h3>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="deliveryEmail" className="text-xs">
                        Delivery email
                      </Label>
                      <Input
                        id="deliveryEmail"
                        type="email"
                        required
                        value={deliveryEmail}
                        onChange={(e) => setDeliveryEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-11 border-[#e6e0d2] bg-[#fbfaf6] text-xs"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="deliveryPhone" className="text-xs">
                        Contact phone
                      </Label>
                      <Input
                        id="deliveryPhone"
                        type="tel"
                        required
                        value={deliveryPhone}
                        onChange={(e) => setDeliveryPhone(e.target.value)}
                        placeholder="Enter phone number"
                        className="h-11 border-[#e6e0d2] bg-[#fbfaf6] text-xs"
                      />
                    </div>
                  </div>

                  {requiresShipping && (
                    <div className="space-y-4 rounded-xl border border-[#e6e0d2] bg-[#fbfaf6] p-4">
                      <div>
                        <h4 className="text-xs font-semibold">
                          Shipping address
                        </h4>
                        <p className="mt-1 text-[10px] text-[#8c8374]">
                          Required for printed Kundali delivery.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {(
                          [
                            ["name", "Recipient name"],
                            ["phone", "Recipient phone"],
                            ["address", "Full address"],
                            ["city", "City"],
                            ["state", "State"],
                            ["postalCode", "Postal code"],
                            ["country", "Country"],
                          ] as const
                        ).map(([key, label]) => (
                          <div
                            key={key}
                            className={`space-y-2 ${
                              key === "address" ? "sm:col-span-2" : ""
                            }`}
                          >
                            <Label
                              htmlFor={`shipping-${key}`}
                              className="text-xs"
                            >
                              {label}
                            </Label>
                            <Input
                              id={`shipping-${key}`}
                              required
                              value={shippingAddress[key]}
                              onChange={(e) =>
                                setShippingAddress((old) => ({
                                  ...old,
                                  [key]: e.target.value,
                                }))
                              }
                              className="h-11 border-[#e6e0d2] bg-white text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#eee8dc] pt-4">
                  <div className="mb-3 flex items-center justify-between text-[10px] text-[#8c8374]">
                    <span>Form completion</span>
                    <span>{Math.round((progress / 5) * 100)}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Birth form completion"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={5}
                    className="h-1.5 overflow-hidden rounded-full bg-[#eee9dd]"
                  >
                    <div
                      className="h-full rounded-full bg-[#b89a4c] transition-all duration-300"
                      style={{ width: `${(progress / 5) * 100}%` }}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading || !selectedLocation}
                  className="h-12 w-full rounded-lg bg-[#451c17] text-xs font-semibold text-white hover:bg-[#632a21] disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Calculating your Kundali...
                    </>
                  ) : (
                    <>
                      Generate free Kundali
                      <Sparkles className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>

                {generationError && (
                  <p role="alert" className="text-xs text-red-600">
                    {generationError}
                  </p>
                )}

                <p className="text-center text-[10px] leading-5 text-[#958b7b]">
                  No payment required to start. Birth information should only be
                  retained with your consent.
                </p>
              </form>
            </div>

            {/* Right-side information */}
            <aside className="flex flex-col gap-4">
              <div className="rounded-2xl border border-[#e6e0d2] bg-white p-5">
                <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                  What you will explore
                </p>
                <h3 className="font-display mt-2 text-2xl">
                  Your chart, at a glance
                </h3>
                <div className="mt-5 space-y-4">
                  {[
                    ["01", "Lagna", "Ascendant and the starting house"],
                    ["02", "Rashi", "Moon sign in Vedic astrology"],
                    ["03", "Nakshatra", "Lunar constellation and pada"],
                    ["04", "Grahas", "Planetary signs and degrees"],
                  ].map(([n, title, description]) => (
                    <div key={n} className="flex gap-3">
                      <span className="font-display text-lg text-[#b19756]">
                        {n}
                      </span>
                      <div>
                        <p className="text-xs font-semibold">{title}</p>
                        <p className="mt-1 text-[10px] leading-5 text-[#898173]">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-[#391711] p-5 text-[#fff9ed]">
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#e4c77d]/20" />
                <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full border border-[#e4c77d]/20" />
                <Sparkles size={20} className="text-[#e8ca83]" />
                <h3 className="font-display mt-4 text-2xl">
                  A more complete reading
                </h3>
                <p className="mt-3 text-xs leading-6 text-[#dfcfc0]">
                  Explore dashas, traditional dosha interpretations,
                  compatibility and additional chart details in a more detailed
                  report.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Dashas", "Doshas", "Career", "Compatibility"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 px-2.5 py-1 text-[9px] text-[#ead9bb]"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div>
              <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                The process
              </p>
              <h2 className="font-display mt-2 text-3xl">
                Three steps to your chart
              </h2>
            </div>
            <span className="hidden text-[10px] text-[#8c8374] sm:block">
              Simple, guided and transparent
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Enter birth details",
                text: "Provide your birth date, time and location for chart calculations.",
              },
              {
                n: "02",
                title: "Calculate placements",
                text: "A chart engine maps planetary positions and house placements.",
              },
              {
                n: "03",
                title: "Explore your reading",
                text: "Review the chart, planetary table and available interpretations.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="rounded-xl border border-[#e6e0d2] bg-white p-5 transition hover:border-[#c9ae65]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-[#b19756]">
                    {step.n}
                  </span>
                  <ArrowUpRight size={16} className="text-[#a58b4b]" />
                </div>
                <h3 className="mt-4 text-sm font-semibold">{step.title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#837b6d]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Results */}
        <AnimatePresence>
          <div className="mt-4 rounded-xl border border-[#e6e0d2] bg-white p-4">
            {isSaved && savedRecordId ? (
              <div className="flex items-center gap-2 text-xs text-green-700">
                <Check size={16} />
                Your Kundali has been saved to your account.
              </div>
            ) : (
              <p className="text-xs text-[#847b6c]">
                Your Kundali is available for this session. Log in to save it to
                your account.
              </p>
            )}
          </div>

          {isGenerated && (
            <motion.section
              id="kundali-results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-14 scroll-mt-24"
            >
              <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                    Your birth profile
                  </p>
                  <h2 className="font-display mt-2 text-3xl">
                    Your Kundali dashboard
                  </h2>
                  Your calculated Vedic birth chart, based on the selected birth
                  location.
                </div>
                <button
                  onClick={() => scrollTo("kundali-form")}
                  className="inline-flex items-center gap-2 text-xs text-[#94712b] hover:underline"
                >
                  Edit birth details <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Name", form.fullName],
                  ["Date of birth", form.dob],
                  ["Time of birth", form.tob],
                  ["Birth place", form.pob],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#e6e0d2] bg-white p-4"
                  >
                    <p className="text-[9px] uppercase tracking-[.13em] text-[#928878]">
                      {label}
                    </p>
                    <p className="mt-2 truncate text-sm font-semibold">
                      {value || "—"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-1 overflow-x-auto border-b border-[#e6e0d2]">
                {[
                  ["overview", "Overview"],
                  ["planets", "Planetary table"],
                  ["interpretation", "Interpretation"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`relative shrink-0 px-4 py-3 text-xs transition ${
                      activeTab === id
                        ? "font-semibold text-[#785a21]"
                        : "text-[#847b6c] hover:text-[#49351b]"
                    }`}
                  >
                    {label}
                    {activeTab === id && (
                      <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[#b19756]" />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                {activeTab === "overview" && freeChart && (
                  <div className="grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
                    <div className="rounded-2xl border border-[#e6e0d2] bg-white p-5">
                      <h3 className="font-display text-xl">
                        Your birth chart details
                      </h3>

                      <div className="rounded-2xl border border-[#e6e0d2] bg-white p-4 sm:p-5">
                        <div className="mb-4">
                          <h3 className="font-display text-xl">
                            Your Janma Kundali
                          </h3>
                          <p className="mt-1 text-xs text-[#8b8171]">
                            North Indian Vedic birth chart
                          </p>
                        </div>

                        <NorthIndianChart chart={freeChart} />
                      </div>

                      <div className="mt-5 rounded-xl bg-[#3a1913] p-5 text-center text-white">
                        <p className="text-[9px] uppercase tracking-[.16em] text-[#e8ca83]">
                          Lagna · Ascendant
                        </p>

                        <p className="font-display mt-3 text-3xl text-[#efd56d]">
                          {freeChart.ascendant.zodiac_sign_name}
                        </p>

                        <p className="mt-2 text-xs text-[#e7d4a6]">
                          {freeChart.ascendant.normDegree.toFixed(2)}°
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
                          <div>
                            <p className="text-[9px] text-[#cdbb93]">
                              Nakshatra
                            </p>
                            <p className="mt-1 text-xs font-semibold">
                              {freeChart.ascendant.nakshatra_name ?? "—"}
                            </p>
                          </div>
                          <div>
                            <p className="text-[9px] text-[#cdbb93]">Pada</p>
                            <p className="mt-1 text-xs font-semibold">
                              {freeChart.ascendant.nakshatra_pada ?? "—"}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 rounded-xl border border-[#e6e0d2] p-4">
                        <p className="text-[9px] uppercase tracking-[.13em] text-[#928878]">
                          Reference sign
                        </p>
                        <p className="mt-2 text-sm font-semibold">
                          {freeChart.reference_sign ??
                            freeChart.ascendant.zodiac_sign_name}
                        </p>
                      </div>

                      <p className="mt-3 text-[10px] leading-5 text-[#8a8071]">
                        Calculated using Vedic sidereal astrology with Lahiri
                        ayanamsha.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#e6e0d2] bg-white p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-display text-xl">
                          Planetary placements
                        </h3>
                        <span className="text-[10px] text-[#8d816e]">
                          {Object.keys(freeChart.planets).length} planets
                        </span>
                      </div>

                      <div className="divide-y divide-[#eee8dc]">
                        {Object.entries(freeChart.planets).map(
                          ([name, planet]) => (
                            <div
                              key={name}
                              className="flex items-center gap-3 py-3"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-semibold">{name}</p>
                                <p className="mt-1 text-[10px] text-[#8b8171]">
                                  {planet.nakshatra_name ??
                                    "Nakshatra unavailable"}
                                  {planet.nakshatra_pada
                                    ? ` · Pada ${planet.nakshatra_pada}`
                                    : ""}
                                </p>
                              </div>

                              <div className="text-right">
                                <p className="text-xs font-medium">
                                  {planet.zodiac_sign_name}
                                </p>
                                <p className="mt-1 text-[10px] text-[#9b907e]">
                                  {planet.normDegree.toFixed(2)}°{" · House "}
                                  {planet.house_number}
                                </p>
                                {planet.isRetro === true ||
                                planet.isRetro === "true" ? (
                                  <p className="mt-1 text-[9px] text-[#94712b]">
                                    Retrograde
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          ),
                        )}
                      </div>

                      <button
                        onClick={() => setActiveTab("planets")}
                        className="mt-4 flex w-full items-center justify-between rounded-lg border border-[#e6e0d2] p-3 text-xs hover:border-[#c6a650]"
                      >
                        View all placements <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "planets" && freeChart && (
                  <div className="overflow-x-auto rounded-xl border border-[#e6e0d2] bg-white">
                    <table className="w-full min-w-[640px] text-left">
                      <thead className="bg-[#f2eee3] text-[10px] uppercase tracking-wider text-[#817663]">
                        <tr>
                          {[
                            "Planet",
                            "Sign",
                            "Degree",
                            "House",
                            "Nakshatra",
                          ].map((heading) => (
                            <th key={heading} className="px-5 py-4 font-medium">
                              {heading}
                            </th>
                          ))}
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#eee8dc]">
                        {Object.entries(freeChart.planets).map(
                          ([name, planet]) => (
                            <tr
                              key={name}
                              className="transition hover:bg-[#fbf9f3]"
                            >
                              <td className="px-5 py-4 text-xs font-semibold">
                                {name}
                              </td>
                              <td className="px-5 py-4 text-xs">
                                {planet.zodiac_sign_name}
                              </td>
                              <td className="px-5 py-4 text-xs text-[#847b6c]">
                                {planet.normDegree.toFixed(2)}°
                              </td>
                              <td className="px-5 py-4 text-xs text-[#847b6c]">
                                {planet.house_number}
                              </td>
                              <td className="px-5 py-4 text-xs text-[#847b6c]">
                                {planet.nakshatra_name ?? "—"}
                                {planet.nakshatra_pada
                                  ? ` · Pada ${planet.nakshatra_pada}`
                                  : ""}
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === "interpretation" && (
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {[
                      [
                        Sun,
                        "Personality",
                        "Explore the traditional relationship between the Ascendant, Sun and other chart placements.",
                      ],
                      [
                        Heart,
                        "Relationships",
                        "Examine Venus and the relevant houses for a traditional relationship reading.",
                      ],
                      [
                        Compass,
                        "Career & purpose",
                        "Review the tenth house and its planetary influences within the complete chart.",
                      ],
                      [
                        Moon,
                        "Emotional patterns",
                        "Explore the Moon sign and lunar constellation in their traditional context.",
                      ],
                      [
                        Star,
                        "Growth & wisdom",
                        "Review Jupiter, Saturn and relevant dasha periods.",
                      ],
                      [
                        Orbit,
                        "Life cycles",
                        "Explore timing systems only after calculating accurate planetary positions and dashas.",
                      ],
                    ].map(([Icon, title, description]) => {
                      const I = Icon as typeof Sun;
                      return (
                        <div
                          key={title as string}
                          className="rounded-xl border border-[#e6e0d2] bg-white p-5"
                        >
                          <I size={19} className="text-[#a08342]" />
                          <h3 className="mt-4 text-sm font-semibold">
                            {title as string}
                          </h3>
                          <p className="mt-2 text-xs leading-6 text-[#847b6c]">
                            {description as string}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col justify-between gap-5 rounded-2xl bg-[#3b1913] p-6 text-white sm:flex-row sm:items-center sm:p-8">
                <div>
                  <p className="text-[9px] uppercase tracking-[.17em] text-[#e4c97f]">
                    Detailed report
                  </p>
                  <h3 className="font-display mt-2 text-2xl sm:text-3xl">
                    Go deeper into your birth chart.
                  </h3>
                  <p className="mt-2 max-w-xl text-xs leading-6 text-[#dfcfc0]">
                    Explore additional placements, dashas, traditional dosha
                    interpretations and compatibility with a complete chart.
                  </p>
                </div>
                <Button
                  onClick={() => {
                    sessionStorage.setItem(
                      "kundaliCheckoutDraft",
                      JSON.stringify({
                        fullName: form.fullName,
                        gender: form.gender,
                        birthDate: form.dob,
                        birthTime: form.tob,
                        birthPlace: selectedLocation?.label || form.pob,
                        deliveryEmail,
                        deliveryPhone,
                        deliveryMethod: selectedDelivery,
                        shippingAddress: {
                          line1: shippingAddress.address,
                          line2: "",
                          city: shippingAddress.city,
                          state: shippingAddress.state,
                          country: shippingAddress.country,
                          postalCode: shippingAddress.postalCode,
                        },
                      }),
                    );

                    router.push("/kundali/purchase");
                  }}
                  className="h-11 shrink-0 rounded-lg bg-[#efd56d] px-5 text-xs font-semibold text-[#3d2810] hover:bg-[#f6e3a0]"
                >
                  Explore full report
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Knowledge section */}
        <section id="about" className="mt-16 scroll-mt-24">
          <div className="grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                Astrology, explained
              </p>
              <h2 className="font-display mt-3 max-w-sm text-3xl leading-tight sm:text-4xl">
                More than a zodiac sign.
              </h2>
              <p className="mt-4 max-w-md text-xs leading-6 text-[#80786b]">
                A Vedic birth chart brings together planets, signs, houses and
                lunar constellations into one structured chart.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                [
                  "Lagna",
                  "The Ascendant and the starting point of the house chart.",
                ],
                [
                  "Rashi",
                  "The Moon sign used in many Vedic astrology traditions.",
                ],
                [
                  "Nakshatra",
                  "One of 27 lunar constellations used for chart interpretation.",
                ],
                [
                  "Grahas",
                  "Planetary placements considered in traditional readings.",
                ],
                [
                  "Bhavas",
                  "The twelve houses associated with different life areas.",
                ],
                [
                  "Dashas",
                  "Planetary periods used in traditional timing systems.",
                ],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-xl border border-[#e6e0d2] bg-white p-5 transition hover:border-[#c6a650]"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg">{title}</h3>
                    <Sparkles size={15} className="text-[#b19756]" />
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#81796c]">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-16 scroll-mt-24">
          <div className="grid gap-6 lg:grid-cols-[.65fr_1.35fr]">
            <div>
              <p className="text-[9px] uppercase tracking-[.16em] text-[#9b7c3c]">
                Need to know
              </p>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl">
                Common questions.
              </h2>
              <p className="mt-3 max-w-sm text-xs leading-6 text-[#80786b]">
                Learn how birth information, planetary placements and
                traditional chart interpretation work together.
              </p>
            </div>

            <div className="rounded-xl border border-[#e6e0d2] bg-white px-5">
              {faqs.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div
                    key={faq.q}
                    className="border-b border-[#eee8dc] last:border-0"
                  >
                    <button
                      onClick={() => setOpenFaq(open ? null : index)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-xs font-semibold sm:text-sm">
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-[#9b7c3c] transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-5 pr-6 text-xs leading-6 text-[#80786b]">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative mt-16 overflow-hidden rounded-2xl bg-[#391711] px-5 py-12 text-center sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute inset-0 kundali-grid opacity-60" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#e8ca83]/30 bg-white/[.05] text-[#e8ca83]">
              <Orbit size={23} />
            </span>
            <p className="mt-5 text-[9px] uppercase tracking-[.2em] text-[#e8ca83]">
              Your journey begins here
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-[#fff9ed] sm:text-5xl">
              Discover your cosmic blueprint.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-[#dfcfc0] sm:text-sm">
              Start with your birth details and explore your Vedic chart in a
              clear, structured reading.
            </p>
            <Button
              onClick={() => scrollTo("kundali-form")}
              className="mt-7 h-12 rounded-lg bg-[#efd56d] px-6 text-xs font-semibold text-[#3d2810] hover:bg-[#f6e3a0]"
            >
              Generate free Kundali <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

function KundaliChart() {
  const cells = [
    { x: 180, y: 48, house: "1", sign: "Aries", symbol: "☉" },
    { x: 267, y: 70, house: "12", sign: "Pisces", symbol: "♄" },
    { x: 309, y: 130, house: "11", sign: "Aquarius", symbol: "" },
    { x: 268, y: 180, house: "10", sign: "Capricorn", symbol: "♂" },
    { x: 308, y: 246, house: "9", sign: "Sagittarius", symbol: "♃" },
    { x: 267, y: 290, house: "8", sign: "Scorpio", symbol: "" },
    { x: 180, y: 310, house: "7", sign: "Libra", symbol: "♀" },
    { x: 92, y: 290, house: "6", sign: "Virgo", symbol: "☿" },
    { x: 52, y: 246, house: "5", sign: "Leo", symbol: "" },
    { x: 92, y: 180, house: "4", sign: "Cancer", symbol: "☽" },
    { x: 52, y: 130, house: "3", sign: "Gemini", symbol: "" },
    { x: 92, y: 70, house: "2", sign: "Taurus", symbol: "" },
  ];

  return (
    <svg
      viewBox="0 0 360 360"
      role="img"
      aria-label="Illustrative North Indian style Kundali chart"
      className="h-auto w-full max-w-[360px]"
    >
      <rect
        x="5"
        y="5"
        width="350"
        height="350"
        fill="none"
        stroke="#cfb77d"
        strokeOpacity=".55"
      />
      <polygon
        points="180,5 355,180 180,355 5,180"
        fill="none"
        stroke="#cfb77d"
        strokeWidth="1.2"
      />
      <line
        x1="5"
        y1="5"
        x2="355"
        y2="355"
        stroke="#cfb77d"
        strokeOpacity=".4"
      />
      <line
        x1="355"
        y1="5"
        x2="5"
        y2="355"
        stroke="#cfb77d"
        strokeOpacity=".4"
      />
      <line
        x1="180"
        y1="5"
        x2="180"
        y2="355"
        stroke="#cfb77d"
        strokeOpacity=".22"
      />
      <line
        x1="5"
        y1="180"
        x2="355"
        y2="180"
        stroke="#cfb77d"
        strokeOpacity=".22"
      />

      {cells.map((cell) => (
        <g key={cell.house}>
          <text
            x={cell.x}
            y={cell.y}
            textAnchor="middle"
            fontSize="11"
            fill="#cdbb93"
          >
            {cell.house}
          </text>
          <text
            x={cell.x}
            y={cell.y + 16}
            textAnchor="middle"
            fontSize="9"
            fill="#e7d4a6"
          >
            {cell.symbol}
          </text>
        </g>
      ))}

      <circle
        cx="180"
        cy="180"
        r="30"
        fill="#4b2118"
        stroke="#cfb77d"
        strokeOpacity=".55"
      />
      <text x="180" y="177" textAnchor="middle" fontSize="11" fill="#efd56d">
        LAGNA
      </text>
      <text x="180" y="191" textAnchor="middle" fontSize="9" fill="#f4e6c8">
        D1 · SAMPLE
      </text>
    </svg>
  );
}
