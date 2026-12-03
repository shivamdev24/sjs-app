// import Link from "next/link";
// import { redirect } from "next/navigation";
// import {
//   CalendarDays,
//   Clock3,
//   Eye,
//   FileText,
//   MapPin,
//   Plus,
//   Sparkles,
//   Wallet,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// const preparationLabels = {
//   PENDING: "Pending",
//   IN_PROGRESS: "In Progress",
//   COMPLETED: "Completed",
// } as const;

// const paymentLabels = {
//   PENDING: "Payment Pending",
//   PROCESSING: "Processing",
//   PAID: "Paid",
//   FAILED: "Payment Failed",
//   REFUNDED: "Refunded",
//   PARTIALLY_REFUNDED: "Partially Refunded",
// } as const;

// function getPreparationStyle(status: string) {
//   switch (status) {
//     case "COMPLETED":
//       return "bg-green-50 text-green-700";
//     case "IN_PROGRESS":
//       return "bg-blue-50 text-blue-700";
//     default:
//       return "bg-amber-50 text-amber-700";
//   }
// }

// function getPaymentStyle(status: string) {
//   switch (status) {
//     case "PAID":
//       return "bg-green-50 text-green-700";
//     case "FAILED":
//     case "REFUNDED":
//       return "bg-red-50 text-red-700";
//     default:
//       return "bg-amber-50 text-amber-700";
//   }
// }

// function formatDate(date: Date) {
//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//     timeZone: "Asia/Kolkata",
//   }).format(date);
// }

// function formatAmount(amount: unknown) {
//   if (amount === null || amount === undefined) return null;

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(Number(amount));
// }

// function getKundaliType(type: string) {
//   switch (type) {
//     case "FREE":
//       return "Free Kundali";
//     case "PAID_PDF":
//       return "Paid PDF Kundali";
//     case "PAID_PHYSICAL":
//       return "Physical Kundali";
//     case "PAID_BOTH":
//       return "PDF + Physical Kundali";
//     default:
//       return "Kundali";
//   }
// }

// export default async function KundaliPage() {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   const records = await prisma.kundaliRecord.findMany({
//     where: {
//       userId: user.id,
//     },
//     select: {
//       id: true,
//       fullName: true,
//       gender: true,
//       birthDate: true,
//       birthTime: true,
//       birthPlace: true,
//       type: true,
//       deliveryMethod: true,
//       preparationStatus: true,
//       paymentStatus: true,
//       amount: true,
//       pdfUrl: true,
//       emailStatus: true,
//       courierStatus: true,
//       trackingNumber: true,
//       createdAt: true,
//     },
//     orderBy: {
//       createdAt: "desc",
//     },
//   });

//   const totalRecords = records.length;
//   const completedRecords = records.filter(
//     (record) => record.preparationStatus === "COMPLETED",
//   ).length;
//   const pendingRecords = records.filter(
//     (record) =>
//       record.preparationStatus === "PENDING" ||
//       record.preparationStatus === "IN_PROGRESS",
//   ).length;

//   return (
//     <main className="space-y-8 pb-10 p-8">
//       {/* Header */}
//       <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#8B4513]">
//             <Sparkles className="h-4 w-4" />
//             Astrology Services
//           </div>

//           <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
//             My Kundalis
//           </h1>

//           <p className="mt-2 text-sm text-gray-500">
//             Manage your Kundali records, preparation status and reports.
//           </p>
//         </div>

//         <Link
//           href="/dashboard/kundali/create"
//           className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
//         >
//           <Plus className="h-4 w-4" />
//           Create Kundali
//         </Link>
//       </section>

//       {/* Statistics */}
//       <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//         <div className="rounded-2xl border border-gray-200 bg-white p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm font-medium text-gray-500">Total Kundalis</p>
//             <FileText className="h-5 w-5 text-[#741010]" />
//           </div>
//           <p className="mt-3 text-3xl font-bold text-gray-900">
//             {totalRecords}
//           </p>
//         </div>

//         <div className="rounded-2xl border border-gray-200 bg-white p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm font-medium text-gray-500">Completed</p>
//             <Sparkles className="h-5 w-5 text-green-600" />
//           </div>
//           <p className="mt-3 text-3xl font-bold text-gray-900">
//             {completedRecords}
//           </p>
//         </div>

//         <div className="rounded-2xl border border-gray-200 bg-white p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm font-medium text-gray-500">In Progress</p>
//             <Clock3 className="h-5 w-5 text-amber-600" />
//           </div>
//           <p className="mt-3 text-3xl font-bold text-gray-900">
//             {pendingRecords}
//           </p>
//         </div>
//       </section>

//       {/* Kundali Records */}
//       <section className="space-y-4">
//         <div>
//           <h2 className="text-lg font-bold text-gray-900">
//             Your Kundali Records
//           </h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Your submitted birth details and report information.
//           </p>
//         </div>

//         {records.length === 0 ? (
//           <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#741010]/5">
//               <Sparkles className="h-7 w-7 text-[#741010]" />
//             </div>

//             <h3 className="mt-5 text-lg font-bold text-gray-900">
//               No Kundali records yet
//             </h3>

//             <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
//               Create your first Kundali by submitting your birth details. Your
//               records and reports will appear here.
//             </p>

//             <Link
//               href="/dashboard/kundali/create"
//               className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5d0d0d]"
//             >
//               <Plus className="h-4 w-4" />
//               Create Your Kundali
//             </Link>
//           </div>
//         ) : (
//           <div className="grid gap-4">
//             {records.map((record) => (
//               <article
//                 key={record.id}
//                 className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-[#741010]/30 hover:shadow-sm sm:p-6"
//               >
//                 <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
//                   <div className="min-w-0 flex-1">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <h3 className="text-lg font-bold text-gray-900">
//                         {record.fullName}
//                       </h3>

//                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
//                         {getKundaliType(record.type)}
//                       </span>
//                     </div>

//                     <div className="mt-4 grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
//                       <div className="flex items-center gap-2">
//                         <CalendarDays className="h-4 w-4 shrink-0 text-gray-400" />
//                         <span>{formatDate(record.birthDate)}</span>
//                       </div>

//                       <div className="flex items-center gap-2">
//                         <Clock3 className="h-4 w-4 shrink-0 text-gray-400" />
//                         <span>{record.birthTime}</span>
//                       </div>

//                       <div className="flex items-center gap-2 sm:col-span-2">
//                         <MapPin className="h-4 w-4 shrink-0 text-gray-400" />
//                         <span className="truncate">{record.birthPlace}</span>
//                       </div>
//                     </div>

//                     <p className="mt-4 text-xs text-gray-400">
//                       Requested on {formatDate(record.createdAt)}
//                     </p>
//                   </div>

//                   <div className="flex flex-col gap-3 lg:min-w-48">
//                     <div className="flex flex-wrap gap-2 lg:flex-col">
//                       <span
//                         className={`rounded-full px-3 py-1.5 text-center text-xs font-semibold ${getPreparationStyle(record.preparationStatus)}`}
//                       >
//                         {preparationLabels[record.preparationStatus]}
//                       </span>

//                       <span
//                         className={`rounded-full px-3 py-1.5 text-center text-xs font-semibold ${getPaymentStyle(record.paymentStatus)}`}
//                       >
//                         {paymentLabels[record.paymentStatus]}
//                       </span>
//                     </div>

//                     {record.amount !== null && (
//                       <p className="flex items-center gap-2 text-sm font-semibold text-gray-700">
//                         <Wallet className="h-4 w-4 text-gray-400" />
//                         {formatAmount(record.amount)}
//                       </p>
//                     )}

//                     <Link
//                       href={`/dashboard/kundali/${record.id}`}
//                       className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#741010] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
//                     >
//                       <Eye className="h-4 w-4" />
//                       View Kundali
//                     </Link>

//                     <Link
//                       href={`/dashboard/kundali/create?recordId=${record.id}`}
//                       className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
//                     >
//                       <Wallet className="h-4 w-4" />
//                       Buy Detailed Kundali
//                     </Link>
//                     {record.pdfUrl &&
//                       record.preparationStatus === "COMPLETED" &&
//                       record.paymentStatus === "PAID" && (
//                         <a
//                           href={record.pdfUrl}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#741010] px-4 py-2 text-sm font-semibold text-[#741010] transition hover:bg-[#741010]/5"
//                         >
//                           <FileText className="h-4 w-4" />
//                           View PDF Report
//                         </a>
//                       )}
//                   </div>
//                 </div>

//                 <div className="mt-5 border-t border-gray-100 pt-4">
//                   <p className="text-xs text-gray-500">
//                     Delivery: {record.deliveryMethod.replaceAll("_", " ")}
//                     {record.trackingNumber
//                       ? ` · Tracking: ${record.trackingNumber}`
//                       : ""}
//                   </p>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}
//       </section>
//     </main>
//   );
// }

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
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  ShieldCheck,
  Download,
  Crown,
  ClipboardList,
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
      return "border-green-200 bg-green-50 text-green-700";
    case "IN_PROGRESS":
      return "border-blue-200 bg-blue-50 text-blue-700";
    default:
      return "border-amber-200 bg-amber-50 text-amber-700";
  }
}

function getPaymentStyle(status: string) {
  switch (status) {
    case "PAID":
      return "border-green-200 bg-green-50 text-green-700";
    case "FAILED":
    case "REFUNDED":
      return "border-red-200 bg-red-50 text-red-700";
    default:
      return "border-amber-200 bg-amber-50 text-amber-700";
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

function getPreparationIcon(status: string) {
  switch (status) {
    case "COMPLETED":
      return CheckCircle2;
    case "IN_PROGRESS":
      return CircleDashed;
    default:
      return Clock3;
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

  const paidRecords = records.filter(
    (record) => record.paymentStatus === "PAID",
  ).length;

  return (
    <main className="min-h-screen bg-[#f7f6f2]">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 pb-12 sm:px-6 lg:px-8 lg:py-10">
        {/* Header */}
        <section className="relative overflow-hidden rounded-[28px] bg-[#391711] px-6 py-8 text-white shadow-xl shadow-[#391711]/10 sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-5 -top-14 h-56 w-56 rounded-full border border-[#d5bc89]/20" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-[#c7ad79]/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d5bc89]/30 bg-[#d5bc89]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#e4ce9e]">
                <Sparkles className="h-3.5 w-3.5" />
                ASTROLOGY SERVICES
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                My Kundalis
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                Keep track of your Kundali requests, birth details, preparation
                progress, payments, and personalized reports in one place.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white/75">
                  <ShieldCheck className="h-4 w-4 text-[#d5bc89]" />
                  Secure records
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white/75">
                  <FileText className="h-4 w-4 text-[#d5bc89]" />
                  Personal reports
                </div>
              </div>
            </div>

            <Link
              href="/dashboard/kundali/create"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#d5bc89] px-6 py-3 text-sm font-bold text-[#391711] shadow-lg transition hover:bg-[#e4ce9e]"
            >
              <Plus className="h-4 w-4" />
              Create Kundali
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#252b38]">
                Your overview
              </h2>
              <p className="mt-1 text-sm text-[#92939a]">
                A quick look at your Kundali activity.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5ece8] text-[#741010]">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-[#a1a1a1]">
                  All records
                </span>
              </div>
              <p className="mt-5 text-3xl font-bold tabular-nums text-[#252b38]">
                {totalRecords}
              </p>
              <p className="mt-1 text-sm font-medium text-[#777b84]">
                Total Kundalis
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-green-700">
                  Completed
                </span>
              </div>
              <p className="mt-5 text-3xl font-bold tabular-nums text-[#252b38]">
                {completedRecords}
              </p>
              <p className="mt-1 text-sm font-medium text-[#777b84]">
                Ready Kundalis
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Clock3 className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-amber-700">
                  In progress
                </span>
              </div>
              <p className="mt-5 text-3xl font-bold tabular-nums text-[#252b38]">
                {pendingRecords}
              </p>
              <p className="mt-1 text-sm font-medium text-[#777b84]">
                Awaiting preparation
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4efe4] text-[#9b865c]">
                  <Wallet className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-[#9b865c]">
                  Successful
                </span>
              </div>
              <p className="mt-5 text-3xl font-bold tabular-nums text-[#252b38]">
                {paidRecords}
              </p>
              <p className="mt-1 text-sm font-medium text-[#777b84]">
                Paid orders
              </p>
            </div>
          </div>
        </section>

        {/* Records */}
        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-[#252b38]">
                  Your Kundali records
                </h2>
                <span className="rounded-full border border-[#e9e5dc] bg-white px-2.5 py-1 text-xs font-semibold text-[#777b84]">
                  {totalRecords}
                </span>
              </div>
              <p className="mt-1 text-sm text-[#92939a]">
                View your submitted birth details and report information.
              </p>
            </div>

            {records.length > 0 && (
              <Link
                href="/dashboard/kundali/create"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#741010] transition hover:text-[#9b865c]"
              >
                Create another
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {records.length === 0 ? (
            <div className="overflow-hidden rounded-[28px] border border-dashed border-[#d9d1c3] bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#f5ece8] text-[#741010]">
                <Sparkles className="h-9 w-9" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#252b38]">
                Your Kundali journey starts here
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#858791]">
                You haven&apos;t created a Kundali yet. Submit your birth
                details to get started. Your requests, reports, and delivery
                information will be available here.
              </p>

              <Link
                href="/dashboard/kundali/create"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#741010] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#741010]/10 transition hover:bg-[#5d0d0d]"
              >
                <Plus className="h-4 w-4" />
                Create your first Kundali
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#a0a0a0]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Secure details
                </span>
                <span className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" />
                  Personal reports
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Personalized service
                </span>
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              {records.map((record) => {
                const PreparationIcon = getPreparationIcon(
                  record.preparationStatus,
                );

                const isReportReady =
                  record.pdfUrl &&
                  record.preparationStatus === "COMPLETED" &&
                  record.paymentStatus === "PAID";

                return (
                  <article
                    key={record.id}
                    className="group overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-sm transition duration-200 hover:border-[#c7ad79] hover:shadow-md"
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                        {/* Record details */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5ece8] text-[#741010]">
                              <Sparkles className="h-5 w-5" />
                            </div>

                            <div className="min-w-0">
                              <h3 className="truncate text-lg font-bold text-[#252b38]">
                                {record.fullName}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#999aa0]">
                                {record.gender || "Kundali"} · Requested{" "}
                                {formatDate(record.createdAt)}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-2">
                            <span className="rounded-full border border-[#e9e0d2] bg-[#f8f5ee] px-3 py-1.5 text-xs font-semibold text-[#8e754b]">
                              {getKundaliType(record.type)}
                            </span>
                            <span className="rounded-full border border-[#eeeae2] bg-[#faf9f6] px-3 py-1.5 text-xs font-medium text-[#777b84]">
                              {record.deliveryMethod.replaceAll("_", " ")}
                            </span>
                          </div>

                          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:max-w-2xl">
                            <div className="flex items-start gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f7f6f2] text-[#9b865c]">
                                <CalendarDays className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[11px] font-medium uppercase tracking-wider text-[#a1a1a1]">
                                  Birth date
                                </p>
                                <p className="mt-1 text-sm font-semibold text-[#343a46]">
                                  {formatDate(record.birthDate)}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f7f6f2] text-[#9b865c]">
                                <Clock3 className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[11px] font-medium uppercase tracking-wider text-[#a1a1a1]">
                                  Birth time
                                </p>
                                <p className="mt-1 text-sm font-semibold text-[#343a46]">
                                  {record.birthTime}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-3 sm:col-span-2">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f7f6f2] text-[#9b865c]">
                                <MapPin className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[11px] font-medium uppercase tracking-wider text-[#a1a1a1]">
                                  Birth place
                                </p>
                                <p className="mt-1 break-words text-sm font-semibold text-[#343a46]">
                                  {record.birthPlace}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Status and actions */}
                        <div className="flex flex-col gap-4 border-t border-[#f0eee9] pt-5 xl:w-64 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
                          <div>
                            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#a1a1a1]">
                              Preparation
                            </p>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${getPreparationStyle(record.preparationStatus)}`}
                            >
                              <PreparationIcon className="h-3.5 w-3.5" />
                              {preparationLabels[record.preparationStatus]}
                            </span>
                          </div>

                          <div>
                            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#a1a1a1]">
                              Payment
                            </p>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${getPaymentStyle(record.paymentStatus)}`}
                            >
                              <Wallet className="h-3.5 w-3.5" />
                              {paymentLabels[record.paymentStatus]}
                            </span>
                          </div>

                          {record.amount !== null && (
                            <div className="flex items-center justify-between border-t border-[#f0eee9] pt-3">
                              <span className="text-xs text-[#92939a]">
                                Order amount
                              </span>
                              <span className="text-sm font-bold text-[#252b38]">
                                {formatAmount(record.amount)}
                              </span>
                            </div>
                          )}

                          <div className="grid gap-2">
                            <Link
                              href={`/dashboard/kundali/${record.id}`}
                              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#5d0d0d]"
                            >
                              <Eye className="h-4 w-4" />
                              View Kundali
                              <ArrowRight className="h-4 w-4" />
                            </Link>

                            <Link
                              href={`/dashboard/kundali/create?recordId=${record.id}`}
                              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#e9e0d2] bg-[#faf9f6] px-4 py-2.5 text-sm font-semibold text-[#806b43] transition hover:border-[#c7ad79] hover:bg-[#f4efe4]"
                            >
                              <Wallet className="h-4 w-4" />
                              Buy Detailed Kundali
                            </Link>

                            {isReportReady && (
                              <a
                                href={record.pdfUrl!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#d7e7d9] bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-100"
                              >
                                <Download className="h-4 w-4" />
                                View PDF Report
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Delivery information */}
                    <div className="flex flex-col gap-2 border-t border-[#f0eee9] bg-[#faf9f6] px-5 py-3.5 text-xs text-[#858791] sm:flex-row sm:items-center sm:justify-between sm:px-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-semibold text-[#666b75]">
                          Delivery:
                        </span>
                        <span>
                          {record.deliveryMethod.replaceAll("_", " ")}
                        </span>

                        {record.trackingNumber && (
                          <>
                            <span className="text-[#d0cbc1]">·</span>
                            <span>
                              Tracking:{" "}
                              <span className="font-semibold text-[#555b66]">
                                {record.trackingNumber}
                              </span>
                            </span>
                          </>
                        )}
                      </div>

                      <span className="text-[11px] text-[#a1a1a1]">
                        Order placed {formatDate(record.createdAt)}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
