// import prisma from "@/lib/prisma";
// import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

// export default async function MatrimonialSubscriptionsPage() {
//   await requireMatrimonialStaff();

//   const [subscriptions, total, active, expired, cancelled, paid, pending] =
//     await Promise.all([
//       prisma.matrimonialSubscription.findMany({
//         include: {
//           user: {
//             select: {
//               id: true,
//               username: true,
//               email: true,
//             },
//           },
//           payments: {
//             orderBy: { createdAt: "desc" },
//             take: 1,
//             select: {
//               id: true,
//               amount: true,
//               currency: true,
//               status: true,
//               gateway: true,
//               transactionId: true,
//               gatewayOrderId: true,
//               createdAt: true,
//               paidAt: true,
//             },
//           },
//         },
//         orderBy: { createdAt: "desc" },
//       }),

//       prisma.matrimonialSubscription.count(),
//       prisma.matrimonialSubscription.count({ where: { status: "ACTIVE" } }),
//       prisma.matrimonialSubscription.count({ where: { status: "EXPIRED" } }),
//       prisma.matrimonialSubscription.count({ where: { status: "CANCELLED" } }),
//       prisma.matrimonialSubscription.count({
//         where: { paymentStatus: "PAID" },
//       }),
//       prisma.matrimonialSubscription.count({
//         where: { paymentStatus: "PENDING" },
//       }),
//     ]);

//   return (
//     <main className="space-y-6 p-6">
//       <div>
//         <h1 className="text-2xl font-bold">Matrimonial Subscriptions</h1>
//         <p className="text-muted-foreground">
//           Manage subscription records, expiry dates, and payment information.
//         </p>
//       </div>

//       <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
//         <Stat label="Total" value={total} />
//         <Stat label="Active" value={active} />
//         <Stat label="Expired" value={expired} />
//         <Stat label="Cancelled" value={cancelled} />
//         <Stat label="Paid" value={paid} />
//         <Stat label="Payment Pending" value={pending} />
//       </div>

//       <div className="overflow-x-auto rounded-lg border">
//         <table className="w-full min-w-[1200px] text-sm">
//           <thead className="bg-muted/50">
//             <tr>
//               <th className="p-3 text-left">Subscriber</th>
//               <th className="p-3 text-left">Plan</th>
//               <th className="p-3 text-left">Amount</th>
//               <th className="p-3 text-left">Subscription</th>
//               <th className="p-3 text-left">Payment</th>
//               <th className="p-3 text-left">Transaction ID</th>
//               <th className="p-3 text-left">Start Date</th>
//               <th className="p-3 text-left">Expiry Date</th>
//               <th className="p-3 text-left">Created</th>
//             </tr>
//           </thead>

//           <tbody>
//             {subscriptions.map((subscription) => {
//               const payment = subscription.payments[0];

//               return (
//                 <tr key={subscription.id} className="border-t">
//                   <td className="p-3">
//                     <p className="font-medium">
//                       {subscription.user.username ?? "No username"}
//                     </p>
//                     <p className="text-muted-foreground">
//                       {subscription.user.email}
//                     </p>
//                   </td>

//                   <td className="p-3">
//                     <p className="font-medium">{subscription.planName}</p>
//                     <p className="text-muted-foreground">
//                       {subscription.planCode ?? "No plan code"}
//                     </p>
//                   </td>

//                   <td className="p-3 whitespace-nowrap">
//                     {subscription.amount.toFixed(2)}
//                   </td>

//                   <td className="p-3">
//                     <Status value={subscription.status} />
//                   </td>

//                   <td className="p-3">
//                     <div className="space-y-1">
//                       <Status value={subscription.paymentStatus} />
//                       {payment?.gateway && (
//                         <p className="text-muted-foreground">
//                           {payment.gateway}
//                         </p>
//                       )}
//                     </div>
//                   </td>

//                   <td className="p-3">
//                     <span className="font-mono text-xs">
//                       {payment?.transactionId ??
//                         subscription.paymentReference ??
//                         "—"}
//                     </span>
//                   </td>

//                   <td className="p-3 whitespace-nowrap">
//                     {subscription.startsAt.toLocaleDateString("en-IN")}
//                   </td>

//                   <td className="p-3 whitespace-nowrap">
//                     {subscription.expiresAt.toLocaleDateString("en-IN")}
//                   </td>

//                   <td className="p-3 whitespace-nowrap">
//                     {subscription.createdAt.toLocaleDateString("en-IN")}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>

//         {subscriptions.length === 0 && (
//           <p className="p-8 text-center text-muted-foreground">
//             No subscriptions found.
//           </p>
//         )}
//       </div>
//     </main>
//   );
// }

// function Stat({ label, value }: { label: string; value: number }) {
//   return (
//     <div className="rounded-lg border p-4">
//       <p className="text-sm text-muted-foreground">{label}</p>
//       <p className="text-2xl font-bold">{value}</p>
//     </div>
//   );
// }

// function Status({ value }: { value: string }) {
//   return (
//     <span className="inline-flex rounded-md border px-2 py-1 text-xs font-medium">
//       {value}
//     </span>
//   );
// }

import {
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  Crown,
  IndianRupee,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const statusStyles: Record<
  string,
  { label: string; className: string; dot: string }
> = {
  ACTIVE: {
    label: "Active",
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  EXPIRED: {
    label: "Expired",
    className:
      "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-500",
  },
  CANCELLED: {
    label: "Cancelled",
    className:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400",
    dot: "bg-red-500",
  },
  PAID: {
    label: "Paid",
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  PENDING: {
    label: "Pending",
    className:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  FAILED: {
    label: "Failed",
    className:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400",
    dot: "bg-red-500",
  },
  REFUNDED: {
    label: "Refunded",
    className:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-400",
    dot: "bg-blue-500",
  },
};

function formatCurrency(amount: number | string, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount));
}

export default async function MatrimonialSubscriptionsPage() {
  await requireMatrimonialStaff();

  const [subscriptions, total, active, expired, cancelled, paid, pending] =
    await Promise.all([
      prisma.matrimonialSubscription.findMany({
        include: {
          user: {
            select: {
              id: true,
              username: true,
              email: true,
            },
          },
          payments: {
            orderBy: { createdAt: "desc" },
            take: 1,
            select: {
              id: true,
              amount: true,
              currency: true,
              status: true,
              gateway: true,
              transactionId: true,
              gatewayOrderId: true,
              createdAt: true,
              paidAt: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),

      prisma.matrimonialSubscription.count(),
      prisma.matrimonialSubscription.count({ where: { status: "ACTIVE" } }),
      prisma.matrimonialSubscription.count({ where: { status: "EXPIRED" } }),
      prisma.matrimonialSubscription.count({ where: { status: "CANCELLED" } }),
      prisma.matrimonialSubscription.count({
        where: { paymentStatus: "PAID" },
      }),
      prisma.matrimonialSubscription.count({
        where: { paymentStatus: "PENDING" },
      }),
    ]);

  const stats = [
    {
      label: "Total Subscriptions",
      value: total,
      description: "All subscription records",
      icon: Users,
      iconClass:
        "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]",
      accent: "from-[#a80707] to-[#74100d]",
    },
    {
      label: "Active",
      value: active,
      description: "Currently active plans",
      icon: CheckCircle2,
      iconClass:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
      accent: "from-emerald-500 to-teal-500",
    },
    {
      label: "Expired",
      value: expired,
      description: "Expired memberships",
      icon: Clock,
      iconClass:
        "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
      accent: "from-slate-400 to-slate-600",
    },
    {
      label: "Cancelled",
      value: cancelled,
      description: "Cancelled memberships",
      icon: XCircle,
      iconClass: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
      accent: "from-red-500 to-rose-600",
    },
    {
      label: "Payments Paid",
      value: paid,
      description: "Successfully paid",
      icon: Wallet,
      iconClass:
        "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
      accent: "from-blue-500 to-indigo-500",
    },
    {
      label: "Payment Pending",
      value: pending,
      description: "Awaiting payment",
      icon: CreditCard,
      iconClass:
        "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
      accent: "from-amber-400 to-orange-500",
    },
  ];

  return (
    <main className="min-h-screen space-y-7 bg-[#f7f2e8]/50 p-4 dark:bg-[#1b0909] sm:p-6 lg:p-8">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c1010] via-[#8d0808] to-[#a80707] p-6 text-white shadow-xl shadow-[#5c1010]/10 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-[#f2b84b]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-4">
            <Badge className="border border-[#f2b84b]/30 bg-[#f2b84b]/15 text-[#ffda91] hover:bg-[#f2b84b]/15">
              <Crown className="mr-1.5 h-3.5 w-3.5" />
              MATRIMONIAL MEMBERSHIPS
            </Badge>

            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Matrimonial Subscriptions
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                Monitor membership plans, subscription expiry, and payment
                transactions across your matrimonial platform.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-sm">
              <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <Users className="h-4 w-4 text-[#f2b84b]" />
                {total.toLocaleString("en-IN")} Subscriptions
              </span>
              <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                {active.toLocaleString("en-IN")} Active
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
            <div className="rounded-xl bg-[#f2b84b]/15 p-3 text-[#f2b84b]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold">Subscription Management</p>
              <p className="mt-1 text-xs text-white/65">
                Payment and membership overview
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f5dfb1]">
            Subscription Overview
          </h2>
          <p className="text-sm text-muted-foreground">
            Membership and payment status at a glance
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border-[#e9ddc8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#51201d] dark:bg-[#2b1110]"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.accent}`}
                />
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f5dfb1]">
                        {stat.value.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.iconClass}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Subscription Table */}
      <Card className="overflow-hidden rounded-2xl border-[#e9ddc8] bg-white shadow-sm dark:border-[#51201d] dark:bg-[#2b1110]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee4d5] p-5 dark:border-[#51201d]">
          <div>
            <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f5dfb1]">
              All Subscriptions
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {subscriptions.length.toLocaleString("en-IN")} subscription
              {subscriptions.length === 1 ? "" : "s"} found
            </p>
          </div>

          <Badge
            variant="outline"
            className="border-[#c89222]/40 bg-[#c89222]/10 text-[#8b6415] dark:text-[#f2b84b]"
          >
            <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
            Latest First
          </Badge>
        </div>

        {subscriptions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1250px] text-sm">
              <thead>
                <tr className="bg-[#faf6ed] text-xs uppercase tracking-wider text-[#806b59] dark:bg-[#220d0c] dark:text-[#c9a98a]">
                  <th className="px-5 py-4 text-left font-semibold">
                    Subscriber
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Plan Details
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">Amount</th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Subscription
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">Payment</th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Transaction
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Start Date
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Expiry Date
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">Created</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#eee4d5] dark:divide-[#51201d]">
                {subscriptions.map((subscription) => {
                  const payment = subscription.payments[0];

                  return (
                    <tr
                      key={subscription.id}
                      className="transition-colors hover:bg-[#fdf9f1] dark:hover:bg-[#351514]"
                    >
                      {/* Subscriber */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                            <Users className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                              {subscription.user.username ?? "No username"}
                            </p>
                            <p className="mt-1 max-w-[190px] truncate text-xs text-muted-foreground">
                              {subscription.user.email}
                            </p>
                            <p className="mt-1 text-[10px] text-muted-foreground">
                              ID: {subscription.user.id.slice(0, 12)}...
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Plan */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Crown className="h-4 w-4 shrink-0 text-[#c89222]" />
                          <div>
                            <p className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                              {subscription.planName}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {subscription.planCode ?? "No plan code"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                          {formatCurrency(subscription.amount.toString())}
                        </p>
                      </td>

                      {/* Subscription Status */}
                      <td className="px-5 py-4">
                        <Status value={subscription.status} />
                      </td>

                      {/* Payment */}
                      <td className="px-5 py-4">
                        <div className="space-y-2">
                          <Status value={subscription.paymentStatus} />
                          {payment?.gateway && (
                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <CreditCard className="h-3.5 w-3.5" />
                              {payment.gateway}
                            </p>
                          )}
                          {payment?.paidAt && (
                            <p className="text-[10px] text-muted-foreground">
                              Paid: {dateFormatter.format(payment.paidAt)}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Transaction */}
                      <td className="px-5 py-4">
                        <div className="max-w-[180px] space-y-1">
                          <p
                            className="break-all font-mono text-xs text-foreground"
                            title={
                              payment?.transactionId ??
                              subscription.paymentReference ??
                              ""
                            }
                          >
                            {payment?.transactionId ??
                              subscription.paymentReference ??
                              "—"}
                          </p>
                          {payment?.gatewayOrderId && (
                            <p
                              className="break-all text-[10px] text-muted-foreground"
                              title={payment.gatewayOrderId}
                            >
                              Order: {payment.gatewayOrderId}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Start */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-muted-foreground">
                          <CalendarDays className="h-4 w-4 text-[#c89222]" />
                          {dateFormatter.format(subscription.startsAt)}
                        </div>
                      </td>

                      {/* Expiry */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-muted-foreground">
                          <Clock className="h-4 w-4 text-orange-500" />
                          {dateFormatter.format(subscription.expiresAt)}
                        </div>
                      </td>

                      {/* Created */}
                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap text-muted-foreground">
                          {dateFormatter.format(subscription.createdAt)}
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
              <Crown className="h-8 w-8" />
            </div>

            <h3 className="text-lg font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
              No subscriptions found
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Matrimonial subscriptions will appear here when members purchase a
              membership plan.
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee4d5] bg-[#faf6ed]/70 px-5 py-3 dark:border-[#51201d] dark:bg-[#220d0c]/60">
          <p className="text-xs text-muted-foreground">
            Showing {subscriptions.length.toLocaleString("en-IN")} records
          </p>
          <p className="text-xs text-muted-foreground">
            Sorted by subscription creation date
          </p>
        </div>
      </Card>
    </main>
  );
}

function Status({ value }: { value: string }) {
  const config = statusStyles[value] ?? {
    label: value,
    className:
      "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-500",
  };

  return (
    <Badge
      variant="outline"
      className={`inline-flex gap-1.5 rounded-full px-2.5 py-1 font-medium ${config.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </Badge>
  );
}
