// import prisma from "@/lib/prisma";
// import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

// export default async function MatrimonialPurchasesPage() {
//   await requireMatrimonialStaff();

//   const [purchases, total, paid, pending, refunded] = await Promise.all([
//     prisma.matrimonialProfilePurchase.findMany({
//       include: {
//         buyer: {
//           select: {
//             id: true,
//             username: true,
//             email: true,
//           },
//         },
//         matrimonialProfile: {
//           select: {
//             id: true,
//             fullName: true,
//             status: true,
//           },
//         },
//         payments: {
//           orderBy: { createdAt: "desc" },
//           take: 1,
//           select: {
//             id: true,
//             amount: true,
//             currency: true,
//             status: true,
//             gateway: true,
//             transactionId: true,
//             gatewayOrderId: true,
//             createdAt: true,
//             paidAt: true,
//           },
//         },
//       },
//       orderBy: { createdAt: "desc" },
//     }),

//     prisma.matrimonialProfilePurchase.count(),
//     prisma.matrimonialProfilePurchase.count({ where: { status: "PAID" } }),
//     prisma.matrimonialProfilePurchase.count({ where: { status: "PENDING" } }),
//     prisma.matrimonialProfilePurchase.count({ where: { status: "REFUNDED" } }),
//   ]);

//   return (
//     <main className="space-y-6 p-6">
//       <div>
//         <h1 className="text-2xl font-bold">Matrimonial Profile Purchases</h1>
//         <p className="text-muted-foreground">
//           View individual profile purchases and their payment transactions.
//         </p>
//       </div>

//       <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//         <Stat label="Total Purchases" value={total} />
//         <Stat label="Paid" value={paid} />
//         <Stat label="Pending" value={pending} />
//         <Stat label="Refunded" value={refunded} />
//       </div>

//       <div className="overflow-x-auto rounded-lg border">
//         <table className="w-full min-w-[1100px] text-sm">
//           <thead className="bg-muted/50">
//             <tr>
//               <th className="p-3 text-left">Buyer</th>
//               <th className="p-3 text-left">Purchased Profile</th>
//               <th className="p-3 text-left">Amount</th>
//               <th className="p-3 text-left">Purchase Status</th>
//               <th className="p-3 text-left">Payment</th>
//               <th className="p-3 text-left">Transaction ID</th>
//               <th className="p-3 text-left">Purchase Date</th>
//               <th className="p-3 text-left">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {purchases.map((purchase) => {
//               const payment = purchase.payments[0];

//               return (
//                 <tr key={purchase.id} className="border-t">
//                   <td className="p-3">
//                     <p className="font-medium">
//                       {purchase.buyer.username ?? "No username"}
//                     </p>
//                     <p className="text-muted-foreground">
//                       {purchase.buyer.email}
//                     </p>
//                   </td>

//                   <td className="p-3">
//                     <p className="font-medium">
//                       {purchase.matrimonialProfile.fullName}
//                     </p>
//                     <p className="text-muted-foreground">
//                       Profile: {purchase.matrimonialProfile.status}
//                     </p>
//                   </td>

//                   <td className="p-3 whitespace-nowrap">
//                     {purchase.amount.toFixed(2)}
//                   </td>

//                   <td className="p-3">
//                     <Status value={purchase.status} />
//                   </td>

//                   <td className="p-3">
//                     {payment ? (
//                       <div className="space-y-1">
//                         <Status value={payment.status} />
//                         <p className="text-muted-foreground">
//                           {payment.gateway ?? "Manual"}
//                         </p>
//                       </div>
//                     ) : (
//                       <span className="text-muted-foreground">
//                         No payment record
//                       </span>
//                     )}
//                   </td>

//                   <td className="p-3">
//                     <span className="font-mono text-xs">
//                       {payment?.transactionId ?? "—"}
//                     </span>
//                   </td>

//                   <td className="p-3 whitespace-nowrap">
//                     {purchase.createdAt.toLocaleDateString("en-IN")}
//                   </td>

//                   <td className="p-3">
//                     <Link
//                       href={`/admin/matrimonial-profiles/${purchase.matrimonialProfile.id}`}
//                       className="font-medium text-primary"
//                     >
//                       View Profile
//                     </Link>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>

//         {purchases.length === 0 && (
//           <p className="p-8 text-center text-muted-foreground">
//             No profile purchases found.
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

// import Link from "next/link";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  IndianRupee,
  Receipt,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

const currencyFormatter = (amount: number, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);

const purchaseStatusStyles: Record<string, string> = {
  PAID: "border-green-500/25 bg-green-500/10 text-green-700 dark:text-green-400",
  PENDING:
    "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  REFUNDED:
    "border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-400",
  FAILED: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-400",
  CANCELLED:
    "border-gray-500/25 bg-gray-500/10 text-gray-600 dark:text-gray-400",
};

const profileStatusStyles: Record<string, string> = {
  ACTIVE: "bg-green-500/10 text-green-700 dark:text-green-400",
  DRAFT: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  HIDDEN: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
  BLOCKED: "bg-red-500/10 text-red-700 dark:text-red-400",
};

function Status({ value }: { value: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        purchaseStatusStyles[value] ??
        "border-gray-500/20 bg-gray-500/10 text-gray-600 dark:text-gray-400"
      }`}
    >
      {value.replaceAll("_", " ")}
    </span>
  );
}

function ProfileStatus({ value }: { value: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ${
        profileStatusStyles[value] ??
        "bg-gray-500/10 text-gray-600 dark:text-gray-400"
      }`}
    >
      {value.replaceAll("_", " ")}
    </span>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
  color,
  description,
}: {
  label: string;
  value: number;
  icon: typeof ShoppingBag;
  color: "maroon" | "green" | "amber" | "purple";
  description: string;
}) {
  const styles = {
    maroon: {
      icon: "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]",
      bar: "bg-[#a80707] dark:bg-[#f2b84b]",
    },
    green: {
      icon: "bg-green-500/10 text-green-600 dark:text-green-400",
      bar: "bg-green-500",
    },
    amber: {
      icon: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      bar: "bg-amber-500",
    },
    purple: {
      icon: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      bar: "bg-purple-500",
    },
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#e8d8b9] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#917969] dark:text-[#c7a99b]">
            {label}
          </p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#fff4df]">
            {value.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-[#a58d7b] dark:text-[#bda394]">
            {description}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${styles[color].icon}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 h-1 w-full ${styles[color].bar}`}
      />
    </div>
  );
}

export default async function MatrimonialPurchasesPage() {
  await requireMatrimonialStaff();

  const [purchases, total, paid, pending, refunded] = await Promise.all([
    prisma.matrimonialProfilePurchase.findMany({
      include: {
        buyer: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        matrimonialProfile: {
          select: {
            id: true,
            fullName: true,
            status: true,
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

    prisma.matrimonialProfilePurchase.count(),
    prisma.matrimonialProfilePurchase.count({ where: { status: "PAID" } }),
    prisma.matrimonialProfilePurchase.count({ where: { status: "PENDING" } }),
    prisma.matrimonialProfilePurchase.count({ where: { status: "REFUNDED" } }),
  ]);

  return (
    <main className="min-h-screen space-y-7 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#fff4df] md:p-7">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5c1717] via-[#811d1d] to-[#a80707] p-6 text-white shadow-lg shadow-[#5c201d]/10 md:p-8">
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 right-40 h-52 w-52 rounded-full bg-[#e9a83b]/15 blur-2xl" />

        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full border border-[#f5c76b]/30 bg-[#f5c76b]/15 p-2">
              <ShoppingBag className="h-4 w-4 text-[#f5c76b]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5d28c]">
              Matrimonial Management
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Profile Purchases
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
                Monitor individual profile purchases, buyer information, payment
                transactions, and refund activity.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="rounded-lg bg-[#f5c76b]/20 p-2">
                <Receipt className="h-5 w-5 text-[#f5c76b]" />
              </div>
              <div>
                <p className="text-lg font-bold">
                  {total.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-white/65">Total transactions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Total Purchases"
          value={total}
          icon={ShoppingBag}
          color="maroon"
          description="All recorded purchases"
        />
        <Stat
          label="Paid Purchases"
          value={paid}
          icon={CheckCircle2}
          color="green"
          description="Successfully completed"
        />
        <Stat
          label="Pending Purchases"
          value={pending}
          icon={Clock3}
          color="amber"
          description="Awaiting payment"
        />
        <Stat
          label="Refunded Purchases"
          value={refunded}
          icon={RefreshCcw}
          color="purple"
          description="Payments refunded"
        />
      </section>

      {/* Purchase Table */}
      <section className="overflow-hidden rounded-2xl border border-[#e8d8b9] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#eadcc5] p-5 dark:border-[#57302b] sm:flex-row sm:items-center">
          <div>
            <h2 className="flex items-center gap-2 font-semibold">
              <Receipt className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
              Purchase Transactions
            </h2>
            <p className="mt-1 text-xs text-[#917969] dark:text-[#bda394]">
              Complete purchase and payment history
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg bg-[#faf3e5] px-3 py-2 text-xs font-medium text-[#856b5e] dark:bg-[#1b0909] dark:text-[#c7a99b] sm:self-auto">
            <Wallet className="h-4 w-4 text-[#c89222]" />
            {purchases.length} records
          </div>
        </div>

        {purchases.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="rounded-2xl bg-[#a80707]/10 p-5 dark:bg-[#f2b84b]/10">
              <ShoppingBag className="h-9 w-9 text-[#a80707] dark:text-[#f2b84b]" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">
              No profile purchases found
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[#917969] dark:text-[#bda394]">
              Profile purchase records will appear here when users unlock
              matrimonial profiles.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1250px] text-sm">
              <thead>
                <tr className="bg-[#faf6ed] text-[11px] uppercase tracking-wider text-[#856b5e] dark:bg-[#1b0909] dark:text-[#c7a99b]">
                  <th className="px-5 py-4 text-left font-semibold">Buyer</th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Purchased Profile
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">Amount</th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Purchase Status
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Payment Details
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Transaction ID
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Purchase Date
                  </th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f0e5d3] dark:divide-[#57302b]">
                {purchases.map((purchase) => {
                  const payment = purchase.payments[0];

                  return (
                    <tr
                      key={purchase.id}
                      className="transition-colors hover:bg-[#fdf9f1] dark:hover:bg-[#351614]"
                    >
                      {/* Buyer */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 text-sm font-bold text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                            {(
                              purchase.buyer.username ??
                              purchase.buyer.email ??
                              "U"
                            )
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="font-semibold text-[#5c201d] dark:text-[#fff4df]">
                              {purchase.buyer.username ?? "No username"}
                            </p>
                            <p className="mt-1 max-w-[180px] truncate text-xs text-[#917969] dark:text-[#bda394]">
                              {purchase.buyer.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Purchased Profile */}
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#5c201d] dark:text-[#fff4df]">
                          {purchase.matrimonialProfile.fullName}
                        </p>
                        <div className="mt-1.5">
                          <ProfileStatus
                            value={purchase.matrimonialProfile.status}
                          />
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap font-bold text-[#5c201d] dark:text-[#fff4df]">
                          {currencyFormatter(Number(purchase.amount))}
                        </p>
                        <p className="mt-1 text-[10px] text-[#a58d7b] dark:text-[#bda394]">
                          Purchase amount
                        </p>
                      </td>

                      {/* Purchase Status */}
                      <td className="px-5 py-4">
                        <Status value={purchase.status} />
                      </td>

                      {/* Payment */}
                      <td className="px-5 py-4">
                        {payment ? (
                          <div className="space-y-2">
                            <Status value={payment.status} />
                            <p className="flex items-center gap-1.5 text-xs text-[#917969] dark:text-[#bda394]">
                              <CreditCard className="h-3.5 w-3.5" />
                              {payment.gateway ?? "Manual"}
                            </p>
                            {payment.paidAt && (
                              <p className="text-[10px] text-green-700 dark:text-green-400">
                                Paid: {dateFormatter.format(payment.paidAt)}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-[#a58d7b] dark:text-[#bda394]">
                            No payment record
                          </span>
                        )}
                      </td>

                      {/* Transaction */}
                      <td className="px-5 py-4">
                        <div className="max-w-[180px] space-y-1">
                          <p
                            className="truncate font-mono text-xs text-[#5c201d] dark:text-[#fff4df]"
                            title={payment?.transactionId ?? undefined}
                          >
                            {payment?.transactionId ?? "—"}
                          </p>
                          {payment?.gatewayOrderId && (
                            <p
                              className="truncate font-mono text-[10px] text-[#a58d7b] dark:text-[#bda394]"
                              title={payment.gatewayOrderId}
                            >
                              Order: {payment.gatewayOrderId}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-xs text-[#856b5e] dark:text-[#c7a99b]">
                          <CalendarDays className="h-4 w-4 text-[#c89222]" />
                          {dateFormatter.format(purchase.createdAt)}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/admin/matrimonial/matrimonial-profiles/${purchase.matrimonialProfile.id}`}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#e8d8b9] bg-[#faf6ed] px-3 py-2 text-xs font-semibold text-[#811d1d] transition hover:border-[#a80707] hover:bg-[#a80707] hover:text-white dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#f2b84b] dark:hover:border-[#f2b84b] dark:hover:bg-[#f2b84b] dark:hover:text-[#35100d]"
                        >
                          View Profile
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {purchases.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-[#eadcc5] bg-[#faf6ed] px-5 py-3 text-xs text-[#917969] dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#bda394] sm:flex-row sm:items-center sm:justify-between">
            <span>Showing {purchases.length} purchase records</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#c89222]" />
              Matrimonial purchase records
            </span>
          </div>
        )}
      </section>
    </main>
  );
}
