import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Menu,
  ShoppingBag,
  ShoppingCart,
  UserRound,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import GoldButton from "./PageComponent/Button";
import { getCurrentUser } from "@/lib/auth/session";
import { getDashboardPath } from "@/lib/auth/role-redirect";
import CartCount from "@/components/cart/CartCount";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Our Store", href: "/our-store" },
  { label: "Kundali", href: "/kundali" },
  { label: "Pooja & Katha", href: "/pooja-katha" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default async function Header() {
  const session = await getCurrentUser();

  console.log("session", session);

  const isLoggedIn = !!session?.id;

  const href = session?.role ? getDashboardPath(session.role) : "/login";

  const buttonLabel = isLoggedIn ? "Go to Dashboard" : "Login / Sign Up";
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#741010]/10 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-[92%] max-w-7xl items-center justify-between">
        {/* ================= LOGO ================= */}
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

        {/* ================= DESKTOP AREA ================= */}
        <div className="hidden items-center gap-2 lg:flex">
          {/* Navigation */}
          <nav aria-label="Main navigation" className="flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-md flex gap-6 px-2 py-2 text-sm  text-[#5f4c48] transition-colors duration-300 hover:text-[#8d1717]"
              >
                {item.label}

                {/* Gold underline */}
                <span className="absolute bottom-0 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-[#c79a4a] transition-all duration-300 group-hover:w-1/2" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 border-l border-[#741010]/10 pl-6">
            {/* Wishlist */}

            {/* Cart */}
            {/* Mobile cart */}
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="group relative grid h-10 w-10 place-items-center rounded-lg border border-[#741010]/10 text-[#741010] transition-all hover:bg-[#fff8ed]"
            >
              <ShoppingBag className="h-[17px] w-[17px] transition-transform group-hover:scale-110" />

              <CartCount className="absolute -right-1 -top-1 grid h-[16px] min-w-[16px] place-items-center rounded-full bg-[#741010] px-1 text-[8px] font-bold text-white" />
            </Link>

            {/* Login */}
            <Link href={href}>
              <GoldButton className="ml-2 h-10 flex gap-1 rounded-full bg-[#741010] px-5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#5b0808] hover:shadow-md">
                <UserRound className=" h-4 w-4" />
                {buttonLabel}
              </GoldButton>
            </Link>
          </div>
        </div>

        {/* ================= MOBILE ================= */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* Mobile cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative grid h-10 w-10 place-items-center rounded-lg border border-[#741010]/10 text-[#741010]"
          >
            <ShoppingBag className="h-[17px] w-[17px]" />

            <span className="absolute -right-1 -top-1 grid h-[16px] min-w-[16px] place-items-center rounded-md bg-[#741010] px-1 text-[8px] font-bold text-white">
              3
            </span>
          </Link>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              aria-label="Open navigation menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#741010]/10 bg-white text-[#741010] transition hover:bg-[#fff8ed]"
            >
              <Menu className="h-[18px] w-[18px]" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88%] max-w-sm border-l border-[#741010]/10 bg-[#fffaf5] p-0"
            >
              {/* Mobile header */}
              <SheetHeader className="border-b border-[#741010]/10 px-6 py-5 text-left">
                <SheetTitle className="text-left">
                  <Image
                    src="/images/SJS-Logo.png"
                    alt="Sanskar Jyotish Sagar"
                    width={52}
                    height={52}
                    className="object-contain"
                  />
                </SheetTitle>
              </SheetHeader>

              <div className="flex h-[calc(100%-85px)] flex-col justify-between px-6 py-7">
                {/* Links */}
                <nav className="flex flex-col">
                  {navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between border-b border-[#741010]/10 py-5 text-base  tracking-tight text-[#4b0808]"
                    >
                      <span className="transition-colors group-hover:text-[#8d1717]">
                        {item.label}
                      </span>

                      <ArrowRight className="h-5 w-5 text-[#a47732] transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </nav>

                {/* Mobile actions */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/wishlist"
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#741010]/15 py-3 text-xs font-semibold text-[#741010]"
                    >
                      <Heart className="h-4 w-4" />
                      Wishlist
                    </Link>

                    <Link
                      href="/cart"
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#741010]/15 py-3 text-xs font-semibold text-[#741010]"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Cart
                    </Link>
                  </div>

                  <Link href={href} className="w-full">
                    <Button className="w-full flex gap-1 rounded-xl bg-[#741010] py-6 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#5b0808]">
                      <UserRound className="mr-2 h-4 w-4" />
                      {buttonLabel}
                    </Button>
                  </Link>

                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#c79a4a]/40 bg-[#c79a4a]/5 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a641f] transition hover:bg-[#c79a4a]/10"
                  >
                    Contact Us
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
