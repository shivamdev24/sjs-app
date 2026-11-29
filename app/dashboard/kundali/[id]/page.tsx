import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Download,
  FileText,
  MapPin,
  Package,
  Sparkles,
  Wallet,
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
      return "bg-green-50 text-green-700";

    case "IN_PROGRESS":
    case "PROCESSING":
    case "SHIPPED":
      return "bg-blue-50 text-blue-700";

    case "FAILED":
    case "CANCELLED":
    case "REFUNDED":
      return "bg-red-50 text-red-700";

    default:
      return "bg-amber-50 text-amber-700";
  }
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
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-gray-900">
          {value}
        </p>
      </div>
    </div>
  );
}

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

  return (
    <main className="mx-auto max-w-5xl space-y-7 pb-12">
      {/* Header */}
      <div>
        <Link
          href="/dashboard/kundali"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#741010]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Kundalis
        </Link>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#741010]">
              <Sparkles className="h-4 w-4" />
              Your Birth Chart
            </div>

            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              {record.fullName}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Kundali request created on {formatDate(record.createdAt)}
            </p>
          </div>

          {reportAvailable && (
            <a
              href={record.pdfUrl!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
            >
              <Download className="h-4 w-4" />
              Download Kundali
            </a>
          )}
        </div>
      </div>

      {/* Preparation status */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-gray-900">Kundali Preparation</h2>
            <p className="mt-1 text-sm text-gray-500">
              Current status of your Kundali report.
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${statusStyle(record.preparationStatus)}`}
          >
            {formatStatus(record.preparationStatus)}
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            {
              title: "Request Received",
              done: true,
            },
            {
              title: "Preparation",
              done:
                record.preparationStatus === "IN_PROGRESS" ||
                record.preparationStatus === "COMPLETED",
            },
            {
              title: "Report Ready",
              done: record.preparationStatus === "COMPLETED",
            },
          ].map((step, index) => (
            <div
              key={step.title}
              className="flex items-center gap-3 rounded-xl bg-gray-50 p-4"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  step.done
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {step.done ? "✓" : index + 1}
              </div>

              <span className="text-sm font-medium text-gray-700">
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Birth details */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">Birth Details</h2>
          <p className="mt-1 text-sm text-gray-500">
            Birth information submitted for your Kundali.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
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
            icon={Sparkles}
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
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
            <Wallet className="h-5 w-5 text-[#741010]" />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">Payment Information</h2>
            <p className="text-sm text-gray-500">
              Your Kundali payment details.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-gray-500">Total Amount</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {formatAmount(record.amount)}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`rounded-full px-3 py-2 text-xs font-semibold ${statusStyle(record.paymentStatus)}`}
            >
              Payment: {formatStatus(record.paymentStatus)}
            </span>

            <span
              className={`rounded-full px-3 py-2 text-xs font-semibold ${statusStyle(record.status)}`}
            >
              Order: {formatStatus(record.status)}
            </span>
          </div>
        </div>

        {record.paidAt && (
          <p className="mt-4 text-xs text-gray-500">
            Payment completed on {formatDate(record.paidAt)}
          </p>
        )}
      </section>

      {/* Report */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
            <FileText className="h-5 w-5 text-[#741010]" />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">Your Kundali Report</h2>
            <p className="text-sm text-gray-500">
              Access your prepared Kundali document.
            </p>
          </div>
        </div>

        {reportAvailable ? (
          <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-green-800">
                  Your Kundali report is ready
                </p>
                {record.pdfUploadedAt && (
                  <p className="mt-1 text-xs text-green-700">
                    Uploaded on {formatDate(record.pdfUploadedAt)}
                  </p>
                )}
              </div>

              <a
                href={record.pdfUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
              >
                <Download className="h-4 w-4" />
                Open Report
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5 text-center">
            <FileText className="mx-auto h-8 w-8 text-gray-400" />

            <p className="mt-3 font-semibold text-gray-800">
              Your report is not available yet
            </p>

            <p className="mt-1 text-sm text-gray-500">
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
        <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
              <Package className="h-5 w-5 text-[#741010]" />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">Physical Delivery</h2>
              <p className="text-sm text-gray-500">
                Your courier and delivery information.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <DetailItem
              icon={Package}
              label="Delivery Status"
              value={formatStatus(record.courierStatus)}
            />

            <DetailItem
              icon={FileText}
              label="Courier"
              value={record.courierName || "Not assigned"}
            />

            <DetailItem
              icon={Wallet}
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
              className="mt-5 inline-flex min-h-10 items-center justify-center rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Track Your Shipment
            </a>
          )}
        </section>
      )}
      {/* Buy Detailed Kundali */}
      <section className="overflow-hidden rounded-2xl border border-[#741010]/15 bg-white">
        <div className="bg-[#741010] p-5 text-white sm:p-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-semibold">Upgrade Your Kundali</span>
          </div>

          <h2 className="mt-3 text-xl font-bold sm:text-2xl">
            Get Your Detailed Kundali Report
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
            Use your existing birth details to purchase a detailed Kundali
            report. You don&apos;t need to enter your birth information again.
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="font-bold text-gray-900">Details for Your Report</h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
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
              icon={Sparkles}
              label="Gender"
              value={record.gender || "Not specified"}
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-gray-900">
                Detailed Kundali Packages
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Choose PDF, physical copy, or both at checkout.
              </p>
            </div>

            <Link
              href={`/dashboard/kundali/create?recordId=${record.id}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#741010] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0d0d]"
            >
              <Wallet className="h-4 w-4" />
              Buy Detailed Kundali
            </Link>
          </div>
        </div>
      </section>

      {/* Future astrology features */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900">
            Explore Astrology Services
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Explore more services based on your birth details.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              title: "Kundali Matching",
              description: "Compare birth charts for marriage compatibility.",
              href: "/dashboard/matrimonial",
              icon: "♥",
            },
            {
              title: "Book a Consultation",
              description: "Get personal guidance from an astrologer.",
              href: "/services",
              icon: "✦",
            },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-xl border border-gray-200 p-4 transition hover:border-[#741010]/40 hover:bg-[#741010]/5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-[#741010]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>
                </div>

                <span className="text-xl text-[#741010]">{item.icon}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
