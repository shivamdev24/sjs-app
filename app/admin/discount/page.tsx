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
} from "lucide-react";

export const instant = false;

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

  const stats = [
    {
      title: "Total Discounts",
      value: total,
      description: "All registered offers",
      icon: TicketPercent,
      iconBg: "bg-violet-100 dark:bg-violet-500/15",
      iconColor: "text-violet-600 dark:text-violet-400",
      accent: "from-violet-500 to-purple-500",
    },
    {
      title: "Active Discounts",
      value: active,
      description: "Currently available offers",
      icon: CheckCircle2,
      iconBg: "bg-emerald-100 dark:bg-emerald-500/15",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      accent: "from-emerald-500 to-teal-500",
    },
    {
      title: "Inactive Discounts",
      value: inactive,
      description: "Manually disabled offers",
      icon: XCircle,
      iconBg: "bg-slate-100 dark:bg-slate-500/15",
      iconColor: "text-slate-600 dark:text-slate-400",
      accent: "from-slate-400 to-slate-500",
    },
    {
      title: "Expired Discounts",
      value: expired,
      description: "Offers past their end date",
      icon: Clock,
      iconBg: "bg-rose-100 dark:bg-rose-500/15",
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
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400",
    Upcoming:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400",
    Expired:
      "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400",
    Inactive:
      "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-400",
  };

  return (
    <main className="min-h-screen space-y-8 bg-muted/20 p-4 md:p-8">
      {/* Header / Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-background p-6 text-black shadow-xl shadow-indigo-950/10 md:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <Badge className="mb-4 border border-white/20 bg-white/10 text-black hover:bg-white/10">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              Promotions & Offers
            </Badge>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Discount Management
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-black md:text-base">
              Create exclusive offers, manage coupon codes, and keep track of
              your promotional campaigns from one place.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-black">
              <span className="flex items-center gap-2">
                <TicketPercent className="h-4 w-4" />
                {total} Total Offers
              </span>
              <span className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                {active} Currently Active
              </span>
            </div>
          </div>

          <Button
            size="lg"
            className="shrink-0 bg-white font-semibold text-indigo-700 shadow-lg hover:bg-indigo-50"
          >
            <Link href="/admin/discount/create" className="flex items-center">
              <Plus className="mr-2 h-4 w-4" />
              Create Discount
            </Link>
          </Button>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className="group relative overflow-hidden border-border/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${stat.accent}`}
              />

              <CardContent className="flex items-center justify-between p-5">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold tracking-tight">
                    {stat.value}
                  </h2>

                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Discount Table */}
      <Card className="overflow-hidden border-border/60 shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b bg-card p-5 sm:flex-row sm:items-center md:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-500/15">
              <Tag className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight">
                All Discounts
              </h2>
              <p className="text-sm text-muted-foreground">
                Manage and monitor your promotional offers.
              </p>
            </div>
          </div>

          <Badge variant="secondary" className="w-fit px-3 py-1.5">
            {total} {total === 1 ? "Discount" : "Discounts"}
          </Badge>
        </div>

        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-500/10">
                <TicketPercent className="h-9 w-9 text-violet-600 dark:text-violet-400" />
              </div>

              <h3 className="text-xl font-bold">No discounts yet</h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                You haven&apos;t created any promotional offers. Create your
                first discount and start managing your campaigns.
              </p>

              <Button className="mt-6">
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
                  <TableRow className="bg-muted/40 hover:bg-muted/40">
                    <TableHead className="h-12 pl-6">Discount</TableHead>
                    <TableHead>Coupon Code</TableHead>
                    <TableHead>Discount Value</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="pr-6 text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {items.map((discount) => {
                    const status = getStatus(discount);

                    return (
                      <TableRow
                        key={discount.id}
                        className="group transition-colors hover:bg-muted/30"
                      >
                        <TableCell className="py-4 pl-6">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-500/10">
                              <TicketPercent className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                            </div>

                            <div className="min-w-0">
                              <p className="max-w-[200px] truncate font-semibold">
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
                          <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-violet-300 bg-violet-50 px-3 py-1.5 dark:border-violet-500/30 dark:bg-violet-500/10">
                            <Tag className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                            <span className="font-mono text-xs font-bold tracking-wider text-violet-700 dark:text-violet-300">
                              {discount.code}
                            </span>
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="inline-flex items-center rounded-lg bg-emerald-50 px-3 py-1.5 font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                            {discount.discountType === "PERCENTAGE"
                              ? `${discount.value}% OFF`
                              : `₹${discount.value} OFF`}
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {new Date(discount.startDate).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {new Date(discount.endDate).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </div>
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`w-fit px-3 py-1 font-semibold ${statusStyles[status]}`}
                          >
                            {status === "Active" && (
                              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            )}
                            {status}
                          </Badge>
                        </TableCell>

                        <TableCell className="pr-6 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="font-medium text-muted-foreground transition-colors hover:text-primary"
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
          <div className="flex flex-col justify-between gap-2 border-t bg-muted/20 px-5 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center md:px-6">
            <span>Showing {items.length} discounts</span>
            <Link
              href="/admin/discount/create"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              Add another discount
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        )}
      </Card>
    </main>
  );
}
