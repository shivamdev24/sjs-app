import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CreditCard,
  Receipt,
  Wallet,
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
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    case "PENDING":
    case "PROCESSING":
      return "bg-amber-50 text-amber-700 ring-amber-600/20";
    case "FAILED":
      return "bg-red-50 text-red-700 ring-red-600/20";
    case "REFUNDED":
    case "PARTIALLY_REFUNDED":
      return "bg-slate-100 text-slate-700 ring-slate-500/20";
    default:
      return "bg-slate-100 text-slate-700 ring-slate-500/20";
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
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <Link
            href="/dashboard"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Payment History
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View and track all your transactions.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <Wallet className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-slate-500">
                Successfully Paid
              </p>
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {currency(totalPaid)}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Receipt className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-slate-500">
                Successful Transactions
              </p>
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {paidCount}
            </p>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5 sm:p-6">
            <h2 className="font-bold text-slate-900">All Transactions</h2>
            <p className="mt-1 text-sm text-slate-500">
              {payments.length} transaction{payments.length === 1 ? "" : "s"}{" "}
              found
            </p>
          </div>

          {payments.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <CreditCard className="mx-auto h-10 w-10 text-slate-300" />
              <h3 className="mt-4 font-semibold text-slate-900">
                No payments yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Your transactions will appear here after you make a payment.
              </p>
              <Link
                href="/"
                className="mt-5 inline-flex rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {payments.map((payment) => {
                const relatedItem =
                  payment.order?.orderNumber ??
                  payment.matrimonialSubscription?.planName ??
                  (payment.matrimonialProfilePurchase
                    ? `Profile: ${payment.matrimonialProfilePurchase.matrimonialProfile.fullName}`
                    : null);

                return (
                  <div
                    key={payment.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-900">
                          {purposeLabel(payment.purpose)}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyle(payment.status)}`}
                        >
                          {payment.status.replaceAll("_", " ")}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600">
                        {relatedItem || payment.description || "Transaction"}
                      </p>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span>
                          {payment.createdAt.toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <span>Gateway: {payment.gateway || "N/A"}</span>
                        <span>
                          Method: {payment.method.replaceAll("_", " ")}
                        </span>
                      </div>

                      {payment.transactionId && (
                        <p className="break-all text-xs text-slate-400">
                          Transaction ID: {payment.transactionId}
                        </p>
                      )}

                      {payment.order && (
                        <Link
                          href="/dashboard/orders"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950"
                        >
                          View orders
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <p className="text-lg font-bold text-slate-900">
                        {currency(Number(payment.amount))}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {payment.currency}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
