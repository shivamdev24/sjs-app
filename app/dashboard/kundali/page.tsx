import Link from "next/link";
import { redirect } from "next/navigation";
import {
  CalendarDays,
  Clock3,
  Eye,
  FileText,
  MapPin,
  Plus,
  Sparkles,
  Wallet,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

const preparationLabels = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
} as const;

const paymentLabels = {
  PENDING: "Payment Pending",
  PROCESSING: "Processing",
  PAID: "Paid",
  FAILED: "Payment Failed",
  REFUNDED: "Refunded",
  PARTIALLY_REFUNDED: "Partially Refunded",
} as const;

function getPreparationStyle(status: string) {
  switch (status) {
    case "COMPLETED":
      return "bg-green-50 text-green-700";
    case "IN_PROGRESS":
      return "bg-blue-50 text-blue-700";
    default:
      return "bg-amber-50 text-amber-700";
  }
}

function getPaymentStyle(status: string) {
  switch (status) {
    case "PAID":
      return "bg-green-50 text-green-700";
    case "FAILED":
    case "REFUNDED":
      return "bg-red-50 text-red-700";
    default:
      return "bg-amber-50 text-amber-700";
  }
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatAmount(amount: unknown) {
  if (amount === null || amount === undefined) return null;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

function getKundaliType(type: string) {
  switch (type) {
    case "FREE":
      return "Free Kundali";
    case "PAID_PDF":
      return "Paid PDF Kundali";
    case "PAID_PHYSICAL":
      return "Physical Kundali";
    case "PAID_BOTH":
      return "PDF + Physical Kundali";
    default:
      return "Kundali";
  }
}

export default async function KundaliPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const records = await prisma.kundaliRecord.findMany({
    where: {
      userId: user.id,
    },
    select: {
      id: true,
      fullName: true,
      gender: true,
      birthDate: true,
      birthTime: true,
      birthPlace: true,
      type: true,
      deliveryMethod: true,
      preparationStatus: true,
      paymentStatus: true,
      amount: true,
      pdfUrl: true,
      emailStatus: true,
      courierStatus: true,
      trackingNumber: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const totalRecords = records.length;
  const completedRecords = records.filter(
    (record) => record.preparationStatus === "COMPLETED",
  ).length;
  const pendingRecords = records.filter(
    (record) =>
      record.preparationStatus === "PENDING" ||
      record.preparationStatus === "IN_PROGRESS",
  ).length;

  return (
    <main className="space-y-8 pb-10 p-8">
      {/* Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#8B4513]">
            <Sparkles className="h-4 w-4" />
            Astrology Services
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            My Kundalis
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your Kundali records, preparation status and reports.
          </p>
        </div>

        <Link
          href="/dashboard/kundali/create"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
        >
          <Plus className="h-4 w-4" />
          Create Kundali
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">Total Kundalis</p>
            <FileText className="h-5 w-5 text-[#741010]" />
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {totalRecords}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">Completed</p>
            <Sparkles className="h-5 w-5 text-green-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {completedRecords}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">In Progress</p>
            <Clock3 className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {pendingRecords}
          </p>
        </div>
      </section>

      {/* Kundali Records */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Your Kundali Records
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your submitted birth details and report information.
          </p>
        </div>

        {records.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#741010]/5">
              <Sparkles className="h-7 w-7 text-[#741010]" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-gray-900">
              No Kundali records yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Create your first Kundali by submitting your birth details. Your
              records and reports will appear here.
            </p>

            <Link
              href="/dashboard/kundali/create"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5d0d0d]"
            >
              <Plus className="h-4 w-4" />
              Create Your Kundali
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {records.map((record) => (
              <article
                key={record.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-[#741010]/30 hover:shadow-sm sm:p-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {record.fullName}
                      </h3>

                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                        {getKundaliType(record.type)}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 shrink-0 text-gray-400" />
                        <span>{formatDate(record.birthDate)}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock3 className="h-4 w-4 shrink-0 text-gray-400" />
                        <span>{record.birthTime}</span>
                      </div>

                      <div className="flex items-center gap-2 sm:col-span-2">
                        <MapPin className="h-4 w-4 shrink-0 text-gray-400" />
                        <span className="truncate">{record.birthPlace}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-gray-400">
                      Requested on {formatDate(record.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 lg:min-w-48">
                    <div className="flex flex-wrap gap-2 lg:flex-col">
                      <span
                        className={`rounded-full px-3 py-1.5 text-center text-xs font-semibold ${getPreparationStyle(record.preparationStatus)}`}
                      >
                        {preparationLabels[record.preparationStatus]}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1.5 text-center text-xs font-semibold ${getPaymentStyle(record.paymentStatus)}`}
                      >
                        {paymentLabels[record.paymentStatus]}
                      </span>
                    </div>

                    {record.amount !== null && (
                      <p className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <Wallet className="h-4 w-4 text-gray-400" />
                        {formatAmount(record.amount)}
                      </p>
                    )}

                    <Link
                      href={`/dashboard/kundali/${record.id}`}
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#741010] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
                    >
                      <Eye className="h-4 w-4" />
                      View Kundali
                    </Link>

                    <Link
                      href={`/dashboard/kundali/create?recordId=${record.id}`}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
                    >
                      <Wallet className="h-4 w-4" />
                      Buy Detailed Kundali
                    </Link>
                    {record.pdfUrl &&
                      record.preparationStatus === "COMPLETED" &&
                      record.paymentStatus === "PAID" && (
                        <a
                          href={record.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#741010] px-4 py-2 text-sm font-semibold text-[#741010] transition hover:bg-[#741010]/5"
                        >
                          <FileText className="h-4 w-4" />
                          View PDF Report
                        </a>
                      )}
                  </div>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-500">
                    Delivery: {record.deliveryMethod.replaceAll("_", " ")}
                    {record.trackingNumber
                      ? ` · Tracking: ${record.trackingNumber}`
                      : ""}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
