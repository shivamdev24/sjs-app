import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Users,
  UserCheck,
  UserPlus,
  EyeOff,
  ShoppingBag,
  Crown,
  CreditCard,
  IndianRupee,
  ArrowUpRight,
  Clock,
  Heart,
  Settings,
  FileCheck,
  TrendingUp,
  CircleAlert,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Prisma } from "@/generated/prisma/client";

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
  }).format(date);

const statusStyles: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  DRAFT: "bg-amber-100 text-amber-700",
  HIDDEN: "bg-gray-100 text-gray-700",
  BLOCKED: "bg-red-100 text-red-700",
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-amber-100 text-amber-700",
  REFUNDED: "bg-red-100 text-red-700",
  EXPIRED: "bg-gray-100 text-gray-700",
  CANCELLED: "bg-red-100 text-red-700",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={`border-0 ${statusStyles[status] ?? "bg-muted text-muted-foreground"}`}
    >
      {status.replaceAll("_", " ")}
    </Badge>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  href,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  href: string;
}) {
  return (
    <Link href={href} className="block">
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">{title}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">
                {value}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {description}
              </p>
            </div>

            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <Icon className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs font-medium text-primary">
            View details <ArrowUpRight className="ml-1 size-3.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

const navigation = [
  {
    title: "All Profiles",
    description: "Browse and manage matrimonial profiles",
    href: "/admin/matrimonial/matrimonial-profiles",
    icon: Users,
  },
  //   {
  //     title: "Profile Approvals",
  //     description: "Review newly created draft profiles",
  //     href: "/admin/matrimonial/approvals",
  //     icon: FileCheck,
  //   },
  {
    title: "Profile Purchases",
    description: "Manage purchased profile access",
    href: "/admin/matrimonial/purchase",
    icon: ShoppingBag,
  },
  {
    title: "Subscriptions",
    description: "Manage membership plans and subscribers",
    href: "/admin/matrimonial/subscriptions",
    icon: Crown,
  },
  //   {
  //     title: "Payments",
  //     description: "View matrimonial payment transactions",
  //     href: "/admin/matrimonial/payments",
  //     icon: CreditCard,
  //   },
  {
    title: "Settings",
    description: "Manage pricing and matrimonial features",
    href: "/admin/matrimonial/settings",
    icon: Settings,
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

  // Build six-month analytics from actual database records.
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
      label: date.toLocaleDateString("en-IN", { month: "short" }),
      profiles,
      revenue: monthlyRevenue,
    };
  });

  const maxProfiles = Math.max(...monthlyData.map((item) => item.profiles), 1);

  const maxRevenue = Math.max(...monthlyData.map((item) => item.revenue), 1);

  const totalRevenue = Number(revenue._sum?.amount ?? 0);
  const pendingAttention = draftProfiles + pendingPurchases;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Heart className="size-4 text-rose-500" />
            Matrimonial Management
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight">
            Matrimonial Overview
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage profiles, purchases, memberships and payments.
          </p>
        </div>

        <Button>
          <Link href="/admin/matrimonial/matrimonial-profiles">
            <Users className="mr-2 size-4" />
            View all profiles
          </Link>
        </Button>
      </div>

      {/* Attention banner */}
      {pendingAttention > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold text-amber-900">
                Items requiring attention
              </p>
              <p className="mt-1 text-sm text-amber-800">
                {draftProfiles} draft profiles and {pendingPurchases} pending
                profile purchases.
              </p>
            </div>
          </div>

          <Button variant="outline" size="sm">
            <Link href="/admin/matrimonial/matrimonial-profiles">
              Review profiles
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      )}

      {/* Profile statistics */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground">
          PROFILE OVERVIEW
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Profiles"
            value={totalProfiles}
            description="All registered profiles"
            icon={Users}
            href="/admin/matrimonial/matrimonial-profiles"
          />

          <StatCard
            title="Active Profiles"
            value={activeProfiles}
            description="Currently active"
            icon={UserCheck}
            href="/admin/matrimonial/matrimonial-profiles?status=ACTIVE"
          />

          <StatCard
            title="Draft Profiles"
            value={draftProfiles}
            description="Awaiting review"
            icon={UserPlus}
            href="/admin/matrimonial/approvals"
          />

          <StatCard
            title="Hidden / Blocked"
            value={hiddenProfiles + blockedProfiles}
            description={`${hiddenProfiles} hidden · ${blockedProfiles} blocked`}
            icon={EyeOff}
            href="/admin/matrimonial/matrimonial-profiles"
          />
        </div>
      </section>

      {/* Revenue and membership */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground">
          REVENUE & MEMBERSHIPS
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value={currency(totalRevenue)}
            description="All paid matrimonial transactions"
            icon={IndianRupee}
            href="/admin/matrimonial/payments"
          />

          <StatCard
            title="Profile Purchases"
            value={totalPurchases}
            description={`${paidPurchases} paid · ${pendingPurchases} pending`}
            icon={ShoppingBag}
            href="/admin/matrimonial/purchase"
          />

          <StatCard
            title="Active Subscriptions"
            value={activeSubscriptions}
            description="Currently valid memberships"
            icon={Crown}
            href="/admin/matrimonial/subscriptions"
          />

          <StatCard
            title="Expired Subscriptions"
            value={expiredSubscriptions}
            description={`${cancelledSubscriptions} cancelled`}
            icon={Clock}
            href="/admin/matrimonial/subscriptions"
          />
        </div>
      </section>

      {/* Analytics */}
      <section className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="size-4 text-primary" />
              Profile Registrations
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              New profiles over the last six months
            </p>
          </CardHeader>

          <CardContent>
            <div className="flex h-48 items-end justify-between gap-3">
              {monthlyData.map((item) => (
                <div
                  key={item.label}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-medium">{item.profiles}</span>

                  <div className="flex h-32 w-full items-end justify-center">
                    <div
                      className="w-full max-w-12 rounded-t-md bg-primary transition-all"
                      style={{
                        height: `${Math.max(
                          (item.profiles / maxProfiles) * 100,
                          item.profiles ? 5 : 0,
                        )}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <IndianRupee className="size-4 text-primary" />
              Revenue Overview
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Paid matrimonial transactions over the last six months
            </p>
          </CardHeader>

          <CardContent>
            <div className="mb-4 text-2xl font-bold">
              {currency(totalRevenue)}
              <p className="mt-1 text-xs font-normal text-muted-foreground">
                Lifetime matrimonial revenue
              </p>
            </div>

            <div className="flex h-36 items-end justify-between gap-3">
              {monthlyData.map((item) => (
                <div
                  key={item.label}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex h-24 w-full items-end justify-center">
                    <div
                      className="w-full max-w-12 rounded-t-md bg-emerald-500"
                      style={{
                        height: `${Math.max(
                          (item.revenue / maxRevenue) * 100,
                          item.revenue ? 5 : 0,
                        )}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Recent profiles and purchases */}
      <section className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Registrations</CardTitle>

            <Button variant="ghost" size="sm">
              <Link href="/admin/matrimonial/matrimonial-profiles">
                View all <ArrowUpRight className="ml-1 size-4" />
              </Link>
            </Button>
          </CardHeader>

          <CardContent>
            {recentProfiles.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No matrimonial profiles registered yet.
              </p>
            ) : (
              <div className="divide-y">
                {recentProfiles.map((profile) => (
                  <Link
                    key={profile.id}
                    href={`/admin/matrimonial/matrimonial-profiles/${profile.id}`}
                    className="flex items-center justify-between gap-3 py-3 hover:bg-muted/40"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {profile.fullName}
                      </p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {profile.user.email}
                        {profile.city ? ` · ${profile.city}` : ""}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {dateFormat(profile.createdAt)}
                      </p>
                    </div>

                    <StatusBadge status={profile.status} />
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">
              Recent Profile Purchases
            </CardTitle>

            <Button variant="ghost" size="sm">
              <Link href="/admin/matrimonial/purchase">
                View all <ArrowUpRight className="ml-1 size-4" />
              </Link>
            </Button>
          </CardHeader>

          <CardContent>
            {recentPurchases.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No profile purchases yet.
              </p>
            ) : (
              <div className="divide-y">
                {recentPurchases.map((purchase) => (
                  <div
                    key={purchase.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {purchase.matrimonialProfile.fullName}
                      </p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {purchase.buyer.email}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {dateFormat(purchase.createdAt)}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="mb-1 text-sm font-semibold">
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
      </section>

      {/* Subscriptions and payments */}
      <section className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Subscriptions</CardTitle>
            <Button variant="ghost" size="sm">
              <Link href="/admin/matrimonial/subscriptions">
                View all <ArrowUpRight className="ml-1 size-4" />
              </Link>
            </Button>
          </CardHeader>

          <CardContent>
            {recentSubscriptions.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No subscriptions yet.
              </p>
            ) : (
              <div className="divide-y">
                {recentSubscriptions.map((subscription) => (
                  <div
                    key={subscription.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium">
                        {subscription.planName}
                      </p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {subscription.user.email}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Expires {dateFormat(subscription.expiresAt)}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="mb-1 text-sm font-semibold">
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

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Payments</CardTitle>
            <Button variant="ghost" size="sm">
              <Link href="/admin/matrimonial/payments">
                View all <ArrowUpRight className="ml-1 size-4" />
              </Link>
            </Button>
          </CardHeader>

          <CardContent>
            {recentPayments.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No successful payments yet.
              </p>
            ) : (
              <div className="divide-y">
                {recentPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {payment.user?.email ?? "Deleted user"}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {payment.purpose === "MATRIMONIAL_SUBSCRIPTION"
                          ? "Subscription"
                          : "Profile purchase"}
                        {" · "}
                        {payment.method.replaceAll("_", " ")}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {dateFormat(payment.createdAt)}
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-semibold text-green-700">
                      {currency(Number(payment.amount))}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Quick navigation */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground">
          MATRIMONIAL MANAGEMENT
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {navigation.map(({ title, description, href, icon: Icon }) => (
            <Link key={href} href={href}>
              <Card className="h-full transition-colors hover:border-primary/50 hover:bg-muted/30">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="rounded-xl bg-primary/10 p-3 text-primary">
                    <Icon className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {description}
                    </p>
                  </div>

                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
