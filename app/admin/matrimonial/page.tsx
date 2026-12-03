// import Link from "next/link";
// import { redirect } from "next/navigation";
// import {
//   Users,
//   UserCheck,
//   UserPlus,
//   EyeOff,
//   ShoppingBag,
//   Crown,
//   CreditCard,
//   IndianRupee,
//   ArrowUpRight,
//   Clock,
//   Heart,
//   Settings,
//   FileCheck,
//   TrendingUp,
//   CircleAlert,
// } from "lucide-react";

// import type { LucideIcon } from "lucide-react";

// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import type { Prisma } from "@/generated/prisma/client";

// const currency = (value: number | string) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(Number(value));

// const dateFormat = (date: Date) =>
//   new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   }).format(date);

// const statusStyles: Record<string, string> = {
//   ACTIVE: "bg-green-100 text-green-700",
//   DRAFT: "bg-amber-100 text-amber-700",
//   HIDDEN: "bg-gray-100 text-gray-700",
//   BLOCKED: "bg-red-100 text-red-700",
//   PAID: "bg-green-100 text-green-700",
//   PENDING: "bg-amber-100 text-amber-700",
//   REFUNDED: "bg-red-100 text-red-700",
//   EXPIRED: "bg-gray-100 text-gray-700",
//   CANCELLED: "bg-red-100 text-red-700",
// };

// function StatusBadge({ status }: { status: string }) {
//   return (
//     <Badge
//       variant="outline"
//       className={`border-0 ${statusStyles[status] ?? "bg-muted text-muted-foreground"}`}
//     >
//       {status.replaceAll("_", " ")}
//     </Badge>
//   );
// }

// function StatCard({
//   title,
//   value,
//   description,
//   icon: Icon,
//   href,
// }: {
//   title: string;
//   value: string | number;
//   description: string;
//   icon: LucideIcon;
//   href: string;
// }) {
//   return (
//     <Link href={href} className="block">
//       <Card className="transition-shadow hover:shadow-md">
//         <CardContent className="p-5">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <p className="text-sm text-muted-foreground">{title}</p>
//               <h3 className="mt-2 text-2xl font-bold tracking-tight">
//                 {value}
//               </h3>
//               <p className="mt-1 text-xs text-muted-foreground">
//                 {description}
//               </p>
//             </div>

//             <div className="rounded-xl bg-primary/10 p-3 text-primary">
//               <Icon className="size-5" />
//             </div>
//           </div>
//           <div className="mt-4 flex items-center text-xs font-medium text-primary">
//             View details <ArrowUpRight className="ml-1 size-3.5" />
//           </div>
//         </CardContent>
//       </Card>
//     </Link>
//   );
// }

// const navigation = [
//   {
//     title: "All Profiles",
//     description: "Browse and manage matrimonial profiles",
//     href: "/admin/matrimonial/matrimonial-profiles",
//     icon: Users,
//   },
//   //   {
//   //     title: "Profile Approvals",
//   //     description: "Review newly created draft profiles",
//   //     href: "/admin/matrimonial/approvals",
//   //     icon: FileCheck,
//   //   },
//   {
//     title: "Profile Purchases",
//     description: "Manage purchased profile access",
//     href: "/admin/matrimonial/purchase",
//     icon: ShoppingBag,
//   },
//   {
//     title: "Subscriptions",
//     description: "Manage membership plans and subscribers",
//     href: "/admin/matrimonial/subscriptions",
//     icon: Crown,
//   },
//   //   {
//   //     title: "Payments",
//   //     description: "View matrimonial payment transactions",
//   //     href: "/admin/matrimonial/payments",
//   //     icon: CreditCard,
//   //   },
//   {
//     title: "Settings",
//     description: "Manage pricing and matrimonial features",
//     href: "/admin/matrimonial/settings",
//     icon: Settings,
//   },
// ];

// export default async function MatrimonialDashboardPage() {
//   const currentUser = await getCurrentUser();

//   if (!currentUser) redirect("/login");

//   if (
//     !currentUser.isActive ||
//     !["ADMIN", "SUPER_ADMIN"].includes(currentUser.role)
//   ) {
//     redirect("/admin");
//   }

//   const now = new Date();
//   const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

//   const matrimonialPaymentFilter: Prisma.PaymentWhereInput = {
//     purpose: {
//       in: ["MATRIMONIAL_SUBSCRIPTION", "MATRIMONIAL_PROFILE_PURCHASE"],
//     },
//   };

//   const [
//     totalProfiles,
//     activeProfiles,
//     draftProfiles,
//     hiddenProfiles,
//     blockedProfiles,
//     totalPurchases,
//     paidPurchases,
//     pendingPurchases,
//     activeSubscriptions,
//     expiredSubscriptions,
//     cancelledSubscriptions,
//     totalSubscriptions,
//     revenue,
//     recentProfiles,
//     recentPurchases,
//     recentSubscriptions,
//     recentPayments,
//     monthlyProfiles,
//     monthlyPayments,
//   ] = await Promise.all([
//     prisma.matrimonialProfile.count(),

//     prisma.matrimonialProfile.count({
//       where: { status: "ACTIVE" },
//     }),

//     prisma.matrimonialProfile.count({
//       where: { status: "DRAFT" },
//     }),

//     prisma.matrimonialProfile.count({
//       where: { status: "HIDDEN" },
//     }),

//     prisma.matrimonialProfile.count({
//       where: { status: "BLOCKED" },
//     }),

//     prisma.matrimonialProfilePurchase.count(),

//     prisma.matrimonialProfilePurchase.count({
//       where: { status: "PAID" },
//     }),

//     prisma.matrimonialProfilePurchase.count({
//       where: { status: "PENDING" },
//     }),

//     prisma.matrimonialSubscription.count({
//       where: {
//         status: "ACTIVE",
//         expiresAt: { gt: now },
//       },
//     }),

//     prisma.matrimonialSubscription.count({
//       where: {
//         OR: [
//           { status: "EXPIRED" },
//           { status: "ACTIVE", expiresAt: { lte: now } },
//         ],
//       },
//     }),

//     prisma.matrimonialSubscription.count({
//       where: { status: "CANCELLED" },
//     }),

//     prisma.matrimonialSubscription.count(),

//     prisma.payment.aggregate({
//       where: {
//         ...matrimonialPaymentFilter,
//         status: "PAID",
//       },
//       _sum: { amount: true },
//     }),

//     prisma.matrimonialProfile.findMany({
//       take: 6,
//       orderBy: { createdAt: "desc" },
//       select: {
//         id: true,
//         fullName: true,
//         gender: true,
//         city: true,
//         status: true,
//         createdAt: true,
//         user: {
//           select: {
//             email: true,
//           },
//         },
//       },
//     }),

//     prisma.matrimonialProfilePurchase.findMany({
//       take: 5,
//       orderBy: { createdAt: "desc" },
//       select: {
//         id: true,
//         amount: true,
//         status: true,
//         createdAt: true,
//         buyer: {
//           select: {
//             email: true,
//           },
//         },
//         matrimonialProfile: {
//           select: {
//             id: true,
//             fullName: true,
//           },
//         },
//       },
//     }),

//     prisma.matrimonialSubscription.findMany({
//       take: 5,
//       orderBy: { createdAt: "desc" },
//       select: {
//         id: true,
//         planName: true,
//         amount: true,
//         status: true,
//         expiresAt: true,
//         createdAt: true,
//         user: {
//           select: {
//             email: true,
//           },
//         },
//       },
//     }),

//     prisma.payment.findMany({
//       where: {
//         ...matrimonialPaymentFilter,
//         status: "PAID",
//       },
//       take: 6,
//       orderBy: { createdAt: "desc" },
//       select: {
//         id: true,
//         amount: true,
//         purpose: true,
//         method: true,
//         transactionId: true,
//         createdAt: true,
//         user: {
//           select: {
//             email: true,
//           },
//         },
//       },
//     }),

//     prisma.matrimonialProfile.findMany({
//       where: { createdAt: { gte: sixMonthsAgo } },
//       select: { createdAt: true },
//     }),

//     prisma.payment.findMany({
//       where: {
//         ...matrimonialPaymentFilter,
//         status: "PAID",
//         createdAt: { gte: sixMonthsAgo },
//       },
//       select: {
//         amount: true,
//         createdAt: true,
//       },
//     }),
//   ]);

//   // Build six-month analytics from actual database records.
//   const monthlyData = Array.from({ length: 6 }, (_, index) => {
//     const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);

//     const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);

//     const profiles = monthlyProfiles.filter(
//       (item) => item.createdAt >= date && item.createdAt < nextMonth,
//     ).length;

//     const monthlyRevenue = monthlyPayments
//       .filter((item) => item.createdAt >= date && item.createdAt < nextMonth)
//       .reduce((sum, item) => sum + Number(item.amount), 0);

//     return {
//       label: date.toLocaleDateString("en-IN", { month: "short" }),
//       profiles,
//       revenue: monthlyRevenue,
//     };
//   });

//   const maxProfiles = Math.max(...monthlyData.map((item) => item.profiles), 1);

//   const maxRevenue = Math.max(...monthlyData.map((item) => item.revenue), 1);

//   const totalRevenue = Number(revenue._sum?.amount ?? 0);
//   const pendingAttention = draftProfiles + pendingPurchases;

//   return (
//     <div className="space-y-6 p-6">
//       {/* Header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//             <Heart className="size-4 text-rose-500" />
//             Matrimonial Management
//           </div>

//           <h1 className="mt-2 text-2xl font-bold tracking-tight">
//             Matrimonial Overview
//           </h1>

//           <p className="mt-1 text-sm text-muted-foreground">
//             Manage profiles, purchases, memberships and payments.
//           </p>
//         </div>

//         <Button>
//           <Link href="/admin/matrimonial/matrimonial-profiles">
//             <Users className="mr-2 size-4" />
//             View all profiles
//           </Link>
//         </Button>
//       </div>

//       {/* Attention banner */}
//       {pendingAttention > 0 && (
//         <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
//           <div className="flex items-start gap-3">
//             <CircleAlert className="mt-0.5 size-5 shrink-0 text-amber-600" />
//             <div>
//               <p className="font-semibold text-amber-900">
//                 Items requiring attention
//               </p>
//               <p className="mt-1 text-sm text-amber-800">
//                 {draftProfiles} draft profiles and {pendingPurchases} pending
//                 profile purchases.
//               </p>
//             </div>
//           </div>

//           <Button variant="outline" size="sm">
//             <Link href="/admin/matrimonial/matrimonial-profiles">
//               Review profiles
//               <ArrowUpRight className="ml-2 size-4" />
//             </Link>
//           </Button>
//         </div>
//       )}

//       {/* Profile statistics */}
//       <section className="space-y-3">
//         <h2 className="text-sm font-semibold text-muted-foreground">
//           PROFILE OVERVIEW
//         </h2>

//         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <StatCard
//             title="Total Profiles"
//             value={totalProfiles}
//             description="All registered profiles"
//             icon={Users}
//             href="/admin/matrimonial/matrimonial-profiles"
//           />

//           <StatCard
//             title="Active Profiles"
//             value={activeProfiles}
//             description="Currently active"
//             icon={UserCheck}
//             href="/admin/matrimonial/matrimonial-profiles?status=ACTIVE"
//           />

//           <StatCard
//             title="Draft Profiles"
//             value={draftProfiles}
//             description="Awaiting review"
//             icon={UserPlus}
//             href="/admin/matrimonial/approvals"
//           />

//           <StatCard
//             title="Hidden / Blocked"
//             value={hiddenProfiles + blockedProfiles}
//             description={`${hiddenProfiles} hidden · ${blockedProfiles} blocked`}
//             icon={EyeOff}
//             href="/admin/matrimonial/matrimonial-profiles"
//           />
//         </div>
//       </section>

//       {/* Revenue and membership */}
//       <section className="space-y-3">
//         <h2 className="text-sm font-semibold text-muted-foreground">
//           REVENUE & MEMBERSHIPS
//         </h2>

//         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <StatCard
//             title="Total Revenue"
//             value={currency(totalRevenue)}
//             description="All paid matrimonial transactions"
//             icon={IndianRupee}
//             href="/admin/matrimonial/payments"
//           />

//           <StatCard
//             title="Profile Purchases"
//             value={totalPurchases}
//             description={`${paidPurchases} paid · ${pendingPurchases} pending`}
//             icon={ShoppingBag}
//             href="/admin/matrimonial/purchase"
//           />

//           <StatCard
//             title="Active Subscriptions"
//             value={activeSubscriptions}
//             description="Currently valid memberships"
//             icon={Crown}
//             href="/admin/matrimonial/subscriptions"
//           />

//           <StatCard
//             title="Expired Subscriptions"
//             value={expiredSubscriptions}
//             description={`${cancelledSubscriptions} cancelled`}
//             icon={Clock}
//             href="/admin/matrimonial/subscriptions"
//           />
//         </div>
//       </section>

//       {/* Analytics */}
//       <section className="grid gap-4 xl:grid-cols-2">
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2 text-base">
//               <TrendingUp className="size-4 text-primary" />
//               Profile Registrations
//             </CardTitle>
//             <p className="text-xs text-muted-foreground">
//               New profiles over the last six months
//             </p>
//           </CardHeader>

//           <CardContent>
//             <div className="flex h-48 items-end justify-between gap-3">
//               {monthlyData.map((item) => (
//                 <div
//                   key={item.label}
//                   className="flex h-full flex-1 flex-col items-center justify-end gap-2"
//                 >
//                   <span className="text-xs font-medium">{item.profiles}</span>

//                   <div className="flex h-32 w-full items-end justify-center">
//                     <div
//                       className="w-full max-w-12 rounded-t-md bg-primary transition-all"
//                       style={{
//                         height: `${Math.max(
//                           (item.profiles / maxProfiles) * 100,
//                           item.profiles ? 5 : 0,
//                         )}%`,
//                       }}
//                     />
//                   </div>

//                   <span className="text-xs text-muted-foreground">
//                     {item.label}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2 text-base">
//               <IndianRupee className="size-4 text-primary" />
//               Revenue Overview
//             </CardTitle>
//             <p className="text-xs text-muted-foreground">
//               Paid matrimonial transactions over the last six months
//             </p>
//           </CardHeader>

//           <CardContent>
//             <div className="mb-4 text-2xl font-bold">
//               {currency(totalRevenue)}
//               <p className="mt-1 text-xs font-normal text-muted-foreground">
//                 Lifetime matrimonial revenue
//               </p>
//             </div>

//             <div className="flex h-36 items-end justify-between gap-3">
//               {monthlyData.map((item) => (
//                 <div
//                   key={item.label}
//                   className="flex h-full flex-1 flex-col items-center justify-end gap-2"
//                 >
//                   <div className="flex h-24 w-full items-end justify-center">
//                     <div
//                       className="w-full max-w-12 rounded-t-md bg-emerald-500"
//                       style={{
//                         height: `${Math.max(
//                           (item.revenue / maxRevenue) * 100,
//                           item.revenue ? 5 : 0,
//                         )}%`,
//                       }}
//                     />
//                   </div>

//                   <span className="text-xs text-muted-foreground">
//                     {item.label}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       </section>

//       {/* Recent profiles and purchases */}
//       <section className="grid gap-4 xl:grid-cols-2">
//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between">
//             <CardTitle className="text-base">Recent Registrations</CardTitle>

//             <Button variant="ghost" size="sm">
//               <Link href="/admin/matrimonial/matrimonial-profiles">
//                 View all <ArrowUpRight className="ml-1 size-4" />
//               </Link>
//             </Button>
//           </CardHeader>

//           <CardContent>
//             {recentProfiles.length === 0 ? (
//               <p className="py-8 text-center text-sm text-muted-foreground">
//                 No matrimonial profiles registered yet.
//               </p>
//             ) : (
//               <div className="divide-y">
//                 {recentProfiles.map((profile) => (
//                   <Link
//                     key={profile.id}
//                     href={`/admin/matrimonial/matrimonial-profiles/${profile.id}`}
//                     className="flex items-center justify-between gap-3 py-3 hover:bg-muted/40"
//                   >
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-medium">
//                         {profile.fullName}
//                       </p>
//                       <p className="mt-1 truncate text-xs text-muted-foreground">
//                         {profile.user.email}
//                         {profile.city ? ` · ${profile.city}` : ""}
//                       </p>
//                       <p className="mt-1 text-xs text-muted-foreground">
//                         {dateFormat(profile.createdAt)}
//                       </p>
//                     </div>

//                     <StatusBadge status={profile.status} />
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between">
//             <CardTitle className="text-base">
//               Recent Profile Purchases
//             </CardTitle>

//             <Button variant="ghost" size="sm">
//               <Link href="/admin/matrimonial/purchase">
//                 View all <ArrowUpRight className="ml-1 size-4" />
//               </Link>
//             </Button>
//           </CardHeader>

//           <CardContent>
//             {recentPurchases.length === 0 ? (
//               <p className="py-8 text-center text-sm text-muted-foreground">
//                 No profile purchases yet.
//               </p>
//             ) : (
//               <div className="divide-y">
//                 {recentPurchases.map((purchase) => (
//                   <div
//                     key={purchase.id}
//                     className="flex items-center justify-between gap-3 py-3"
//                   >
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-medium">
//                         {purchase.matrimonialProfile.fullName}
//                       </p>
//                       <p className="mt-1 truncate text-xs text-muted-foreground">
//                         {purchase.buyer.email}
//                       </p>
//                       <p className="mt-1 text-xs text-muted-foreground">
//                         {dateFormat(purchase.createdAt)}
//                       </p>
//                     </div>

//                     <div className="shrink-0 text-right">
//                       <p className="mb-1 text-sm font-semibold">
//                         {currency(Number(purchase.amount))}
//                       </p>
//                       <StatusBadge status={purchase.status} />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </section>

//       {/* Subscriptions and payments */}
//       <section className="grid gap-4 xl:grid-cols-2">
//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between">
//             <CardTitle className="text-base">Recent Subscriptions</CardTitle>
//             <Button variant="ghost" size="sm">
//               <Link href="/admin/matrimonial/subscriptions">
//                 View all <ArrowUpRight className="ml-1 size-4" />
//               </Link>
//             </Button>
//           </CardHeader>

//           <CardContent>
//             {recentSubscriptions.length === 0 ? (
//               <p className="py-8 text-center text-sm text-muted-foreground">
//                 No subscriptions yet.
//               </p>
//             ) : (
//               <div className="divide-y">
//                 {recentSubscriptions.map((subscription) => (
//                   <div
//                     key={subscription.id}
//                     className="flex items-center justify-between gap-3 py-3"
//                   >
//                     <div className="min-w-0">
//                       <p className="text-sm font-medium">
//                         {subscription.planName}
//                       </p>
//                       <p className="mt-1 truncate text-xs text-muted-foreground">
//                         {subscription.user.email}
//                       </p>
//                       <p className="mt-1 text-xs text-muted-foreground">
//                         Expires {dateFormat(subscription.expiresAt)}
//                       </p>
//                     </div>

//                     <div className="shrink-0 text-right">
//                       <p className="mb-1 text-sm font-semibold">
//                         {currency(Number(subscription.amount))}
//                       </p>
//                       <StatusBadge status={subscription.status} />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between">
//             <CardTitle className="text-base">Recent Payments</CardTitle>
//             <Button variant="ghost" size="sm">
//               <Link href="/admin/matrimonial/payments">
//                 View all <ArrowUpRight className="ml-1 size-4" />
//               </Link>
//             </Button>
//           </CardHeader>

//           <CardContent>
//             {recentPayments.length === 0 ? (
//               <p className="py-8 text-center text-sm text-muted-foreground">
//                 No successful payments yet.
//               </p>
//             ) : (
//               <div className="divide-y">
//                 {recentPayments.map((payment) => (
//                   <div
//                     key={payment.id}
//                     className="flex items-center justify-between gap-3 py-3"
//                   >
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-medium">
//                         {payment.user?.email ?? "Deleted user"}
//                       </p>
//                       <p className="mt-1 text-xs text-muted-foreground">
//                         {payment.purpose === "MATRIMONIAL_SUBSCRIPTION"
//                           ? "Subscription"
//                           : "Profile purchase"}
//                         {" · "}
//                         {payment.method.replaceAll("_", " ")}
//                       </p>
//                       <p className="mt-1 text-xs text-muted-foreground">
//                         {dateFormat(payment.createdAt)}
//                       </p>
//                     </div>

//                     <p className="shrink-0 text-sm font-semibold text-green-700">
//                       {currency(Number(payment.amount))}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </section>

//       {/* Quick navigation */}
//       <section className="space-y-3">
//         <h2 className="text-sm font-semibold text-muted-foreground">
//           MATRIMONIAL MANAGEMENT
//         </h2>

//         <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
//           {navigation.map(({ title, description, href, icon: Icon }) => (
//             <Link key={href} href={href}>
//               <Card className="h-full transition-colors hover:border-primary/50 hover:bg-muted/30">
//                 <CardContent className="flex items-center gap-4 p-4">
//                   <div className="rounded-xl bg-primary/10 p-3 text-primary">
//                     <Icon className="size-5" />
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <p className="text-sm font-semibold">{title}</p>
//                     <p className="mt-1 text-xs text-muted-foreground">
//                       {description}
//                     </p>
//                   </div>

//                   <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
//                 </CardContent>
//               </Card>
//             </Link>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Users,
  UserCheck,
  UserPlus,
  EyeOff,
  ShoppingBag,
  Crown,
  IndianRupee,
  ArrowUpRight,
  Clock,
  Heart,
  Settings,
  TrendingUp,
  CircleAlert,
  Sparkles,
  CalendarDays,
  CreditCard,
  Wallet,
  CheckCircle2,
  UserRound,
  FileCheck,
  ShieldCheck,
  Layers3,
  Activity,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { Prisma } from "@/generated/prisma/client";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const currency = (value: number | string) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value));

const dateFormat = (date: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);

const dateTimeFormat = (date: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(date);

const statusStyles: Record<string, string> = {
  ACTIVE:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400",
  DRAFT:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400",
  HIDDEN:
    "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-400",
  BLOCKED:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400",
  PAID: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400",
  PENDING:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400",
  REFUNDED:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400",
  EXPIRED:
    "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-400",
  CANCELLED:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={`gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[status] ?? "border-border bg-muted text-muted-foreground"}`}
    >
      <span
        className={`size-1.5 rounded-full ${
          status === "ACTIVE" || status === "PAID"
            ? "bg-emerald-500"
            : status === "PENDING" || status === "DRAFT"
              ? "bg-amber-500"
              : status === "BLOCKED" ||
                  status === "CANCELLED" ||
                  status === "REFUNDED"
                ? "bg-rose-500"
                : "bg-slate-400"
        }`}
      />
      {status.replaceAll("_", " ")}
    </Badge>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a80707] dark:text-[#f2b84b]">
            {eyebrow}
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">{title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  href,
  accent,
  iconBg,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  href: string;
  accent: string;
  iconBg: string;
}) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="relative h-full overflow-hidden rounded-2xl border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c89222]/50 hover:shadow-lg">
        <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />

        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground">
                {title}
              </p>
              <h3 className="mt-3 break-words text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                {value}
              </h3>
              <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                {description}
              </p>
            </div>

            <div
              className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${iconBg}`}
            >
              <Icon className="size-5" />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1 border-t border-border/60 pt-3 text-[11px] font-semibold text-[#a80707] dark:text-[#f2b84b]">
            View details
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
      <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
        <Icon className="size-5" />
      </div>
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

const navigation = [
  {
    title: "All Profiles",
    description: "Browse and manage matrimonial profiles",
    href: "/admin/matrimonial/matrimonial-profiles",
    icon: Users,
    color:
      "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]",
  },
  {
    title: "Profile Purchases",
    description: "Manage purchased profile access",
    href: "/admin/matrimonial/purchase",
    icon: ShoppingBag,
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Subscriptions",
    description: "Manage membership plans and subscribers",
    href: "/admin/matrimonial/subscriptions",
    icon: Crown,
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    title: "Settings",
    description: "Manage pricing and matrimonial features",
    href: "/admin/matrimonial/settings",
    icon: Settings,
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
];

export default async function MatrimonialDashboardPage() {
  const currentUser = await getCurrentUser();

  if (!currentUser) redirect("/login");

  if (
    !currentUser.isActive ||
    !["ADMIN", "SUPER_ADMIN"].includes(currentUser.role)
  ) {
    redirect("/admin");
  }

  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const matrimonialPaymentFilter: Prisma.PaymentWhereInput = {
    purpose: {
      in: ["MATRIMONIAL_SUBSCRIPTION", "MATRIMONIAL_PROFILE_PURCHASE"],
    },
  };

  const [
    totalProfiles,
    activeProfiles,
    draftProfiles,
    hiddenProfiles,
    blockedProfiles,
    totalPurchases,
    paidPurchases,
    pendingPurchases,
    activeSubscriptions,
    expiredSubscriptions,
    cancelledSubscriptions,
    totalSubscriptions,
    revenue,
    recentProfiles,
    recentPurchases,
    recentSubscriptions,
    recentPayments,
    monthlyProfiles,
    monthlyPayments,
  ] = await Promise.all([
    prisma.matrimonialProfile.count(),

    prisma.matrimonialProfile.count({
      where: { status: "ACTIVE" },
    }),

    prisma.matrimonialProfile.count({
      where: { status: "DRAFT" },
    }),

    prisma.matrimonialProfile.count({
      where: { status: "HIDDEN" },
    }),

    prisma.matrimonialProfile.count({
      where: { status: "BLOCKED" },
    }),

    prisma.matrimonialProfilePurchase.count(),

    prisma.matrimonialProfilePurchase.count({
      where: { status: "PAID" },
    }),

    prisma.matrimonialProfilePurchase.count({
      where: { status: "PENDING" },
    }),

    prisma.matrimonialSubscription.count({
      where: {
        status: "ACTIVE",
        expiresAt: { gt: now },
      },
    }),

    prisma.matrimonialSubscription.count({
      where: {
        OR: [
          { status: "EXPIRED" },
          { status: "ACTIVE", expiresAt: { lte: now } },
        ],
      },
    }),

    prisma.matrimonialSubscription.count({
      where: { status: "CANCELLED" },
    }),

    prisma.matrimonialSubscription.count(),

    prisma.payment.aggregate({
      where: {
        ...matrimonialPaymentFilter,
        status: "PAID",
      },
      _sum: { amount: true },
    }),

    prisma.matrimonialProfile.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        gender: true,
        city: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            email: true,
          },
        },
      },
    }),

    prisma.matrimonialProfilePurchase.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        amount: true,
        status: true,
        createdAt: true,
        buyer: {
          select: {
            email: true,
          },
        },
        matrimonialProfile: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    }),

    prisma.matrimonialSubscription.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        planName: true,
        amount: true,
        status: true,
        expiresAt: true,
        createdAt: true,
        user: {
          select: {
            email: true,
          },
        },
      },
    }),

    prisma.payment.findMany({
      where: {
        ...matrimonialPaymentFilter,
        status: "PAID",
      },
      take: 6,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        amount: true,
        purpose: true,
        method: true,
        transactionId: true,
        createdAt: true,
        user: {
          select: {
            email: true,
          },
        },
      },
    }),

    prisma.matrimonialProfile.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true },
    }),

    prisma.payment.findMany({
      where: {
        ...matrimonialPaymentFilter,
        status: "PAID",
        createdAt: { gte: sixMonthsAgo },
      },
      select: {
        amount: true,
        createdAt: true,
      },
    }),
  ]);

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);

    const profiles = monthlyProfiles.filter(
      (item) => item.createdAt >= date && item.createdAt < nextMonth,
    ).length;

    const monthlyRevenue = monthlyPayments
      .filter((item) => item.createdAt >= date && item.createdAt < nextMonth)
      .reduce((sum, item) => sum + Number(item.amount), 0);

    return {
      label: date.toLocaleDateString("en-IN", {
        month: "short",
        timeZone: "Asia/Kolkata",
      }),
      profiles,
      revenue: monthlyRevenue,
    };
  });

  const maxProfiles = Math.max(...monthlyData.map((item) => item.profiles), 1);
  const maxRevenue = Math.max(...monthlyData.map((item) => item.revenue), 1);

  const totalRevenue = Number(revenue._sum?.amount ?? 0);
  const pendingAttention = draftProfiles + pendingPurchases;

  const profileRate =
    totalProfiles > 0 ? Math.round((activeProfiles / totalProfiles) * 100) : 0;

  const paidPurchaseRate =
    totalPurchases > 0 ? Math.round((paidPurchases / totalPurchases) * 100) : 0;

  const profileBarColors = [
    "bg-[#a80707]",
    "bg-[#c89222]",
    "bg-orange-500",
    "bg-[#74100d]",
    "bg-amber-400",
    "bg-rose-500",
  ];

  const revenueBarColors = [
    "bg-emerald-500",
    "bg-teal-500",
    "bg-cyan-500",
    "bg-blue-500",
    "bg-indigo-500",
    "bg-violet-500",
  ];

  return (
    <main className="min-h-screen space-y-8 bg-[#f2e9d6]/50 p-4 dark:bg-[#250b0a] md:p-6 lg:p-8">
      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c201d] via-[#74100d] to-[#a80707] p-6 text-white shadow-xl shadow-[#5c201d]/15 md:p-8">
        <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-[#f2b84b]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-36 left-1/3 size-80 rounded-full bg-orange-500/15 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 top-0 h-full w-px rotate-12 bg-white/10" />

        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <Badge className="mb-5 gap-1.5 rounded-full border border-[#f2b84b]/40 bg-[#f2b84b]/15 px-3 py-1.5 text-[#ffe3a3] hover:bg-[#f2b84b]/15">
              <Sparkles className="size-3.5" />
              Matrimonial Management
            </Badge>

            <h1 className="text-3xl font-black tracking-tight md:text-4xl lg:text-5xl">
              Matrimonial Overview
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 md:text-base">
              Your central workspace for managing matrimonial profiles,
              purchases, memberships, and payment activity.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm">
                <Users className="size-4 text-[#f2b84b]" />
                <span className="font-semibold">{totalProfiles}</span>
                <span className="text-white/70">Profiles</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm">
                <CheckCircle2 className="size-4 text-emerald-300" />
                <span className="font-semibold">{activeProfiles}</span>
                <span className="text-white/70">Active</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm">
                <Crown className="size-4 text-[#f2b84b]" />
                <span className="font-semibold">{activeSubscriptions}</span>
                <span className="text-white/70">Memberships</span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              size="lg"
              className="h-12 rounded-xl bg-[#f2b84b] px-5 font-bold text-[#45130f] shadow-lg hover:bg-[#ffd277]"
            >
              <Link
                href="/admin/matrimonial/matrimonial-profiles"
                className="flex items-center gap-2"
              >
                <Users className="mr-2 size-4" />
                View All Profiles
                <ArrowUpRight className="ml-2 size-4" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-xl border-white/25 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white"
            >
              <Link
                href="/admin/matrimonial/subscriptions"
                className="flex items-center gap-2"
              >
                <Crown className="mr-2 size-4" />
                Manage Memberships
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
              Total Revenue
            </p>
            <p className="mt-1 text-xl font-bold text-[#ffe3a3]">
              {currency(totalRevenue)}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
              Profile Purchases
            </p>
            <p className="mt-1 text-xl font-bold">{totalPurchases}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
              Total Subscriptions
            </p>
            <p className="mt-1 text-xl font-bold">{totalSubscriptions}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
              Active Profile Rate
            </p>
            <p className="mt-1 text-xl font-bold">{profileRate}%</p>
          </div>
        </div>
      </section>

      {/* Attention banner */}
      {pendingAttention > 0 && (
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-300/70 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-500/10 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400">
              <CircleAlert className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-amber-950 dark:text-amber-300">
                Items requiring attention
              </p>
              <p className="mt-1 text-xs leading-5 text-amber-800 dark:text-amber-200/80">
                {draftProfiles} draft profiles and {pendingPurchases} pending
                profile purchases need review.
              </p>
            </div>
          </div>

          <Button
            size="sm"
            className="shrink-0 rounded-lg bg-amber-600 text-white hover:bg-amber-700"
          >
            <Link href="/admin/matrimonial/matrimonial-profiles">
              Review Profiles
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </section>
      )}

      {/* Profile statistics */}
      <section className="space-y-4">
        <SectionHeading
          eyebrow="People & Profiles"
          title="Profile Overview"
          description="Monitor profile registrations and account visibility."
          icon={Users}
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Profiles"
            value={totalProfiles}
            description="All registered matrimonial profiles"
            icon={Users}
            href="/admin/matrimonial/matrimonial-profiles"
            accent="bg-[#a80707]"
            iconBg="bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]"
          />

          <StatCard
            title="Active Profiles"
            value={activeProfiles}
            description={`${profileRate}% of all registered profiles`}
            icon={UserCheck}
            href="/admin/matrimonial/matrimonial-profiles?status=ACTIVE"
            accent="bg-emerald-500"
            iconBg="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />

          <StatCard
            title="Draft Profiles"
            value={draftProfiles}
            description="Profiles awaiting review"
            icon={UserPlus}
            href="/admin/matrimonial/approvals"
            accent="bg-amber-500"
            iconBg="bg-amber-500/10 text-amber-600 dark:text-amber-400"
          />

          <StatCard
            title="Hidden / Blocked"
            value={hiddenProfiles + blockedProfiles}
            description={`${hiddenProfiles} hidden · ${blockedProfiles} blocked`}
            icon={EyeOff}
            href="/admin/matrimonial/matrimonial-profiles"
            accent="bg-rose-500"
            iconBg="bg-rose-500/10 text-rose-600 dark:text-rose-400"
          />
        </div>
      </section>

      {/* Revenue and memberships */}
      <section className="space-y-4">
        <SectionHeading
          eyebrow="Business Performance"
          title="Revenue & Memberships"
          description="Track payments, purchases, and subscription activity."
          icon={Wallet}
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard
            title="Total Revenue"
            value={currency(totalRevenue)}
            description="All paid matrimonial transactions"
            icon={IndianRupee}
            href="/admin/matrimonial/payments"
            accent="bg-[#c89222]"
            iconBg="bg-[#c89222]/15 text-[#9a6a0b] dark:text-[#f2b84b]"
          />

          <StatCard
            title="Profile Purchases"
            value={totalPurchases}
            description={`${paidPurchases} paid · ${pendingPurchases} pending`}
            icon={ShoppingBag}
            href="/admin/matrimonial/purchase"
            accent="bg-blue-500"
            iconBg="bg-blue-500/10 text-blue-600 dark:text-blue-400"
          />

          <StatCard
            title="Active Subscriptions"
            value={activeSubscriptions}
            description="Currently valid memberships"
            icon={Crown}
            href="/admin/matrimonial/subscriptions"
            accent="bg-emerald-500"
            iconBg="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />

          <StatCard
            title="Expired Subscriptions"
            value={expiredSubscriptions}
            description={`${cancelledSubscriptions} cancelled`}
            icon={Clock}
            href="/admin/matrimonial/subscriptions"
            accent="bg-orange-500"
            iconBg="bg-orange-500/10 text-orange-600 dark:text-orange-400"
          />

          <StatCard
            title="Total Subscriptions"
            value={totalSubscriptions}
            description="All membership records"
            icon={Layers3}
            href="/admin/matrimonial/subscriptions"
            accent="bg-violet-500"
            iconBg="bg-violet-500/10 text-violet-600 dark:text-violet-400"
          />
        </div>
      </section>

      {/* Analytics */}
      <section className="space-y-4">
        <SectionHeading
          eyebrow="Performance Insights"
          title="Six-Month Analytics"
          description="Monthly profile registrations and paid revenue."
          icon={TrendingUp}
        />

        <div className="grid gap-5 xl:grid-cols-2">
          {/* Profile chart */}
          <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
            <CardHeader className="border-b border-border/60 bg-card px-5 py-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                      <UserRound className="size-4" />
                    </div>
                    Profile Registrations
                  </CardTitle>
                  <CardDescription className="mt-2 text-xs">
                    New profiles over the last six months
                  </CardDescription>
                </div>
                <Badge className="border-0 bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                  6 Months
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-5">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="text-3xl font-black tracking-tight">
                    {monthlyData.reduce((sum, item) => sum + item.profiles, 0)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Registrations in this period
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <Activity className="size-3.5" />
                  Monthly activity
                </div>
              </div>

              <div className="flex h-48 items-end justify-between gap-2 border-b border-border/60 pb-2 sm:gap-4">
                {monthlyData.map((item, index) => (
                  <div
                    key={`${item.label}-${index}`}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-[10px] font-bold tabular-nums text-muted-foreground">
                      {item.profiles}
                    </span>

                    <div className="flex h-32 w-full items-end justify-center">
                      <div
                        className={`w-full max-w-12 rounded-t-lg transition-all duration-500 ${profileBarColors[index % profileBarColors.length]}`}
                        style={{
                          height: `${Math.max(
                            (item.profiles / maxProfiles) * 100,
                            item.profiles ? 5 : 0,
                          )}%`,
                        }}
                        title={`${item.label}: ${item.profiles} profiles`}
                      />
                    </div>

                    <span className="text-[10px] font-medium text-muted-foreground">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                {[
                  { label: "Registrations", color: "bg-[#a80707]" },
                  { label: "Monthly activity", color: "bg-[#c89222]" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-1.5 text-[10px] text-muted-foreground"
                  >
                    <span className={`size-2 rounded-sm ${item.color}`} />
                    {item.label}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Revenue chart */}
          <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
            <CardHeader className="border-b border-border/60 bg-card px-5 py-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <IndianRupee className="size-4" />
                    </div>
                    Revenue Overview
                  </CardTitle>
                  <CardDescription className="mt-2 text-xs">
                    Paid matrimonial transactions by month
                  </CardDescription>
                </div>
                <Badge className="border-0 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  Paid
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-5">
              <div className="mb-5">
                <p className="text-3xl font-black tracking-tight">
                  {currency(totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Lifetime matrimonial revenue
                </p>
              </div>

              <div className="flex h-48 items-end justify-between gap-2 border-b border-border/60 pb-2 sm:gap-4">
                {monthlyData.map((item, index) => (
                  <div
                    key={`${item.label}-${index}`}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="max-w-full truncate text-[9px] font-bold tabular-nums text-muted-foreground sm:text-[10px]">
                      {item.revenue > 0
                        ? currency(item.revenue).replace("₹", "₹")
                        : "₹0"}
                    </span>

                    <div className="flex h-32 w-full items-end justify-center">
                      <div
                        className={`w-full max-w-12 rounded-t-lg transition-all duration-500 ${revenueBarColors[index % revenueBarColors.length]}`}
                        style={{
                          height: `${Math.max(
                            (item.revenue / maxRevenue) * 100,
                            item.revenue ? 5 : 0,
                          )}%`,
                        }}
                        title={`${item.label}: ${currency(item.revenue)}`}
                      />
                    </div>

                    <span className="text-[10px] font-medium text-muted-foreground">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="size-2 rounded-sm bg-emerald-500" />
                <span>Monthly paid revenue</span>
                <span className="ml-auto font-semibold text-foreground">
                  {currency(
                    monthlyData.reduce((sum, item) => sum + item.revenue, 0),
                  )}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Recent profiles and purchases */}
      <section className="space-y-4">
        <SectionHeading
          eyebrow="Latest Activity"
          title="Profiles & Purchases"
          description="A quick look at the latest registrations and profile purchases."
          icon={Activity}
        />

        <div className="grid gap-5 xl:grid-cols-2">
          {/* Recent profiles */}
          <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
              <div>
                <CardTitle className="text-sm font-bold">
                  Recent Registrations
                </CardTitle>
                <CardDescription className="mt-1 text-xs">
                  Latest matrimonial profiles
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-lg text-xs"
              >
                <Link
                  href="/admin/matrimonial/matrimonial-profiles"
                  className="flex items-center gap-2"
                >
                  View all
                  <ArrowUpRight className="ml-1 size-3.5" />
                </Link>
              </Button>
            </CardHeader>

            <CardContent className="p-0">
              {recentProfiles.length === 0 ? (
                <EmptyState
                  icon={Users}
                  title="No registrations yet"
                  description="New matrimonial profiles will appear here."
                />
              ) : (
                <div className="divide-y divide-border/60">
                  {recentProfiles.map((profile) => (
                    <Link
                      key={profile.id}
                      href={`/admin/matrimonial/matrimonial-profiles/${profile.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#c89222]/5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                          <UserRound className="size-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {profile.fullName}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted-foreground">
                            {profile.user?.email ?? "No email"}
                            {profile.city ? ` · ${profile.city}` : ""}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                            <CalendarDays className="size-3" />
                            {dateFormat(profile.createdAt)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <StatusBadge status={profile.status} />
                        <ArrowUpRight className="hidden size-3.5 text-muted-foreground sm:block" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent purchases */}
          <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
              <div>
                <CardTitle className="text-sm font-bold">
                  Recent Profile Purchases
                </CardTitle>
                <CardDescription className="mt-1 text-xs">
                  Latest profile access transactions
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-lg text-xs"
              >
                <Link
                  href="/admin/matrimonial/purchase"
                  className="flex items-center gap-2"
                >
                  View all
                  <ArrowUpRight className="ml-1 size-3.5" />
                </Link>
              </Button>
            </CardHeader>

            <CardContent className="p-0">
              {recentPurchases.length === 0 ? (
                <EmptyState
                  icon={ShoppingBag}
                  title="No purchases yet"
                  description="New profile purchases will appear here."
                />
              ) : (
                <div className="divide-y divide-border/60">
                  {recentPurchases.map((purchase) => (
                    <div
                      key={purchase.id}
                      className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#c89222]/5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          <ShoppingBag className="size-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {purchase.matrimonialProfile.fullName}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted-foreground">
                            {purchase.buyer.email}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                            <CalendarDays className="size-3" />
                            {dateFormat(purchase.createdAt)}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="mb-1 text-sm font-bold">
                          {currency(Number(purchase.amount))}
                        </p>
                        <StatusBadge status={purchase.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Subscriptions and payments */}
      <section className="space-y-4">
        <SectionHeading
          eyebrow="Financial Activity"
          title="Subscriptions & Payments"
          description="Review recent memberships and successful transactions."
          icon={CreditCard}
        />

        <div className="grid gap-5 xl:grid-cols-2">
          {/* Recent subscriptions */}
          <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
              <div>
                <CardTitle className="text-sm font-bold">
                  Recent Subscriptions
                </CardTitle>
                <CardDescription className="mt-1 text-xs">
                  Latest membership records
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-lg text-xs"
              >
                <Link
                  href="/admin/matrimonial/subscriptions"
                  className="flex items-center gap-2"
                >
                  View all
                  <ArrowUpRight className="ml-1 size-3.5" />
                </Link>
              </Button>
            </CardHeader>

            <CardContent className="p-0">
              {recentSubscriptions.length === 0 ? (
                <EmptyState
                  icon={Crown}
                  title="No subscriptions yet"
                  description="New membership records will appear here."
                />
              ) : (
                <div className="divide-y divide-border/60">
                  {recentSubscriptions.map((subscription) => (
                    <div
                      key={subscription.id}
                      className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#c89222]/5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                          <Crown className="size-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {subscription.planName}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted-foreground">
                            {subscription.user.email}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                            <CalendarDays className="size-3" />
                            Expires {dateFormat(subscription.expiresAt)}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="mb-1 text-sm font-bold">
                          {currency(Number(subscription.amount))}
                        </p>
                        <StatusBadge status={subscription.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent payments */}
          <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
              <div>
                <CardTitle className="text-sm font-bold">
                  Recent Payments
                </CardTitle>
                <CardDescription className="mt-1 text-xs">
                  Latest successful matrimonial payments
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-lg text-xs"
              >
                <Link
                  href="/admin/matrimonial/payments"
                  className="flex items-center gap-2"
                >
                  View all
                  <ArrowUpRight className="ml-1 size-3.5" />
                </Link>
              </Button>
            </CardHeader>

            <CardContent className="p-0">
              {recentPayments.length === 0 ? (
                <EmptyState
                  icon={CreditCard}
                  title="No successful payments"
                  description="Successful payment transactions will appear here."
                />
              ) : (
                <div className="divide-y divide-border/60">
                  {recentPayments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#c89222]/5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="size-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {payment.user?.email ?? "Deleted user"}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted-foreground">
                            {payment.purpose === "MATRIMONIAL_SUBSCRIPTION"
                              ? "Subscription"
                              : "Profile purchase"}
                            {" · "}
                            {payment.method.replaceAll("_", " ")}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                            <CalendarDays className="size-3" />
                            {dateTimeFormat(payment.createdAt)}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                        {currency(Number(payment.amount))}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick navigation */}
      <section className="space-y-4">
        <SectionHeading
          eyebrow="Quick Access"
          title="Matrimonial Management"
          description="Jump directly to the tools and sections you use most."
          icon={Settings}
        />

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {navigation.map(({ title, description, href, icon: Icon, color }) => (
            <Link key={href} href={href} className="group block">
              <Card className="h-full rounded-2xl border-border/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c89222]/50 hover:shadow-md">
                <CardContent className="flex items-center gap-3 p-4">
                  <div
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${color}`}
                  >
                    <Icon className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">{title}</p>
                    <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                      {description}
                    </p>
                  </div>

                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a80707] dark:group-hover:text-[#f2b84b]" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="flex flex-col gap-2 border-t border-[#c89222]/20 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Heart className="size-3.5 text-[#a80707] dark:text-[#f2b84b]" />
          <span className="font-semibold">Matrimonial Management</span>
          <span>·</span>
          <span>Refinix Admin</span>
        </div>
        <p>All figures reflect the latest available database records.</p>
      </div>
    </main>
  );
}
