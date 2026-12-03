// import Link from "next/link";

// import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

// import BannerForm from "@/components/banner/banner-form";

// export default async function CreateBannerPage() {
//   await requireBannerAdmin();

//   return (
//     <div className="mx-auto max-w-7xl space-y-6 p-6 gap-3">
//       <Link href="/admin/banners">Back to Banners</Link>

//       <div className="w-full">
//         <BannerForm />
//       </div>
//     </div>
//   );
// }

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ImagePlus,
  Layers3,
  Sparkles,
} from "lucide-react";

import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import BannerForm from "@/components/banner/banner-form";

export default async function CreateBannerPage() {
  await requireBannerAdmin();

  return (
    <main className="min-h-screen space-y-8 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e9d5] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Back navigation */}
        <Link
          href="/admin/banners"
          className="group inline-flex items-center gap-2 rounded-full border border-[#d9c7b1] bg-white/80 px-4 py-2.5 text-sm font-semibold text-[#78332b] shadow-sm transition-all hover:border-[#a80707] hover:bg-[#fff8ed] hover:text-[#a80707] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f2c47b] dark:hover:border-[#f2b84b] dark:hover:bg-[#351715]"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          Back to Banners
        </Link>

        {/* Page heading */}
        <section className="relative overflow-hidden rounded-3xl border border-[#e4cda9] bg-gradient-to-br from-[#fffaf0] via-[#f8ead7] to-[#f2d7b9] p-6 shadow-sm dark:border-[#57302b] dark:from-[#351715] dark:via-[#29100f] dark:to-[#1b0909] sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[#d69b36]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 size-56 rounded-full bg-[#a80707]/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d8b77f] bg-white/70 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#95651e] dark:border-[#80552b] dark:bg-[#2b1110]/80 dark:text-[#f2b84b]">
                <Sparkles className="size-3.5" />
                Banner Management
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl font-black tracking-tight text-[#5c201d] dark:text-[#fff1dc] sm:text-4xl">
                  Create New Banner
                </h1>
                <p className="max-w-xl text-sm leading-6 text-[#80564a] dark:text-[#d6b8a7] sm:text-base">
                  Add a new banner to your website and customize its image,
                  content, display order, and visibility.
                </p>
              </div>
            </div>

            <div className="flex size-20 shrink-0 items-center justify-center rounded-3xl border border-[#d9b875] bg-white/70 shadow-lg shadow-[#9b6222]/10 dark:border-[#80552b] dark:bg-[#3a1b16] sm:size-24">
              <ImagePlus className="size-10 text-[#a80707] dark:text-[#f2b84b] sm:size-12" />
            </div>
          </div>

          <div className="relative mt-7 grid gap-3 border-t border-[#d9c4a8] pt-5 dark:border-[#57302b] sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-3 dark:bg-[#2b1110]/70">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                <Layers3 className="size-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#5c201d] dark:text-[#fff1dc]">
                  Organized Display
                </p>
                <p className="text-xs text-[#8b6a59] dark:text-[#c7a99a]">
                  Control banner positioning
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-3 dark:bg-[#2b1110]/70">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#d69b36]/15 text-[#a46b13] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                <ArrowUpRight className="size-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#5c201d] dark:text-[#fff1dc]">
                  Website Promotion
                </p>
                <p className="text-xs text-[#8b6a59] dark:text-[#c7a99a]">
                  Showcase important content
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Banner form */}
        <section className="overflow-hidden rounded-3xl border border-[#e7d8c5] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#24100f]">
          <div className="flex items-center gap-3 border-b border-[#eee2d3] bg-gradient-to-r from-[#fffaf2] to-[#f8eee0] px-5 py-5 dark:border-[#57302b] dark:from-[#351715] dark:to-[#2b1110] sm:px-7">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
              <ImagePlus className="size-5" />
            </div>
            <div>
              <h2 className="font-bold text-[#5c201d] dark:text-[#fff1dc]">
                Banner Information
              </h2>
              <p className="text-xs text-[#8b6a59] dark:text-[#c7a99a]">
                Complete the details below to create your banner
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <BannerForm />
          </div>
        </section>
      </div>
    </main>
  );
}
