// import Link from "next/link";
// import { notFound, redirect } from "next/navigation";
// import {
//   ArrowLeft,
//   CalendarDays,
//   Clock3,
//   Download,
//   FileText,
//   MapPin,
//   Package,
//   Sparkles,
//   Wallet,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// type PageProps = {
//   params: Promise<{
//     id: string;
//   }>;
// };

// function formatDate(date: Date) {
//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone: "Asia/Kolkata",
//   }).format(date);
// }

// function formatAmount(amount: unknown) {
//   if (amount === null || amount === undefined) return "Not specified";

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 2,
//   }).format(Number(amount));
// }

// function formatStatus(value: string) {
//   return value
//     .replaceAll("_", " ")
//     .toLowerCase()
//     .replace(/\b\w/g, (char) => char.toUpperCase());
// }

// function statusStyle(status: string) {
//   switch (status) {
//     case "COMPLETED":
//     case "PAID":
//     case "DELIVERED":
//     case "SENT":
//       return "bg-green-50 text-green-700";

//     case "IN_PROGRESS":
//     case "PROCESSING":
//     case "SHIPPED":
//       return "bg-blue-50 text-blue-700";

//     case "FAILED":
//     case "CANCELLED":
//     case "REFUNDED":
//       return "bg-red-50 text-red-700";

//     default:
//       return "bg-amber-50 text-amber-700";
//   }
// }

// function DetailItem({
//   icon: Icon,
//   label,
//   value,
// }: {
//   icon: React.ElementType;
//   label: string;
//   value: string;
// }) {
//   return (
//     <div className="flex items-start gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
//         <Icon className="h-5 w-5" />
//       </div>

//       <div className="min-w-0">
//         <p className="text-xs font-medium text-gray-500">{label}</p>
//         <p className="mt-1 break-words text-sm font-semibold text-gray-900">
//           {value}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default async function KundaliDetailPage({ params }: PageProps) {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   const { id } = await params;

//   const record = await prisma.kundaliRecord.findFirst({
//     where: {
//       id,
//       userId: user.id,
//     },
//     select: {
//       id: true,
//       fullName: true,
//       gender: true,
//       birthDate: true,
//       birthTime: true,
//       birthPlace: true,
//       latitude: true,
//       longitude: true,
//       timezone: true,
//       type: true,
//       deliveryMethod: true,
//       deliveryEmail: true,
//       deliveryPhone: true,
//       preparationStatus: true,
//       pdfUrl: true,
//       pdfUploadedAt: true,
//       emailStatus: true,
//       emailSentAt: true,
//       courierStatus: true,
//       trackingNumber: true,
//       courierName: true,
//       trackingUrl: true,
//       shippedAt: true,
//       deliveredAt: true,
//       amount: true,
//       status: true,
//       paymentStatus: true,
//       paidAt: true,
//       createdAt: true,
//     },
//   });

//   if (!record) {
//     notFound();
//   }

//   const reportAvailable =
//     record.preparationStatus === "COMPLETED" &&
//     record.paymentStatus === "PAID" &&
//     Boolean(record.pdfUrl);

//   return (
//     <main className="mx-auto max-w-5xl space-y-7 pb-12">
//       {/* Header */}
//       <div>
//         <Link
//           href="/dashboard/kundali"
//           className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#741010]"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to My Kundalis
//         </Link>

//         <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//           <div>
//             <div className="flex items-center gap-2 text-sm font-medium text-[#741010]">
//               <Sparkles className="h-4 w-4" />
//               Your Birth Chart
//             </div>

//             <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
//               {record.fullName}
//             </h1>

//             <p className="mt-2 text-sm text-gray-500">
//               Kundali request created on {formatDate(record.createdAt)}
//             </p>
//           </div>

//           {reportAvailable && (
//             <a
//               href={record.pdfUrl!}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
//             >
//               <Download className="h-4 w-4" />
//               Download Kundali
//             </a>
//           )}
//         </div>
//       </div>

//       {/* Preparation status */}
//       <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h2 className="font-bold text-gray-900">Kundali Preparation</h2>
//             <p className="mt-1 text-sm text-gray-500">
//               Current status of your Kundali report.
//             </p>
//           </div>

//           <span
//             className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${statusStyle(record.preparationStatus)}`}
//           >
//             {formatStatus(record.preparationStatus)}
//           </span>
//         </div>

//         <div className="mt-6 grid gap-3 sm:grid-cols-3">
//           {[
//             {
//               title: "Request Received",
//               done: true,
//             },
//             {
//               title: "Preparation",
//               done:
//                 record.preparationStatus === "IN_PROGRESS" ||
//                 record.preparationStatus === "COMPLETED",
//             },
//             {
//               title: "Report Ready",
//               done: record.preparationStatus === "COMPLETED",
//             },
//           ].map((step, index) => (
//             <div
//               key={step.title}
//               className="flex items-center gap-3 rounded-xl bg-gray-50 p-4"
//             >
//               <div
//                 className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
//                   step.done
//                     ? "bg-green-100 text-green-700"
//                     : "bg-gray-200 text-gray-500"
//                 }`}
//               >
//                 {step.done ? "✓" : index + 1}
//               </div>

//               <span className="text-sm font-medium text-gray-700">
//                 {step.title}
//               </span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Birth details */}
//       <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
//         <div className="mb-6">
//           <h2 className="text-lg font-bold text-gray-900">Birth Details</h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Birth information submitted for your Kundali.
//           </p>
//         </div>

//         <div className="grid gap-6 sm:grid-cols-2">
//           <DetailItem
//             icon={CalendarDays}
//             label="Date of Birth"
//             value={formatDate(record.birthDate)}
//           />

//           <DetailItem
//             icon={Clock3}
//             label="Time of Birth"
//             value={record.birthTime}
//           />

//           <DetailItem
//             icon={MapPin}
//             label="Place of Birth"
//             value={record.birthPlace}
//           />

//           <DetailItem
//             icon={Sparkles}
//             label="Gender"
//             value={record.gender || "Not specified"}
//           />

//           {record.timezone && (
//             <DetailItem
//               icon={Clock3}
//               label="Timezone"
//               value={record.timezone}
//             />
//           )}
//         </div>
//       </section>

//       {/* Payment */}
//       <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
//         <div className="mb-5 flex items-center gap-3">
//           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
//             <Wallet className="h-5 w-5 text-[#741010]" />
//           </div>

//           <div>
//             <h2 className="font-bold text-gray-900">Payment Information</h2>
//             <p className="text-sm text-gray-500">
//               Your Kundali payment details.
//             </p>
//           </div>
//         </div>

//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <p className="text-xs text-gray-500">Total Amount</p>
//             <p className="mt-1 text-2xl font-bold text-gray-900">
//               {formatAmount(record.amount)}
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             <span
//               className={`rounded-full px-3 py-2 text-xs font-semibold ${statusStyle(record.paymentStatus)}`}
//             >
//               Payment: {formatStatus(record.paymentStatus)}
//             </span>

//             <span
//               className={`rounded-full px-3 py-2 text-xs font-semibold ${statusStyle(record.status)}`}
//             >
//               Order: {formatStatus(record.status)}
//             </span>
//           </div>
//         </div>

//         {record.paidAt && (
//           <p className="mt-4 text-xs text-gray-500">
//             Payment completed on {formatDate(record.paidAt)}
//           </p>
//         )}
//       </section>

//       {/* Report */}
//       <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
//         <div className="flex items-center gap-3">
//           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
//             <FileText className="h-5 w-5 text-[#741010]" />
//           </div>

//           <div>
//             <h2 className="font-bold text-gray-900">Your Kundali Report</h2>
//             <p className="text-sm text-gray-500">
//               Access your prepared Kundali document.
//             </p>
//           </div>
//         </div>

//         {reportAvailable ? (
//           <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
//             <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//               <div>
//                 <p className="font-semibold text-green-800">
//                   Your Kundali report is ready
//                 </p>
//                 {record.pdfUploadedAt && (
//                   <p className="mt-1 text-xs text-green-700">
//                     Uploaded on {formatDate(record.pdfUploadedAt)}
//                   </p>
//                 )}
//               </div>

//               <a
//                 href={record.pdfUrl!}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
//               >
//                 <Download className="h-4 w-4" />
//                 Open Report
//               </a>
//             </div>
//           </div>
//         ) : (
//           <div className="mt-5 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5 text-center">
//             <FileText className="mx-auto h-8 w-8 text-gray-400" />

//             <p className="mt-3 font-semibold text-gray-800">
//               Your report is not available yet
//             </p>

//             <p className="mt-1 text-sm text-gray-500">
//               {record.paymentStatus !== "PAID"
//                 ? "Your report will become available after payment and preparation are completed."
//                 : record.preparationStatus !== "COMPLETED"
//                   ? "Your Kundali is being prepared. Please check again later."
//                   : "Your report has not been uploaded yet."}
//             </p>
//           </div>
//         )}
//       </section>

//       {/* Delivery */}
//       {record.deliveryMethod !== "EMAIL" && (
//         <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
//               <Package className="h-5 w-5 text-[#741010]" />
//             </div>

//             <div>
//               <h2 className="font-bold text-gray-900">Physical Delivery</h2>
//               <p className="text-sm text-gray-500">
//                 Your courier and delivery information.
//               </p>
//             </div>
//           </div>

//           <div className="mt-5 grid gap-4 sm:grid-cols-2">
//             <DetailItem
//               icon={Package}
//               label="Delivery Status"
//               value={formatStatus(record.courierStatus)}
//             />

//             <DetailItem
//               icon={FileText}
//               label="Courier"
//               value={record.courierName || "Not assigned"}
//             />

//             <DetailItem
//               icon={Wallet}
//               label="Tracking Number"
//               value={record.trackingNumber || "Not available"}
//             />

//             {record.deliveredAt && (
//               <DetailItem
//                 icon={CalendarDays}
//                 label="Delivered On"
//                 value={formatDate(record.deliveredAt)}
//               />
//             )}
//           </div>

//           {record.trackingUrl && (
//             <a
//               href={record.trackingUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="mt-5 inline-flex min-h-10 items-center justify-center rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
//             >
//               Track Your Shipment
//             </a>
//           )}
//         </section>
//       )}
//       {/* Buy Detailed Kundali */}
//       <section className="overflow-hidden rounded-2xl border border-[#741010]/15 bg-white">
//         <div className="bg-[#741010] p-5 text-white sm:p-6">
//           <div className="flex items-center gap-2">
//             <Sparkles className="h-5 w-5" />
//             <span className="text-sm font-semibold">Upgrade Your Kundali</span>
//           </div>

//           <h2 className="mt-3 text-xl font-bold sm:text-2xl">
//             Get Your Detailed Kundali Report
//           </h2>

//           <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
//             Use your existing birth details to purchase a detailed Kundali
//             report. You don&apos;t need to enter your birth information again.
//           </p>
//         </div>

//         <div className="p-5 sm:p-6">
//           <h3 className="font-bold text-gray-900">Details for Your Report</h3>

//           <div className="mt-4 grid gap-4 sm:grid-cols-2">
//             <DetailItem
//               icon={CalendarDays}
//               label="Date of Birth"
//               value={formatDate(record.birthDate)}
//             />

//             <DetailItem
//               icon={Clock3}
//               label="Time of Birth"
//               value={record.birthTime}
//             />

//             <DetailItem
//               icon={MapPin}
//               label="Birth Place"
//               value={record.birthPlace}
//             />

//             <DetailItem
//               icon={Sparkles}
//               label="Gender"
//               value={record.gender || "Not specified"}
//             />
//           </div>

//           <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <p className="font-semibold text-gray-900">
//                 Detailed Kundali Packages
//               </p>
//               <p className="mt-1 text-sm text-gray-500">
//                 Choose PDF, physical copy, or both at checkout.
//               </p>
//             </div>

//             <Link
//               href={`/dashboard/kundali/create?recordId=${record.id}`}
//               className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
//             >
//               <Wallet className="h-4 w-4" />
//               Buy Detailed Kundali
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Future astrology features */}
//       <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
//         <div className="mb-5">
//           <h2 className="text-lg font-bold text-gray-900">
//             Explore Astrology Services
//           </h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Explore more services based on your birth details.
//           </p>
//         </div>

//         <div className="grid gap-3 sm:grid-cols-2">
//           {[
//             {
//               title: "Kundali Matching",
//               description: "Compare birth charts for marriage compatibility.",
//               href: "/dashboard/matrimonial",
//               icon: "♥",
//             },
//             {
//               title: "Book a Consultation",
//               description: "Get personal guidance from an astrologer.",
//               href: "/services",
//               icon: "✦",
//             },
//           ].map((item) => (
//             <Link
//               key={item.title}
//               href={item.href}
//               className="group rounded-xl border border-gray-200 p-4 transition hover:border-[#741010]/40 hover:bg-[#741010]/5"
//             >
//               <div className="flex items-start justify-between gap-3">
//                 <div>
//                   <h3 className="font-semibold text-gray-900 group-hover:text-[#741010]">
//                     {item.title}
//                   </h3>
//                   <p className="mt-2 text-sm leading-6 text-gray-500">
//                     {item.description}
//                   </p>
//                 </div>

//                 <span className="text-xl text-[#741010]">{item.icon}</span>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Download,
  FileText,
  MapPin,
  Package,
  Sparkles,
  Wallet,
  ShieldCheck,
  Truck,
  Heart,
  UserRound,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatAmount(amount: unknown) {
  if (amount === null || amount === undefined) return "Not specified";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
}

function formatStatus(value: string) {
  return value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function statusStyle(status: string) {
  switch (status) {
    case "COMPLETED":
    case "PAID":
    case "DELIVERED":
    case "SENT":
      return "border-green-200 bg-green-50 text-green-700";

    case "IN_PROGRESS":
    case "PROCESSING":
    case "SHIPPED":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "FAILED":
    case "CANCELLED":
    case "REFUNDED":
      return "border-red-200 bg-red-50 text-red-700";

    default:
      return "border-amber-200 bg-amber-50 text-amber-700";
  }
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#741010]/[0.07] text-[#741010]">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <h2 className="text-base font-bold tracking-tight text-[#252b38] sm:text-lg">
          {title}
        </h2>
        <p className="mt-1 text-sm leading-5 text-gray-500">{description}</p>
      </div>
    </div>
  );
}

function DetailItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#eeeae3] bg-[#faf9f6] p-4 transition-colors hover:bg-white">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#741010] shadow-sm ring-1 ring-black/[0.04]">
        <Icon className="h-[18px] w-[18px]" />
      </div>

      <div className="min-w-0 pt-0.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold leading-5 text-[#252b38]">
          {value}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${statusStyle(status)}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {formatStatus(status)}
    </span>
  );
}

const cardClass =
  "rounded-3xl border border-[#eae6de] bg-white p-5 shadow-[0_4px_24px_rgba(37,43,56,0.035)] sm:p-7";

export default async function KundaliDetailPage({ params }: PageProps) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const { id } = await params;

  const record = await prisma.kundaliRecord.findFirst({
    where: {
      id,
      userId: user.id,
    },
    select: {
      id: true,
      fullName: true,
      gender: true,
      birthDate: true,
      birthTime: true,
      birthPlace: true,
      latitude: true,
      longitude: true,
      timezone: true,
      type: true,
      deliveryMethod: true,
      deliveryEmail: true,
      deliveryPhone: true,
      preparationStatus: true,
      pdfUrl: true,
      pdfUploadedAt: true,
      emailStatus: true,
      emailSentAt: true,
      courierStatus: true,
      trackingNumber: true,
      courierName: true,
      trackingUrl: true,
      shippedAt: true,
      deliveredAt: true,
      amount: true,
      status: true,
      paymentStatus: true,
      paidAt: true,
      createdAt: true,
    },
  });

  if (!record) {
    notFound();
  }

  const reportAvailable =
    record.preparationStatus === "COMPLETED" &&
    record.paymentStatus === "PAID" &&
    Boolean(record.pdfUrl);

  const preparationSteps = [
    {
      title: "Request Received",
      description: "Your order has been registered",
      done: true,
    },
    {
      title: "Preparation",
      description: "Your birth chart is being prepared",
      done:
        record.preparationStatus === "IN_PROGRESS" ||
        record.preparationStatus === "COMPLETED",
    },
    {
      title: "Report Ready",
      description: "Your Kundali is ready to access",
      done: record.preparationStatus === "COMPLETED",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f6f2]">
      <div className="mx-auto max-w-5xl space-y-6 px-4 pb-12 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        {/* Header */}
        <header>
          <Link
            href="/dashboard/kundali"
            className="group inline-flex items-center gap-2 rounded-full border border-[#e9e5dc] bg-white px-3.5 py-2 text-xs font-semibold text-gray-600 shadow-sm transition hover:border-[#741010]/30 hover:text-[#741010]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to My Kundalis
          </Link>

          <div className="mt-7 overflow-hidden rounded-3xl border border-[#e9e5dc] bg-white shadow-[0_8px_35px_rgba(37,43,56,0.045)]">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#741010] via-[#650d0d] to-[#3f0909] px-5 py-7 text-white sm:px-8 sm:py-9">
              <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-2 -top-10 h-44 w-44 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute bottom-[-90px] right-36 h-48 w-48 rounded-full bg-white/[0.04] blur-2xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Your Birth Chart
                </div>

                <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0">
                    <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
                      {record.fullName}
                    </h1>
                    <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
                      <CalendarDays className="h-4 w-4" />
                      Kundali request created on {formatDate(record.createdAt)}
                    </p>
                  </div>

                  {reportAvailable && (
                    <a
                      href={record.pdfUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#741010] shadow-lg transition hover:bg-[#f7eee9]"
                    >
                      <Download className="h-4 w-4" />
                      Download Kundali
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-[#eeeae3] sm:grid-cols-3">
              <div className="p-4 sm:px-6 sm:py-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Preparation
                </p>
                <div className="mt-2">
                  <StatusBadge status={record.preparationStatus} />
                </div>
              </div>

              <div className="p-4 sm:px-6 sm:py-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Payment
                </p>
                <div className="mt-2">
                  <StatusBadge status={record.paymentStatus} />
                </div>
              </div>

              <div className="col-span-2 border-t border-[#eeeae3] p-4 sm:col-span-1 sm:border-t-0 sm:px-6 sm:py-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Order Amount
                </p>
                <p className="mt-1 text-lg font-bold text-[#252b38]">
                  {formatAmount(record.amount)}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Preparation status */}
        <section className={cardClass}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SectionHeading
              icon={Sparkles}
              title="Kundali Preparation"
              description="Follow the progress of your personalized report."
            />

            <StatusBadge status={record.preparationStatus} />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {preparationSteps.map((step, index) => (
              <div
                key={step.title}
                className={`relative rounded-2xl border p-4 ${
                  step.done
                    ? "border-green-200 bg-green-50/70"
                    : "border-[#eeeae3] bg-[#faf9f6]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      step.done
                        ? "bg-green-600 text-white"
                        : "bg-white text-gray-400 ring-1 ring-gray-200"
                    }`}
                  >
                    {step.done ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <span className="text-sm font-bold">{index + 1}</span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`text-sm font-bold ${
                        step.done ? "text-green-800" : "text-gray-700"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Birth details */}
        <section className={cardClass}>
          <SectionHeading
            icon={CalendarDays}
            title="Birth Details"
            description="Birth information submitted for your Kundali."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <DetailItem
              icon={CalendarDays}
              label="Date of Birth"
              value={formatDate(record.birthDate)}
            />

            <DetailItem
              icon={Clock3}
              label="Time of Birth"
              value={record.birthTime}
            />

            <DetailItem
              icon={MapPin}
              label="Place of Birth"
              value={record.birthPlace}
            />

            <DetailItem
              icon={UserRound}
              label="Gender"
              value={record.gender || "Not specified"}
            />

            {record.timezone && (
              <DetailItem
                icon={Clock3}
                label="Timezone"
                value={record.timezone}
              />
            )}
          </div>
        </section>

        {/* Payment */}
        <section className={cardClass}>
          <SectionHeading
            icon={Wallet}
            title="Payment Information"
            description="Your Kundali order and payment details."
          />

          <div className="rounded-2xl border border-[#eeeae3] bg-[#faf9f6] p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Total Amount
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-[#252b38]">
                  {formatAmount(record.amount)}
                </p>
                {record.paidAt && (
                  <p className="mt-2 text-xs text-gray-500">
                    Paid on {formatDate(record.paidAt)}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2 sm:justify-end">
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Payment
                  </p>
                  <StatusBadge status={record.paymentStatus} />
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Order
                  </p>
                  <StatusBadge status={record.status} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Report */}
        <section className={cardClass}>
          <SectionHeading
            icon={FileText}
            title="Your Kundali Report"
            description="Access your prepared Kundali document."
          />

          {reportAvailable ? (
            <div className="rounded-2xl border border-green-200 bg-green-50/70 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <FileText className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="font-bold text-green-900">
                      Your Kundali report is ready
                    </p>
                    <p className="mt-1 text-sm text-green-700">
                      Your personalized report is available to view and
                      download.
                    </p>
                    {record.pdfUploadedAt && (
                      <p className="mt-2 text-xs font-medium text-green-700/80">
                        Uploaded on {formatDate(record.pdfUploadedAt)}
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={record.pdfUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800"
                >
                  <Download className="h-4 w-4" />
                  Open Report
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#ded9ce] bg-[#faf9f6] px-5 py-9 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-sm">
                <FileText className="h-7 w-7" />
              </div>

              <p className="mt-4 font-bold text-[#252b38]">
                Your report is not available yet
              </p>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                {record.paymentStatus !== "PAID"
                  ? "Your report will become available after payment and preparation are completed."
                  : record.preparationStatus !== "COMPLETED"
                    ? "Your Kundali is being prepared. Please check again later."
                    : "Your report has not been uploaded yet."}
              </p>
            </div>
          )}
        </section>

        {/* Delivery */}
        {record.deliveryMethod !== "EMAIL" && (
          <section className={cardClass}>
            <SectionHeading
              icon={Package}
              title="Physical Delivery"
              description="Your courier and delivery information."
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <DetailItem
                icon={Truck}
                label="Delivery Status"
                value={formatStatus(record.courierStatus)}
              />

              <DetailItem
                icon={Package}
                label="Courier"
                value={record.courierName || "Not assigned"}
              />

              <DetailItem
                icon={FileText}
                label="Tracking Number"
                value={record.trackingNumber || "Not available"}
              />

              {record.deliveredAt && (
                <DetailItem
                  icon={CalendarDays}
                  label="Delivered On"
                  value={formatDate(record.deliveredAt)}
                />
              )}
            </div>

            {record.trackingUrl && (
              <a
                href={record.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#e5dfd5] bg-white px-5 py-3 text-sm font-bold text-[#252b38] transition hover:border-[#741010]/30 hover:bg-[#741010]/[0.03] hover:text-[#741010]"
              >
                <Truck className="h-4 w-4" />
                Track Your Shipment
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </section>
        )}

        {/* Buy Detailed Kundali */}
        <section className="overflow-hidden rounded-3xl border border-[#741010]/15 bg-white shadow-[0_8px_35px_rgba(116,16,16,0.07)]">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#741010] via-[#650d0d] to-[#3f0909] px-5 py-7 text-white sm:px-8 sm:py-8">
            <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-2 -top-8 h-40 w-40 rounded-full border border-white/10" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90">
                <Sparkles className="h-3.5 w-3.5" />
                Upgrade Your Kundali
              </div>

              <h2 className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
                Get Your Detailed Kundali Report
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                Get a detailed personalized Kundali using your existing birth
                details. You don&apos;t need to enter your birth information
                again.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <div className="mb-5">
              <h3 className="text-sm font-bold text-[#252b38]">
                Details for Your Report
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Your existing birth information will be used.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <DetailItem
                icon={CalendarDays}
                label="Date of Birth"
                value={formatDate(record.birthDate)}
              />

              <DetailItem
                icon={Clock3}
                label="Time of Birth"
                value={record.birthTime}
              />

              <DetailItem
                icon={MapPin}
                label="Birth Place"
                value={record.birthPlace}
              />

              <DetailItem
                icon={UserRound}
                label="Gender"
                value={record.gender || "Not specified"}
              />
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-[#eeeae3] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold text-[#252b38]">
                  Detailed Kundali Packages
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Choose PDF, physical copy, or both at checkout.
                </p>
              </div>

              <Link
                href={`/dashboard/kundali/create?recordId=${record.id}`}
                className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#741010] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#741010]/15 transition hover:-translate-y-0.5 hover:bg-[#5d0d0d]"
              >
                <Wallet className="h-4 w-4" />
                Buy Detailed Kundali
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* Future astrology features */}
        <section className={cardClass}>
          <SectionHeading
            icon={Sparkles}
            title="Explore Astrology Services"
            description="Explore more services based on your birth details."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/checkout/service/kundli-matching"
              className="group rounded-2xl border border-[#eae6de] bg-[#faf9f6] p-5 transition hover:border-[#741010]/30 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#741010]/[0.07] text-[#741010]">
                  <Heart className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#741010]" />
              </div>

              <h3 className="mt-4 font-bold text-[#252b38] transition group-hover:text-[#741010]">
                Kundali Matching
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Compare birth charts for marriage compatibility.
              </p>
            </Link>

            <Link
              href="/contact#contact-form"
              className="group rounded-2xl border border-[#eae6de] bg-[#faf9f6] p-5 transition hover:border-[#741010]/30 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#741010]/[0.07] text-[#741010]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#741010]" />
              </div>

              <h3 className="mt-4 font-bold text-[#252b38] transition group-hover:text-[#741010]">
                Book a Consultation
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Get personal guidance from an astrologer.
              </p>
            </Link>
          </div>
        </section>

        {/* Trust footer */}
        <div className="flex items-center justify-center gap-2 pb-2 text-center text-xs text-gray-400">
          <ShieldCheck className="h-4 w-4 text-[#9b865c]" />
          Your birth details and Kundali information are securely maintained.
        </div>
      </div>
    </main>
  );
}
