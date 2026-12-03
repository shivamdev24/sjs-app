// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { redirect } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   ArrowUpRight,
//   CreditCard,
//   Receipt,
//   Wallet,
// } from "lucide-react";
// import type { PaymentStatus } from "@/generated/prisma/client";

// const currency = (amount: number | string) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//   }).format(Number(amount));

// function statusStyle(status: PaymentStatus) {
//   switch (status) {
//     case "PAID":
//       return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
//     case "PENDING":
//     case "PROCESSING":
//       return "bg-amber-50 text-amber-700 ring-amber-600/20";
//     case "FAILED":
//       return "bg-red-50 text-red-700 ring-red-600/20";
//     case "REFUNDED":
//     case "PARTIALLY_REFUNDED":
//       return "bg-slate-100 text-slate-700 ring-slate-500/20";
//     default:
//       return "bg-slate-100 text-slate-700 ring-slate-500/20";
//   }
// }

// function purposeLabel(purpose: string) {
//   switch (purpose) {
//     case "ORDER":
//       return "Order payment";
//     case "MATRIMONIAL_SUBSCRIPTION":
//       return "Matrimonial subscription";
//     case "MATRIMONIAL_PROFILE_PURCHASE":
//       return "Matrimonial profile purchase";
//     default:
//       return purpose.replaceAll("_", " ");
//   }
// }

// export default async function PaymentHistoryPage() {
//   const user = await getCurrentUser();

//   if (!user) redirect("/login");

//   const payments = await prisma.payment.findMany({
//     where: { userId: user.id },
//     include: {
//       order: {
//         select: {
//           id: true,
//           orderNumber: true,
//         },
//       },
//       matrimonialSubscription: {
//         select: {
//           id: true,
//           planName: true,
//         },
//       },
//       matrimonialProfilePurchase: {
//         select: {
//           id: true,
//           matrimonialProfile: {
//             select: { fullName: true },
//           },
//         },
//       },
//     },
//     orderBy: { createdAt: "desc" },
//   });

//   const totalPaid = payments
//     .filter((payment) => payment.status === "PAID")
//     .reduce((total, payment) => total + Number(payment.amount), 0);

//   const paidCount = payments.filter(
//     (payment) => payment.status === "PAID",
//   ).length;

//   return (
//     <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-6xl space-y-8">
//         <div>
//           <Link
//             href="/dashboard"
//             className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to Dashboard
//           </Link>

//           <h1 className="text-3xl font-bold tracking-tight text-slate-900">
//             Payment History
//           </h1>
//           <p className="mt-2 text-sm text-slate-500">
//             View and track all your transactions.
//           </p>
//         </div>

//         <section className="grid gap-4 sm:grid-cols-2">
//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <div className="flex items-center gap-3">
//               <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
//                 <Wallet className="h-5 w-5" />
//               </div>
//               <p className="text-sm font-medium text-slate-500">
//                 Successfully Paid
//               </p>
//             </div>
//             <p className="mt-4 text-2xl font-bold text-slate-900">
//               {currency(totalPaid)}
//             </p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <div className="flex items-center gap-3">
//               <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
//                 <Receipt className="h-5 w-5" />
//               </div>
//               <p className="text-sm font-medium text-slate-500">
//                 Successful Transactions
//               </p>
//             </div>
//             <p className="mt-4 text-2xl font-bold text-slate-900">
//               {paidCount}
//             </p>
//           </div>
//         </section>

//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           <div className="border-b border-slate-200 p-5 sm:p-6">
//             <h2 className="font-bold text-slate-900">All Transactions</h2>
//             <p className="mt-1 text-sm text-slate-500">
//               {payments.length} transaction{payments.length === 1 ? "" : "s"}{" "}
//               found
//             </p>
//           </div>

//           {payments.length === 0 ? (
//             <div className="px-6 py-16 text-center">
//               <CreditCard className="mx-auto h-10 w-10 text-slate-300" />
//               <h3 className="mt-4 font-semibold text-slate-900">
//                 No payments yet
//               </h3>
//               <p className="mt-2 text-sm text-slate-500">
//                 Your transactions will appear here after you make a payment.
//               </p>
//               <Link
//                 href="/"
//                 className="mt-5 inline-flex rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
//               >
//                 Explore Products
//               </Link>
//             </div>
//           ) : (
//             <div className="divide-y divide-slate-100">
//               {payments.map((payment) => {
//                 const relatedItem =
//                   payment.order?.orderNumber ??
//                   payment.matrimonialSubscription?.planName ??
//                   (payment.matrimonialProfilePurchase
//                     ? `Profile: ${payment.matrimonialProfilePurchase.matrimonialProfile.fullName}`
//                     : null);

//                 return (
//                   <div
//                     key={payment.id}
//                     className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
//                   >
//                     <div className="min-w-0 space-y-2">
//                       <div className="flex flex-wrap items-center gap-2">
//                         <h3 className="font-semibold text-slate-900">
//                           {purposeLabel(payment.purpose)}
//                         </h3>
//                         <span
//                           className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyle(payment.status)}`}
//                         >
//                           {payment.status.replaceAll("_", " ")}
//                         </span>
//                       </div>

//                       <p className="text-sm text-slate-600">
//                         {relatedItem || payment.description || "Transaction"}
//                       </p>

//                       <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
//                         <span>
//                           {payment.createdAt.toLocaleDateString("en-IN", {
//                             day: "2-digit",
//                             month: "short",
//                             year: "numeric",
//                           })}
//                         </span>
//                         <span>Gateway: {payment.gateway || "N/A"}</span>
//                         <span>
//                           Method: {payment.method.replaceAll("_", " ")}
//                         </span>
//                       </div>

//                       {payment.transactionId && (
//                         <p className="break-all text-xs text-slate-400">
//                           Transaction ID: {payment.transactionId}
//                         </p>
//                       )}

//                       {payment.order && (
//                         <Link
//                           href="/dashboard/orders"
//                           className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950"
//                         >
//                           View orders
//                           <ArrowUpRight className="h-3 w-3" />
//                         </Link>
//                       )}
//                     </div>

//                     <div className="shrink-0 sm:text-right">
//                       <p className="text-lg font-bold text-slate-900">
//                         {currency(Number(payment.amount))}
//                       </p>
//                       <p className="mt-1 text-xs text-slate-400">
//                         {payment.currency}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Receipt,
  Wallet,
  ShieldCheck,
  ShoppingBag,
  Clock3,
} from "lucide-react";
import type { PaymentStatus } from "@/generated/prisma/client";

const currency = (amount: number | string) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(amount));

function statusStyle(status: PaymentStatus) {
  switch (status) {
    case "PAID":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PENDING":
    case "PROCESSING":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "FAILED":
      return "border-red-200 bg-red-50 text-red-700";
    case "REFUNDED":
    case "PARTIALLY_REFUNDED":
      return "border-slate-200 bg-slate-100 text-slate-700";
    default:
      return "border-slate-200 bg-slate-100 text-slate-700";
  }
}

function purposeLabel(purpose: string) {
  switch (purpose) {
    case "ORDER":
      return "Order payment";
    case "MATRIMONIAL_SUBSCRIPTION":
      return "Matrimonial subscription";
    case "MATRIMONIAL_PROFILE_PURCHASE":
      return "Matrimonial profile purchase";
    default:
      return purpose.replaceAll("_", " ");
  }
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatStatus(status: string) {
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function StatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold ${statusStyle(status)}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {formatStatus(status)}
    </span>
  );
}

export default async function PaymentHistoryPage() {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  const payments = await prisma.payment.findMany({
    where: { userId: user.id },
    include: {
      order: {
        select: {
          id: true,
          orderNumber: true,
        },
      },
      matrimonialSubscription: {
        select: {
          id: true,
          planName: true,
        },
      },
      matrimonialProfilePurchase: {
        select: {
          id: true,
          matrimonialProfile: {
            select: { fullName: true },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const totalPaid = payments
    .filter((payment) => payment.status === "PAID")
    .reduce((total, payment) => total + Number(payment.amount), 0);

  const paidCount = payments.filter(
    (payment) => payment.status === "PAID",
  ).length;

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Header */}
        <header>
          <Link
            href="/dashboard"
            className="group inline-flex items-center gap-2 rounded-full border border-[#e9e5dc] bg-white px-3.5 py-2 text-xs font-semibold text-gray-600 shadow-sm transition hover:border-[#741010]/30 hover:text-[#741010]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Dashboard
          </Link>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9b865c]">
                <Receipt className="h-4 w-4" />
                Account Activity
              </div>

              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#252b38] sm:text-3xl">
                Payment History
              </h1>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                View and track all your transactions in one place.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
              <ShieldCheck className="h-4 w-4 text-[#9b865c]" />
              Secure transaction records
            </div>
          </div>
        </header>

        {/* Summary cards */}
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-[#eae6de] bg-white p-5 shadow-[0_4px_24px_rgba(37,43,56,0.035)] sm:p-6">
            <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-emerald-50/80" />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Wallet className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Successful
                </span>
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-gray-400">
                Successfully Paid
              </p>

              <p className="mt-2 text-2xl font-bold tracking-tight text-[#252b38] sm:text-3xl">
                {currency(totalPaid)}
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Total amount across paid transactions
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#eae6de] bg-white p-5 shadow-[0_4px_24px_rgba(37,43,56,0.035)] sm:p-6">
            <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#741010]/[0.045]" />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#741010]/[0.07] text-[#741010]">
                  <Receipt className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#741010]/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#741010]">
                  Completed
                </span>
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-gray-400">
                Successful Transactions
              </p>

              <p className="mt-2 text-2xl font-bold tracking-tight text-[#252b38] sm:text-3xl">
                {paidCount}
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Number of successfully paid transactions
              </p>
            </div>
          </div>
        </section>

        {/* Transactions */}
        <section className="overflow-hidden rounded-3xl border border-[#eae6de] bg-white shadow-[0_4px_24px_rgba(37,43,56,0.035)]">
          <div className="flex flex-col gap-3 border-b border-[#eeeae3] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#741010]/[0.07] text-[#741010]">
                  <CreditCard className="h-4 w-4" />
                </div>
                <h2 className="text-base font-bold text-[#252b38]">
                  All Transactions
                </h2>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                {payments.length} transaction
                {payments.length === 1 ? "" : "s"} found
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#faf9f6] px-3 py-2 text-xs font-semibold text-gray-500">
              <Clock3 className="h-3.5 w-3.5" />
              Latest first
            </span>
          </div>

          {payments.length === 0 ? (
            <div className="px-5 py-16 text-center sm:px-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#faf9f6] text-gray-400">
                <CreditCard className="h-8 w-8" />
              </div>

              <h3 className="mt-5 text-base font-bold text-[#252b38]">
                No payments yet
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                Your transactions will appear here after you make a payment.
              </p>

              <Link
                href="/"
                className="group mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#741010]/10 transition hover:-translate-y-0.5 hover:bg-[#5d0d0d]"
              >
                <ShoppingBag className="h-4 w-4" />
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#eeeae3]">
              {payments.map((payment) => {
                const relatedItem =
                  payment.order?.orderNumber ??
                  payment.matrimonialSubscription?.planName ??
                  (payment.matrimonialProfilePurchase
                    ? `Profile: ${payment.matrimonialProfilePurchase.matrimonialProfile.fullName}`
                    : null);

                return (
                  <article
                    key={payment.id}
                    className="group px-5 py-5 transition-colors hover:bg-[#faf9f6]/70 sm:px-7 sm:py-6"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#eeeae3] bg-[#faf9f6] text-[#741010] transition group-hover:border-[#741010]/15 group-hover:bg-[#741010]/[0.06]">
                          {payment.status === "PAID" ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Receipt className="h-5 w-5" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-bold text-[#252b38]">
                              {purposeLabel(payment.purpose)}
                            </h3>
                            <StatusBadge status={payment.status} />
                          </div>

                          <p className="mt-1.5 break-words text-sm font-medium text-gray-600">
                            {relatedItem ||
                              payment.description ||
                              "Transaction"}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400">
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays className="h-3.5 w-3.5" />
                              {formatDate(payment.createdAt)}
                            </span>

                            <span>Gateway: {payment.gateway || "N/A"}</span>

                            <span>
                              Method: {payment.method.replaceAll("_", " ")}
                            </span>
                          </div>

                          {payment.transactionId && (
                            <p className="mt-2 break-all text-[11px] text-gray-400">
                              Transaction ID: {payment.transactionId}
                            </p>
                          )}

                          {payment.order && (
                            <Link
                              href="/dashboard/orders"
                              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#741010] transition hover:text-[#5d0d0d]"
                            >
                              View orders
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between border-t border-dashed border-[#eeeae3] pt-4 sm:min-w-[145px] sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                        <div className="sm:text-right">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            Amount
                          </p>
                          <p className="mt-1 text-lg font-bold tracking-tight text-[#252b38]">
                            {currency(Number(payment.amount))}
                          </p>
                          <p className="mt-0.5 text-[10px] font-medium text-gray-400">
                            {payment.currency}
                          </p>
                        </div>

                        <span className="text-[10px] font-medium text-gray-400 sm:hidden">
                          {formatStatus(payment.status)}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {payments.length > 0 && (
            <div className="border-t border-[#eeeae3] bg-[#faf9f6]/70 px-5 py-4 sm:px-7">
              <p className="flex items-center gap-2 text-xs text-gray-500">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#9b865c]" />
                Your transaction records are securely associated with your
                account.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
