// import Link from "next/link";
// import Image from "next/image";

// import prisma from "@/lib/prisma";
// import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import BannerActions from "./banner-actions";

// export default async function BannersPage() {
//   await requireBannerAdmin();

//   const banners = await prisma.banner.findMany({
//     orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
//   });

//   return (
//     <div className="space-y-6 p-8">
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold">Banner Management</h1>

//           <p className="text-muted-foreground">
//             Manage your website homepage banners.
//           </p>
//         </div>

//         <Button>
//           <Link href="/admin/banner/create">Create Banner</Link>
//         </Button>
//       </div>

//       {banners.length === 0 ? (
//         <Card>
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground">No banners found.</p>

//             <Button className="mt-4">
//               <Link href="/admin/banner/create">Create your first banner</Link>
//             </Button>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//           {banners.map((banner) => (
//             <Card key={banner.id} className="overflow-hidden">
//               <div className="relative aspect-[16/7]">
//                 <Image
//                   src={banner.image}
//                   alt={banner.title}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 50vw"
//                 />
//               </div>

//               <CardHeader>
//                 <div className="flex items-start justify-between gap-3">
//                   <CardTitle className="line-clamp-2">{banner.title}</CardTitle>

//                   <Badge variant={banner.isActive ? "default" : "secondary"}>
//                     {banner.isActive ? "Active" : "Inactive"}
//                   </Badge>
//                 </div>

//                 <p className="text-sm text-muted-foreground">
//                   Sort order: {banner.sortOrder}
//                 </p>
//               </CardHeader>

//               <CardContent className="space-y-4">
//                 {banner.description && (
//                   <p className="line-clamp-3 text-sm text-muted-foreground">
//                     {banner.description}
//                   </p>
//                 )}

//                 <BannerActions id={banner.id} isActive={banner.isActive} />

//                 {/* <Button variant="outline" className="w-full">
//                   <Link href={`/admin/banners/${banner.id}/edit`}>
//                     Edit Banner
//                   </Link>
//                 </Button> */}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import Link from "next/link";
import Image from "next/image";

import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import BannerActions from "./banner-actions";

import {
  ArrowUpRight,
  ImageIcon,
  Layers3,
  Plus,
  Eye,
  EyeOff,
  LayoutDashboard,
  Sparkles,
  TrendingUp,
} from "lucide-react";

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  accent,
  iconColor,
}: {
  title: string;
  value: number;
  description: string;
  icon: typeof ImageIcon;
  accent: string;
  iconColor: string;
}) {
  return (
    <Card className="relative overflow-hidden border-[#ead8ca] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className={`absolute left-0 top-0 h-full w-1 ${accent}`} />

      <CardContent className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f8e9d4]">
            {value.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconColor}`}
        >
          <Icon className="h-6 w-6" />
        </div>
      </CardContent>
    </Card>
  );
}

export default async function BannersPage() {
  await requireBannerAdmin();

  const banners = await prisma.banner.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  const totalBanners = banners.length;
  const activeBanners = banners.filter((banner) => banner.isActive).length;
  const inactiveBanners = totalBanners - activeBanners;

  return (
    <main className="min-h-screen space-y-6 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e9d4] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c1717] via-[#8d1717] to-[#b43a20] p-6 text-white shadow-xl shadow-[#6b1717]/10 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full border-[25px] border-[#f2b84b]/10" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90">
              <Sparkles className="h-3.5 w-3.5 text-[#f2b84b]" />
              Website Content Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Banner Management
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Manage your website homepage banners, control their visibility,
              and organize their display order.
            </p>
          </div>

          <Button className="h-11 w-fit bg-[#f2b84b] font-semibold text-[#35100e] shadow-md hover:bg-[#e5a936]">
            <Link
              href="/admin/banner/create"
              className="flex items-center gap-1"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Banner
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Banners"
          value={totalBanners}
          description="All website banners"
          icon={Layers3}
          accent="bg-[#a80707]"
          iconColor="bg-[#f8e8e6] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]"
        />

        <StatCard
          title="Active Banners"
          value={activeBanners}
          description="Currently enabled banners"
          icon={Eye}
          accent="bg-emerald-500"
          iconColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"
        />

        <StatCard
          title="Inactive Banners"
          value={inactiveBanners}
          description="Currently disabled banners"
          icon={EyeOff}
          accent="bg-amber-500"
          iconColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300"
        />
      </div>

      {/* Banner collection */}
      <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] p-5 dark:border-[#57302b] dark:bg-[#351513]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f8e8e6] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]">
                <ImageIcon className="h-5 w-5" />
              </div>

              <div>
                <CardTitle className="text-base">Website Banners</CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Your homepage banner collection
                </p>
              </div>
            </div>

            <Badge
              variant="outline"
              className="w-fit border-[#e5c9b5] bg-white px-3 py-1.5 text-[#8d1717] dark:border-[#76504a] dark:bg-[#2b1110] dark:text-[#f2b84b]"
            >
              {totalBanners} {totalBanners === 1 ? "Banner" : "Banners"}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-5 sm:p-6">
          {banners.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e5c9b5] bg-[#fdfaf6] px-6 py-16 text-center dark:border-[#76504a] dark:bg-[#351513]">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8e8e6] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]">
                <ImageIcon className="h-8 w-8" />
              </div>

              <h3 className="text-lg font-semibold">No banners found</h3>

              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                You haven&apos;t created any website banners yet. Create your
                first banner to get started.
              </p>

              <Button className="mt-5 bg-[#a80707] text-white hover:bg-[#850505] dark:bg-[#f2b84b] dark:text-[#35100e] dark:hover:bg-[#e5a936]">
                <Link href="/admin/banner/create">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Banner
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {banners.map((banner) => (
                <Card
                  key={banner.id}
                  className="group overflow-hidden border-[#ead8ca] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#c89222]/60 hover:shadow-lg dark:border-[#57302b] dark:bg-[#351513]"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/7] overflow-hidden bg-[#f8eee9] dark:bg-[#2b1110]">
                    <Image
                      src={banner.image}
                      alt={banner.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    <div className="absolute left-3 top-3">
                      <Badge
                        className={
                          banner.isActive
                            ? "border border-emerald-300/40 bg-emerald-600 text-white hover:bg-emerald-600"
                            : "border border-white/20 bg-slate-700 text-white hover:bg-slate-700"
                        }
                      >
                        {banner.isActive ? (
                          <Eye className="mr-1 h-3 w-3" />
                        ) : (
                          <EyeOff className="mr-1 h-3 w-3" />
                        )}
                        {banner.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>

                    <div className="absolute bottom-3 right-3">
                      <span className="rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                        Order #{banner.sortOrder}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <CardHeader className="space-y-3 p-4 pb-2">
                    <div className="flex items-start justify-between gap-3">
                      <CardTitle className="line-clamp-2 text-base leading-6 text-[#5c201d] dark:text-[#f8e9d4]">
                        {banner.title}
                      </CardTitle>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <TrendingUp className="h-3.5 w-3.5 text-[#c89222]" />
                      Display position: {banner.sortOrder}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 p-4 pt-2">
                    {banner.description ? (
                      <p className="line-clamp-3 min-h-[60px] text-sm leading-5 text-muted-foreground">
                        {banner.description}
                      </p>
                    ) : (
                      <p className="min-h-[60px] text-sm italic text-muted-foreground/60">
                        No description provided.
                      </p>
                    )}

                    <div className="border-t border-[#f0e5dc] pt-4 dark:border-[#57302b]">
                      <BannerActions
                        id={banner.id}
                        isActive={banner.isActive}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="flex flex-col items-center justify-between gap-2 border-t border-[#ead8ca] pt-5 text-xs text-muted-foreground dark:border-[#57302b] sm:flex-row">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-3.5 w-3.5" />
          <p>Refinix Solutions · Banner Management</p>
        </div>
        <p>Manage your website&apos;s visual content</p>
      </div>
    </main>
  );
}
