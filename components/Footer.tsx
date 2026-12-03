import {
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import AstrologyDecor from "./ui/AstrologyDecor";
import { AiFillInstagram } from "react-icons/ai";
import { FaGlobeAmericas, FaInstagram, FaYoutube } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { FaSquareFacebook } from "react-icons/fa6";
const quickLinks = [
  ["Home", "/"],
  ["Our Store", "/our-store"],
  ["About Us", "/about"],
  ["Kundli Consultation", "/kundli"],
  ["Pooja && Katha", "/pooja-katha"],
  ["Contact", "/contact"],
  ["Help", "/help"],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden  pt-16">
      {/* Background decoration */}
      {/* <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#a80707 1px, transparent 1px), linear-gradient(90deg, #a80707 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[30px] border-[#d6a137]/10">
          <div className="absolute inset-8 rounded-full border border-[#a80707]/10" />
          <div className="absolute inset-20 rounded-full border border-[#d6a137]/10" />
        </div>

        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#a80707]/5 blur-[100px]" />
      </div> */}

      <AstrologyDecor variant="hero" />

      <div className="section-shell relative z-10 max-w-7xl mx-auto p-4">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-8">
            <div className="inline-flex items-center gap-2">
              <Link
                href="/"
                aria-label="Sanskar Jyotish Sagar home"
                className="relative flex shrink-0 items-center"
              >
                <Image
                  src="/images/SJS-logo.png"
                  alt="Sanskar Jyotish Sagar"
                  width={100}
                  height={100}
                  priority
                  className="h-[54px] w-[54px] object-contain rounded-lg"
                />
              </Link>

              <div>
                <div className="text-lg font-extrabold text-[#8d1717]">
                  Sanskar Jyotish Sagar
                </div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-black">
                  Vedic Astrology & Guidance
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs leading-6 text-black/70">
              Personalized guidance rooted in Vedic astrology, Sanatan
              traditions and spiritual wisdom for important areas of life.
            </p>

            {/* Social */}
            <div className="mt-5 flex gap-2">
              <a
                href="https://www.instagram.com/gaurav9762o?stkn=bTVjbThiZHphdDNq"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#e1d8ed] bg-white text-[#a80707] transition hover:-translate-y-1 hover:bg-[#a80707] hover:text-white"
              >
                <AiFillInstagram size={20} />
              </a>

              <a
                href="https://www.youtube.com/@user-kp4eb3fw1e"
                aria-label="YouTube"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#e1d8ed] bg-white text-[#a80707] transition hover:-translate-y-1 hover:bg-[#a80707] hover:text-white"
              >
                <FaYoutube size={18} />
              </a>

              <a
                href="https://wa.me/917018842425"
                aria-label="WhatsApp"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#e1d8ed] bg-white text-[#a80707] transition hover:-translate-y-1 hover:bg-[#a80707] hover:text-white"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-black">
              <Sparkles size={14} className="text-[#d6a137]" />
              Quick Links
            </h3>

            <div className="mt-5 grid gap-3">
              {quickLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center gap-2 text-xs text-black/70 transition hover:text-[#a80707]"
                >
                  <span className="h-px w-0 bg-[#d6a137] transition-all group-hover:w-4" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-black">
              <Sparkles size={14} className="text-[#d6a137]" />
              Contact Us
            </h3>

            <div className="mt-5 space-y-4 text-xs text-black/70">
              <a
                href="tel:+917018842425"
                className="flex items-start gap-3 transition hover:text-[#a80707]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-[#a80707]">
                  <Phone size={14} />
                </span>

                <span>
                  <span className="block text-[9px] uppercase tracking-wider text-gray-400">
                    Phone
                  </span>
                  <span className="mt-1 block font-bold">+91 70188 42425</span>
                </span>
              </a>

              <div className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-[#a80707]">
                  <MapPin size={14} />
                </span>

                <span>
                  <span className="block text-[9px] uppercase tracking-wider text-gray-400">
                    Location
                  </span>
                  <span className="mt-1 block font-medium">
                    Uttar Pradesh, India
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-black">
              <FaGlobeAmericas size={14} className="text-[#d6a137]" />
              Connect With Us
            </h3>

            <div className="mt-5 rounded-2xl border border-[#e1d8ed] bg-white/80 p-5">
              <p className="text-xs leading-6 text-gray-600">
                Follow Sanskar Jyotish Sagar for spiritual insights, astrology
                updates, and pooja information.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href="https://www.instagram.com/gaurav9762o?stkn=bTVjbThiZHphdDNq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                  className="group flex items-center gap-2 rounded-xl border border-pink-100 bg-pink-50/60 p-1 transition-all hover:-translate-y-0.5 hover:border-pink-300 hover:bg-pink-50 hover:shadow-md"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white">
                    <FaInstagram size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-800">
                    Instagram
                  </span>
                </a>

                <a
                  href="https://www.facebook.com/share/1PYDgT9LME/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Facebook"
                  className="group flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/60 p-1 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1877F2] text-white">
                    <FaSquareFacebook size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-800">
                    Facebook
                  </span>
                </a>

                <a
                  href="https://www.youtube.com/@user-kp4eb3fw1e"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Subscribe to our YouTube channel"
                  className="group flex items-center gap-2 rounded-xl border border-red-100 bg-red-50/60 p-1 transition-all hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-50 hover:shadow-md"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF0000] text-white">
                    <FaYoutube size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-800">
                    YouTube
                  </span>
                </a>

                <a
                  href="https://wa.me/917018842425"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact us on WhatsApp"
                  className="group flex items-center gap-2 rounded-xl border border-green-100 bg-green-50/60 p-1 transition-all hover:-translate-y-0.5 hover:border-green-300 hover:bg-green-50 hover:shadow-md"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366] text-white">
                    <MessageCircle size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-800">
                    WhatsApp
                  </span>
                </a>
              </div>

              <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="text-center text-[11px] text-gray-500">
                  Stay connected with our spiritual community
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#dfd7ef] py-5 text-center text-[10px] text-gray-600 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 Sanskar Jyotish Sagar. All rights reserved.</p>

          <div className="flex justify-center gap-5 sm:justify-end">
            <div className="flex flex-wrap justify-center gap-5 sm:justify-end">
              <Link
                href="/privacy-policy"
                className="transition hover:text-[#a80707]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/refund-policy"
                className="transition hover:text-[#a80707]"
              >
                Refund Policy
              </Link>

              <Link
                href="/terms-of-service"
                className="transition hover:text-[#a80707]"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
