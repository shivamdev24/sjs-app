// import Link from "next/link";

// import { listDiscounts } from "@/services/Discounts";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// import {
//   TicketPercent,
//   Plus,
//   ArrowUpRight,
//   CheckCircle2,
//   Clock,
//   XCircle,
//   Tag,
//   TrendingUp,
//   CalendarDays,
//   Sparkles,
//   ArrowRight,
// } from "lucide-react";

// export const instant = false;

// export default async function DiscountsDashboard() {
//   const { items } = await listDiscounts({
//     page: 1,
//     pageSize: 100,
//   });

//   const now = new Date();

//   const total = items.length;

//   const active = items.filter(
//     (item) =>
//       item.isActive &&
//       new Date(item.startDate) <= now &&
//       new Date(item.endDate) >= now,
//   ).length;

//   const inactive = items.filter((item) => !item.isActive).length;

//   const expired = items.filter((item) => new Date(item.endDate) < now).length;

//   const stats = [
//     {
//       title: "Total Discounts",
//       value: total,
//       description: "All registered offers",
//       icon: TicketPercent,
//       iconBg: "bg-violet-100 dark:bg-violet-500/15",
//       iconColor: "text-violet-600 dark:text-violet-400",
//       accent: "from-violet-500 to-purple-500",
//     },
//     {
//       title: "Active Discounts",
//       value: active,
//       description: "Currently available offers",
//       icon: CheckCircle2,
//       iconBg: "bg-emerald-100 dark:bg-emerald-500/15",
//       iconColor: "text-emerald-600 dark:text-emerald-400",
//       accent: "from-emerald-500 to-teal-500",
//     },
//     {
//       title: "Inactive Discounts",
//       value: inactive,
//       description: "Manually disabled offers",
//       icon: XCircle,
//       iconBg: "bg-slate-100 dark:bg-slate-500/15",
//       iconColor: "text-slate-600 dark:text-slate-400",
//       accent: "from-slate-400 to-slate-500",
//     },
//     {
//       title: "Expired Discounts",
//       value: expired,
//       description: "Offers past their end date",
//       icon: Clock,
//       iconBg: "bg-rose-100 dark:bg-rose-500/15",
//       iconColor: "text-rose-600 dark:text-rose-400",
//       accent: "from-rose-500 to-pink-500",
//     },
//   ];

//   const getStatus = (discount: (typeof items)[number]) => {
//     if (!discount.isActive) return "Inactive";
//     if (new Date(discount.endDate) < now) return "Expired";
//     if (new Date(discount.startDate) > now) return "Upcoming";
//     return "Active";
//   };

//   const statusStyles: Record<string, string> = {
//     Active:
//       "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400",
//     Upcoming:
//       "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400",
//     Expired:
//       "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400",
//     Inactive:
//       "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-400",
//   };

//   return (
//     <main className="min-h-screen space-y-8 bg-muted/20 p-4 md:p-8">
//       {/* Header / Hero */}
//       <section className="relative overflow-hidden rounded-2xl bg-background p-6 text-black shadow-xl shadow-indigo-950/10 md:p-8">
//         <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />

//         <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
//           <div className="max-w-xl">
//             <Badge className="mb-4 border border-white/20 bg-white/10 text-black hover:bg-white/10">
//               <Sparkles className="mr-1.5 h-3.5 w-3.5" />
//               Promotions & Offers
//             </Badge>

//             <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
//               Discount Management
//             </h1>

//             <p className="mt-3 max-w-lg text-sm leading-6 text-black md:text-base">
//               Create exclusive offers, manage coupon codes, and keep track of
//               your promotional campaigns from one place.
//             </p>

//             <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-black">
//               <span className="flex items-center gap-2">
//                 <TicketPercent className="h-4 w-4" />
//                 {total} Total Offers
//               </span>
//               <span className="flex items-center gap-2">
//                 <TrendingUp className="h-4 w-4" />
//                 {active} Currently Active
//               </span>
//             </div>
//           </div>

//           <Button
//             size="lg"
//             className="shrink-0 bg-white font-semibold text-indigo-700 shadow-lg hover:bg-indigo-50"
//           >
//             <Link href="/admin/discount/create" className="flex items-center">
//               <Plus className="mr-2 h-4 w-4" />
//               Create Discount
//             </Link>
//           </Button>
//         </div>
//       </section>

//       {/* Statistics */}
//       <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         {stats.map((stat) => {
//           const Icon = stat.icon;

//           return (
//             <Card
//               key={stat.title}
//               className="group relative overflow-hidden border-border/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
//             >
//               <div
//                 className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${stat.accent}`}
//               />

//               <CardContent className="flex items-center justify-between p-5">
//                 <div className="space-y-2">
//                   <p className="text-sm font-medium text-muted-foreground">
//                     {stat.title}
//                   </p>

//                   <h2 className="text-3xl font-bold tracking-tight">
//                     {stat.value}
//                   </h2>

//                   <p className="text-xs text-muted-foreground">
//                     {stat.description}
//                   </p>
//                 </div>

//                 <div
//                   className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg} transition-transform duration-300 group-hover:scale-110`}
//                 >
//                   <Icon className={`h-6 w-6 ${stat.iconColor}`} />
//                 </div>
//               </CardContent>
//             </Card>
//           );
//         })}
//       </section>

//       {/* Discount Table */}
//       <Card className="overflow-hidden border-border/60 shadow-sm">
//         <div className="flex flex-col justify-between gap-4 border-b bg-card p-5 sm:flex-row sm:items-center md:p-6">
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-500/15">
//               <Tag className="h-5 w-5 text-violet-600 dark:text-violet-400" />
//             </div>

//             <div>
//               <h2 className="text-lg font-bold tracking-tight">
//                 All Discounts
//               </h2>
//               <p className="text-sm text-muted-foreground">
//                 Manage and monitor your promotional offers.
//               </p>
//             </div>
//           </div>

//           <Badge variant="secondary" className="w-fit px-3 py-1.5">
//             {total} {total === 1 ? "Discount" : "Discounts"}
//           </Badge>
//         </div>

//         <CardContent className="p-0">
//           {items.length === 0 ? (
//             <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
//               <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-500/10">
//                 <TicketPercent className="h-9 w-9 text-violet-600 dark:text-violet-400" />
//               </div>

//               <h3 className="text-xl font-bold">No discounts yet</h3>

//               <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
//                 You haven&apos;t created any promotional offers. Create your
//                 first discount and start managing your campaigns.
//               </p>

//               <Button className="mt-6">
//                 <Link href="/admin/discount/create">
//                   <Plus className="mr-2 h-4 w-4" />
//                   Create Your First Discount
//                 </Link>
//               </Button>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-muted/40 hover:bg-muted/40">
//                     <TableHead className="h-12 pl-6">Discount</TableHead>
//                     <TableHead>Coupon Code</TableHead>
//                     <TableHead>Discount Value</TableHead>
//                     <TableHead>Start Date</TableHead>
//                     <TableHead>End Date</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead className="pr-6 text-right">Action</TableHead>
//                   </TableRow>
//                 </TableHeader>

//                 <TableBody>
//                   {items.map((discount) => {
//                     const status = getStatus(discount);

//                     return (
//                       <TableRow
//                         key={discount.id}
//                         className="group transition-colors hover:bg-muted/30"
//                       >
//                         <TableCell className="py-4 pl-6">
//                           <div className="flex items-center gap-3">
//                             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-500/10">
//                               <TicketPercent className="h-5 w-5 text-violet-600 dark:text-violet-400" />
//                             </div>

//                             <div className="min-w-0">
//                               <p className="max-w-[200px] truncate font-semibold">
//                                 {discount.name}
//                               </p>
//                               <p className="text-xs text-muted-foreground">
//                                 {discount.discountType === "PERCENTAGE"
//                                   ? "Percentage offer"
//                                   : "Fixed amount offer"}
//                               </p>
//                             </div>
//                           </div>
//                         </TableCell>

//                         <TableCell>
//                           <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-violet-300 bg-violet-50 px-3 py-1.5 dark:border-violet-500/30 dark:bg-violet-500/10">
//                             <Tag className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
//                             <span className="font-mono text-xs font-bold tracking-wider text-violet-700 dark:text-violet-300">
//                               {discount.code}
//                             </span>
//                           </div>
//                         </TableCell>

//                         <TableCell>
//                           <div className="inline-flex items-center rounded-lg bg-emerald-50 px-3 py-1.5 font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
//                             {discount.discountType === "PERCENTAGE"
//                               ? `${discount.value}% OFF`
//                               : `₹${discount.value} OFF`}
//                           </div>
//                         </TableCell>

//                         <TableCell>
//                           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                             <CalendarDays className="h-3.5 w-3.5" />
//                             {new Date(discount.startDate).toLocaleDateString(
//                               "en-IN",
//                               {
//                                 day: "2-digit",
//                                 month: "short",
//                                 year: "numeric",
//                               },
//                             )}
//                           </div>
//                         </TableCell>

//                         <TableCell>
//                           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                             <CalendarDays className="h-3.5 w-3.5" />
//                             {new Date(discount.endDate).toLocaleDateString(
//                               "en-IN",
//                               {
//                                 day: "2-digit",
//                                 month: "short",
//                                 year: "numeric",
//                               },
//                             )}
//                           </div>
//                         </TableCell>

//                         <TableCell>
//                           <Badge
//                             variant="outline"
//                             className={`w-fit px-3 py-1 font-semibold ${statusStyles[status]}`}
//                           >
//                             {status === "Active" && (
//                               <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
//                             )}
//                             {status}
//                           </Badge>
//                         </TableCell>

//                         <TableCell className="pr-6 text-right">
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             className="font-medium text-muted-foreground transition-colors hover:text-primary"
//                           >
//                             <Link
//                               href={`/admin/discount/${discount.id}`}
//                               className="flex items-center"
//                             >
//                               View Details
//                               <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                             </Link>
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </CardContent>

//         {items.length > 0 && (
//           <div className="flex flex-col justify-between gap-2 border-t bg-muted/20 px-5 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center md:px-6">
//             <span>Showing {items.length} discounts</span>
//             <Link
//               href="/admin/discount/create"
//               className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
//             >
//               Add another discount
//               <ArrowRight className="h-3 w-3" />
//             </Link>
//           </div>
//         )}
//       </Card>
//     </main>
//   );
// }

import Link from "next/link";

import { listDiscounts } from "@/services/Discounts";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  TicketPercent,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  XCircle,
  Tag,
  TrendingUp,
  CalendarDays,
  Sparkles,
  ArrowRight,
  CalendarClock,
  Gift,
  Percent,
  IndianRupee,
  CircleDot,
} from "lucide-react";

const formatDate = (date: Date | string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));

export default async function DiscountsDashboard() {
  const { items } = await listDiscounts({
    page: 1,
    pageSize: 100,
  });

  const now = new Date();

  const total = items.length;

  const active = items.filter(
    (item) =>
      item.isActive &&
      new Date(item.startDate) <= now &&
      new Date(item.endDate) >= now,
  ).length;

  const inactive = items.filter((item) => !item.isActive).length;

  const expired = items.filter((item) => new Date(item.endDate) < now).length;

  const upcoming = items.filter(
    (item) => item.isActive && new Date(item.startDate) > now,
  ).length;

  const stats = [
    {
      title: "Total Discounts",
      value: total,
      description: "All registered promotional offers",
      icon: TicketPercent,
      iconBg: "bg-[#a80707]/10 dark:bg-[#f2b84b]/10",
      iconColor: "text-[#a80707] dark:text-[#f2b84b]",
      accent: "from-[#a80707] to-[#c0392b]",
    },
    {
      title: "Active Discounts",
      value: active,
      description: "Currently available offers",
      icon: CheckCircle2,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      accent: "from-emerald-500 to-teal-500",
    },
    {
      title: "Upcoming Offers",
      value: upcoming,
      description: "Scheduled promotional campaigns",
      icon: CalendarClock,
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-600 dark:text-blue-400",
      accent: "from-blue-500 to-indigo-500",
    },
    {
      title: "Expired Discounts",
      value: expired,
      description: "Offers past their end date",
      icon: Clock,
      iconBg: "bg-rose-500/10",
      iconColor: "text-rose-600 dark:text-rose-400",
      accent: "from-rose-500 to-pink-500",
    },
  ];

  const getStatus = (discount: (typeof items)[number]) => {
    if (!discount.isActive) return "Inactive";
    if (new Date(discount.endDate) < now) return "Expired";
    if (new Date(discount.startDate) > now) return "Upcoming";
    return "Active";
  };

  const statusStyles: Record<string, string> = {
    Active:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    Upcoming:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400",
    Expired:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400",
    Inactive:
      "border-slate-500/30 bg-slate-500/10 text-slate-600 dark:text-slate-400",
  };

  return (
    <main className="min-h-screen space-y-7 bg-[#f2e9d6]/40 p-4 dark:bg-[#250b0a] md:p-8">
      {/* Header */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-[#c89222]/30 bg-gradient-to-br from-[#5c201d] via-[#74100d] to-[#a80707] p-6 text-white shadow-xl shadow-[#5c201d]/10 md:p-9">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#f2b84b]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-36 left-1/3 h-80 w-80 rounded-full bg-[#a80707]/50 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <Badge className="mb-5 border border-[#f2b84b]/40 bg-[#f2b84b]/15 px-3 py-1.5 text-[#f5dfb1] hover:bg-[#f2b84b]/15">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Promotions & Offers
            </Badge>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Discount Management
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 md:text-base">
              Create exclusive offers, manage coupon codes, and monitor your
              promotional campaigns from one central dashboard.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm backdrop-blur-sm">
                <TicketPercent className="h-4 w-4 text-[#f2b84b]" />
                <span className="font-semibold">{total}</span>
                <span className="text-white/70">Total offers</span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm backdrop-blur-sm">
                <TrendingUp className="h-4 w-4 text-emerald-300" />
                <span className="font-semibold">{active}</span>
                <span className="text-white/70">Currently active</span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm backdrop-blur-sm">
                <CalendarDays className="h-4 w-4 text-blue-300" />
                <span className="font-semibold">{upcoming}</span>
                <span className="text-white/70">Upcoming</span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              size="lg"
              className="h-12 rounded-xl bg-[#f2b84b] px-6 font-bold text-[#5c201d] shadow-lg shadow-black/10 hover:bg-[#e5a933]"
            >
              <Link href="/admin/discount/create" className="flex items-center">
                <Plus className="mr-2 h-4 w-4" />
                Create Discount
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <p className="text-center text-xs text-white/55">
              Manage your promotional campaigns
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className="group relative overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#c89222]/20 dark:bg-[#351311]"
            >
              <div
                className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${stat.accent}`}
              />

              <CardContent className="flex items-center justify-between gap-3 p-5">
                <div className="min-w-0 space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f5dfb1]">
                    {stat.value}
                  </h2>

                  <p className="text-xs leading-5 text-muted-foreground">
                    {stat.description}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${stat.iconBg} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Discounts Table */}
      <Card className="overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm dark:border-[#c89222]/20 dark:bg-[#351311]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#c89222]/20 p-5 md:flex-row md:items-center md:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 dark:bg-[#f2b84b]/10">
              <Gift className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#5c201d] dark:text-[#f5dfb1]">
                All Discounts
              </h2>
              <p className="text-sm text-muted-foreground">
                Manage and monitor your promotional offers.
              </p>
            </div>
          </div>

          <Badge
            variant="outline"
            className="w-fit border-[#c89222]/40 bg-[#c89222]/10 px-3 py-1.5 text-[#74100d] dark:text-[#f2b84b]"
          >
            {total} {total === 1 ? "Discount" : "Discounts"}
          </Badge>
        </div>

        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#a80707]/10 dark:bg-[#f2b84b]/10">
                <TicketPercent className="h-9 w-9 text-[#a80707] dark:text-[#f2b84b]" />
              </div>

              <h3 className="text-xl font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                No discounts yet
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                You haven&apos;t created any promotional offers. Create your
                first discount to start managing your campaigns.
              </p>

              <Button className="mt-6 rounded-xl bg-[#a80707] font-semibold text-white hover:bg-[#74100d] dark:bg-[#f2b84b] dark:text-[#250b0a] dark:hover:bg-[#e5a933]">
                <Link href="/admin/discount/create">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Discount
                </Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#c89222]/15 bg-[#f2e9d6]/50 hover:bg-[#f2e9d6]/50 dark:bg-[#250b0a]/40 dark:hover:bg-[#250b0a]/40">
                    <TableHead className="h-12 pl-6 font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      Discount
                    </TableHead>
                    <TableHead className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      Coupon Code
                    </TableHead>
                    <TableHead className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      Discount Value
                    </TableHead>
                    <TableHead className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      Start Date
                    </TableHead>
                    <TableHead className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      End Date
                    </TableHead>
                    <TableHead className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      Status
                    </TableHead>
                    <TableHead className="pr-6 text-right font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {items.map((discount) => {
                    const status = getStatus(discount);

                    return (
                      <TableRow
                        key={discount.id}
                        className="group border-[#c89222]/10 transition-colors hover:bg-[#f2e9d6]/40 dark:hover:bg-[#250b0a]/40"
                      >
                        <TableCell className="py-4 pl-6">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 dark:bg-[#f2b84b]/10">
                              {discount.discountType === "PERCENTAGE" ? (
                                <Percent className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
                              ) : (
                                <IndianRupee className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="max-w-[200px] truncate font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                                {discount.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {discount.discountType === "PERCENTAGE"
                                  ? "Percentage offer"
                                  : "Fixed amount offer"}
                              </p>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#c89222]/50 bg-[#c89222]/10 px-3 py-1.5">
                            <Tag className="h-3.5 w-3.5 text-[#a80707] dark:text-[#f2b84b]" />
                            <span className="font-mono text-xs font-bold tracking-wider text-[#74100d] dark:text-[#f5dfb1]">
                              {discount.code}
                            </span>
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 font-bold text-emerald-700 dark:text-emerald-400">
                            {discount.discountType === "PERCENTAGE"
                              ? `${discount.value}% OFF`
                              : `₹${discount.value} OFF`}
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center gap-2 whitespace-nowrap text-sm text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5 text-[#c89222]" />
                            {formatDate(discount.startDate)}
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center gap-2 whitespace-nowrap text-sm text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5 text-[#c89222]" />
                            {formatDate(discount.endDate)}
                          </div>
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`w-fit gap-1.5 px-3 py-1 font-semibold ${statusStyles[status]}`}
                          >
                            <CircleDot className="h-3 w-3" />
                            {status}
                          </Badge>
                        </TableCell>

                        <TableCell className="pr-6 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="font-semibold text-[#a80707] hover:bg-[#a80707]/10 hover:text-[#74100d] dark:text-[#f2b84b] dark:hover:bg-[#f2b84b]/10 dark:hover:text-[#f5dfb1]"
                          >
                            <Link
                              href={`/admin/discount/${discount.id}`}
                              className="flex items-center"
                            >
                              View Details
                              <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>

        {items.length > 0 && (
          <div className="flex flex-col justify-between gap-3 border-t border-[#c89222]/20 bg-[#f2e9d6]/30 px-5 py-4 text-xs text-muted-foreground dark:bg-[#250b0a]/30 sm:flex-row sm:items-center md:px-6">
            <span>
              Showing {items.length}{" "}
              {items.length === 1 ? "discount" : "discounts"}
            </span>

            <Link
              href="/admin/discount/create"
              className="inline-flex items-center gap-1.5 font-semibold text-[#a80707] transition-colors hover:text-[#74100d] hover:underline dark:text-[#f2b84b] dark:hover:text-[#f5dfb1]"
            >
              Add another discount
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </Card>

      {/* Additional summary */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-[#c89222]/20 bg-[#fffdf8] p-5 dark:bg-[#351311]">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-500/10">
            <XCircle className="h-5 w-5 text-slate-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
              Inactive Discounts
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {inactive} manually disabled {inactive === 1 ? "offer" : "offers"}
            </p>
          </div>
          <div className="ml-auto text-2xl font-bold text-[#5c201d] dark:text-[#f5dfb1]">
            {inactive}
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-[#c89222]/20 bg-[#fffdf8] p-5 dark:bg-[#351311]">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c89222]/15">
            <Sparkles className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
              Campaign Overview
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {active} active · {upcoming} upcoming · {expired} expired
            </p>
          </div>
          <div className="ml-auto text-2xl font-bold text-[#a80707] dark:text-[#f2b84b]">
            {active + upcoming}
          </div>
        </div>
      </section>
    </main>
  );
}
