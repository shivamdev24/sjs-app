import Link from "next/link";
import { redirect } from "next/navigation";
import {
  CalendarDays,
  ClipboardList,
  Clock,
  IndianRupee,
  Phone,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import ServiceRequestStatusSelect from "./ServiceRequestStatusSelect";
import ServiceRequestContactActions from "./ServiceRequestContactActions";

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  IN_PROGRESS: "bg-violet-100 text-violet-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

function formatDate(date: Date | null) {
  if (!date) return "Not specified";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatCurrency(amount: unknown) {
  if (amount === null || amount === undefined) return "Not quoted";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

export default async function ServiceOrdersPage() {
  const user = await getCurrentUser();

  if (!user || !user.isActive) {
    redirect("/login");
  }

  if (!["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role)) {
    redirect("/");
  }

  const requests = await prisma.serviceRequest.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      service: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
    },
  });

  const pendingCount = requests.filter(
    (request) => request.status === "PENDING",
  ).length;

  const confirmedCount = requests.filter(
    (request) => request.status === "CONFIRMED",
  ).length;

  const completedCount = requests.filter(
    (request) => request.status === "COMPLETED",
  ).length;

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Service Orders
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage customer service booking requests and their status.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <ClipboardList className="h-4 w-4" />
          {requests.length} total requests
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Requests"
          value={requests.length}
          icon={<ClipboardList className="h-5 w-5" />}
        />

        <StatCard
          title="Pending"
          value={pendingCount}
          icon={<Clock className="h-5 w-5" />}
        />

        <StatCard
          title="Confirmed"
          value={confirmedCount}
          icon={<CalendarDays className="h-5 w-5" />}
        />

        <StatCard
          title="Completed"
          value={completedCount}
          icon={<IndianRupee className="h-5 w-5" />}
        />
      </div>

      {/* Requests */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">All Service Requests</h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest customer booking enquiries.
          </p>
        </div>

        {requests.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <ClipboardList className="mx-auto h-10 w-10 text-gray-300" />
            <h3 className="mt-4 font-semibold text-gray-900">
              No service requests yet
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Customer booking requests will appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Service</th>
                    <th className="px-5 py-4">Preferred Date</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Requested On</th>
                    <th className="px-5 py-4 text-right">Contact</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {requests.map((request) => (
                    <tr
                      key={request.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {request.customerName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {request.customerEmail}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                          <Phone className="h-3 w-3" />
                          {request.customerPhone}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-900">
                          {request.serviceName}
                        </p>
                        {request.service && (
                          <p className="mt-1 text-xs text-gray-400">
                            {request.service.slug}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(request.preferredDate)}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-900">
                          {formatCurrency(request.priceAtBooking)}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {request.pricingTypeAtBooking === "FIXED"
                            ? "Fixed price"
                            : "Starting from"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <td className="px-5 py-4">
                          <ServiceRequestStatusSelect
                            id={request.id}
                            initialStatus={request.status}
                          />
                        </td>
                      </td>
                      <td className="px-5 py-4 text-gray-500">
                        {formatDate(request.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end">
                          <ServiceRequestContactActions
                            name={request.customerName}
                            phone={request.customerPhone}
                            serviceName={request.serviceName}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="divide-y divide-gray-100 md:hidden">
              {requests.map((request) => (
                <div key={request.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {request.customerName}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {request.serviceName}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        statusStyles[request.status] ??
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {request.status.replaceAll("_", " ")}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {request.customerPhone}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      Preferred: {formatDate(request.preferredDate)}
                    </p>

                    <p>Email: {request.customerEmail}</p>

                    <p>
                      Price snapshot: {formatCurrency(request.priceAtBooking)}
                    </p>

                    <p>Requested: {formatDate(request.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <span className="text-gray-400">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
