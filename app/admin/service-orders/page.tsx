// import Link from "next/link";
// import { redirect } from "next/navigation";
// import {
//   CalendarDays,
//   ClipboardList,
//   Clock,
//   IndianRupee,
//   Phone,
// } from "lucide-react";

// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";
// import ServiceRequestStatusSelect from "./ServiceRequestStatusSelect";
// import ServiceRequestContactActions from "./ServiceRequestContactActions";

// const statusStyles: Record<string, string> = {
//   PENDING: "bg-amber-100 text-amber-800",
//   CONFIRMED: "bg-blue-100 text-blue-800",
//   IN_PROGRESS: "bg-violet-100 text-violet-800",
//   COMPLETED: "bg-green-100 text-green-800",
//   CANCELLED: "bg-red-100 text-red-800",
// };

// function formatDate(date: Date | null) {
//   if (!date) return "Not specified";

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   }).format(date);
// }

// function formatCurrency(amount: unknown) {
//   if (amount === null || amount === undefined) return "Not quoted";

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(Number(amount));
// }

// export default async function ServiceOrdersPage() {
//   const user = await getCurrentUser();

//   if (!user || !user.isActive) {
//     redirect("/login");
//   }

//   if (!["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role)) {
//     redirect("/");
//   }

//   const requests = await prisma.serviceRequest.findMany({
//     orderBy: {
//       createdAt: "desc",
//     },
//     include: {
//       service: {
//         select: {
//           id: true,
//           name: true,
//           slug: true,
//         },
//       },
//     },
//   });

//   const pendingCount = requests.filter(
//     (request) => request.status === "PENDING",
//   ).length;

//   const confirmedCount = requests.filter(
//     (request) => request.status === "CONFIRMED",
//   ).length;

//   const completedCount = requests.filter(
//     (request) => request.status === "COMPLETED",
//   ).length;

//   return (
//     <div className="space-y-6 p-4 sm:p-6">
//       {/* Header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-gray-900">
//             Service Orders
//           </h1>
//           <p className="mt-1 text-sm text-gray-500">
//             Manage customer service booking requests and their status.
//           </p>
//         </div>

//         <div className="flex items-center gap-2 text-sm text-gray-500">
//           <ClipboardList className="h-4 w-4" />
//           {requests.length} total requests
//         </div>
//       </div>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <StatCard
//           title="Total Requests"
//           value={requests.length}
//           icon={<ClipboardList className="h-5 w-5" />}
//         />

//         <StatCard
//           title="Pending"
//           value={pendingCount}
//           icon={<Clock className="h-5 w-5" />}
//         />

//         <StatCard
//           title="Confirmed"
//           value={confirmedCount}
//           icon={<CalendarDays className="h-5 w-5" />}
//         />

//         <StatCard
//           title="Completed"
//           value={completedCount}
//           icon={<IndianRupee className="h-5 w-5" />}
//         />
//       </div>

//       {/* Requests */}
//       <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
//         <div className="border-b border-gray-200 px-5 py-4">
//           <h2 className="font-semibold text-gray-900">All Service Requests</h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Latest customer booking enquiries.
//           </p>
//         </div>

//         {requests.length === 0 ? (
//           <div className="px-5 py-16 text-center">
//             <ClipboardList className="mx-auto h-10 w-10 text-gray-300" />
//             <h3 className="mt-4 font-semibold text-gray-900">
//               No service requests yet
//             </h3>
//             <p className="mt-1 text-sm text-gray-500">
//               Customer booking requests will appear here.
//             </p>
//           </div>
//         ) : (
//           <>
//             {/* Desktop table */}
//             <div className="hidden overflow-x-auto md:block">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
//                   <tr>
//                     <th className="px-5 py-4">Customer</th>
//                     <th className="px-5 py-4">Service</th>
//                     <th className="px-5 py-4">Preferred Date</th>
//                     <th className="px-5 py-4">Price</th>
//                     <th className="px-5 py-4">Status</th>
//                     <th className="px-5 py-4">Requested On</th>
//                     <th className="px-5 py-4 text-right">Contact</th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-gray-100">
//                   {requests.map((request) => (
//                     <tr
//                       key={request.id}
//                       className="transition hover:bg-gray-50"
//                     >
//                       <td className="px-5 py-4">
//                         <p className="font-semibold text-gray-900">
//                           {request.customerName}
//                         </p>
//                         <p className="mt-1 text-xs text-gray-500">
//                           {request.customerEmail}
//                         </p>
//                         <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
//                           <Phone className="h-3 w-3" />
//                           {request.customerPhone}
//                         </p>
//                       </td>

//                       <td className="px-5 py-4">
//                         <p className="font-medium text-gray-900">
//                           {request.serviceName}
//                         </p>
//                         {request.service && (
//                           <p className="mt-1 text-xs text-gray-400">
//                             {request.service.slug}
//                           </p>
//                         )}
//                       </td>

//                       <td className="px-5 py-4 text-gray-600">
//                         {formatDate(request.preferredDate)}
//                       </td>

//                       <td className="px-5 py-4">
//                         <p className="font-medium text-gray-900">
//                           {formatCurrency(request.priceAtBooking)}
//                         </p>
//                         <p className="mt-1 text-xs text-gray-500">
//                           {request.pricingTypeAtBooking === "FIXED"
//                             ? "Fixed price"
//                             : "Starting from"}
//                         </p>
//                       </td>

//                       <td className="px-5 py-4">
//                         <td className="px-5 py-4">
//                           <ServiceRequestStatusSelect
//                             id={request.id}
//                             initialStatus={request.status}
//                           />
//                         </td>
//                       </td>
//                       <td className="px-5 py-4 text-gray-500">
//                         {formatDate(request.createdAt)}
//                       </td>
//                       <td className="px-5 py-4">
//                         <div className="flex justify-end">
//                           <ServiceRequestContactActions
//                             name={request.customerName}
//                             phone={request.customerPhone}
//                             serviceName={request.serviceName}
//                           />
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Mobile cards */}
//             <div className="divide-y divide-gray-100 md:hidden">
//               {requests.map((request) => (
//                 <div key={request.id} className="space-y-3 p-4">
//                   <div className="flex items-start justify-between gap-3">
//                     <div>
//                       <h3 className="font-semibold text-gray-900">
//                         {request.customerName}
//                       </h3>
//                       <p className="mt-1 text-sm text-gray-500">
//                         {request.serviceName}
//                       </p>
//                     </div>

//                     <span
//                       className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
//                         statusStyles[request.status] ??
//                         "bg-gray-100 text-gray-700"
//                       }`}
//                     >
//                       {request.status.replaceAll("_", " ")}
//                     </span>
//                   </div>

//                   <div className="space-y-2 text-sm text-gray-600">
//                     <p className="flex items-center gap-2">
//                       <Phone className="h-4 w-4" />
//                       {request.customerPhone}
//                     </p>

//                     <p className="flex items-center gap-2">
//                       <CalendarDays className="h-4 w-4" />
//                       Preferred: {formatDate(request.preferredDate)}
//                     </p>

//                     <p>Email: {request.customerEmail}</p>

//                     <p>
//                       Price snapshot: {formatCurrency(request.priceAtBooking)}
//                     </p>

//                     <p>Requested: {formatDate(request.createdAt)}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// function StatCard({
//   title,
//   value,
//   icon,
// }: {
//   title: string;
//   value: number;
//   icon: React.ReactNode;
// }) {
//   return (
//     <div className="rounded-xl border border-gray-200 bg-white p-5">
//       <div className="flex items-center justify-between">
//         <p className="text-sm font-medium text-gray-500">{title}</p>
//         <span className="text-gray-400">{icon}</span>
//       </div>
//       <p className="mt-3 text-2xl font-bold text-gray-900">{value}</p>
//     </div>
//   );
// }

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Users,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import ServiceRequestStatusSelect from "./ServiceRequestStatusSelect";
import ServiceRequestContactActions from "./ServiceRequestContactActions";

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
    <main className="min-h-screen bg-[#f7f2e8] px-4 py-6 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e9d0] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-7">
        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#651d1b] via-[#8b2520] to-[#a80707] p-6 text-white shadow-xl shadow-[#651d1b]/15 sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 right-40 size-64 rounded-full bg-[#e8a83d]/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#ffe4a8]">
                <ClipboardList className="size-3.5" />
                BOOKING MANAGEMENT
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Service Orders
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                  Manage customer service booking requests, coordinate with
                  customers, and track every request through completion.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  Customer bookings
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  Status management
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  Direct contact
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 self-start rounded-2xl border border-white/20 bg-white/10 p-4 sm:self-center">
              <div className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-[#f4c66c]">
                <ClipboardList className="size-7" />
              </div>
              <div>
                <p className="text-2xl font-bold tabular-nums">
                  {requests.length}
                </p>
                <p className="text-xs text-white/70">Total requests</p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Requests"
            value={requests.length}
            description="All booking requests"
            icon={<ClipboardList className="size-5" />}
            iconClass="bg-[#f9e9d6] text-[#a80707] dark:bg-[#49201a] dark:text-[#f2b84b]"
            accent="border-l-[#a80707]"
          />

          <StatCard
            title="Pending"
            value={pendingCount}
            description="Awaiting confirmation"
            icon={<Clock3 className="size-5" />}
            iconClass="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
            accent="border-l-amber-500"
          />

          <StatCard
            title="Confirmed"
            value={confirmedCount}
            description="Bookings confirmed"
            icon={<CalendarDays className="size-5" />}
            iconClass="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
            accent="border-l-blue-500"
          />

          <StatCard
            title="Completed"
            value={completedCount}
            description="Successfully completed"
            icon={<CheckCircle2 className="size-5" />}
            iconClass="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
            accent="border-l-emerald-500"
          />
        </section>

        {/* Requests */}
        <section className="overflow-hidden rounded-3xl border border-[#e8dccb] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="flex flex-col gap-3 border-b border-[#eee4d6] bg-gradient-to-r from-[#fffaf0] to-white px-5 py-5 dark:border-[#57302b] dark:from-[#351613] dark:to-[#2b1110] sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#f9e9d6] text-[#a80707] dark:bg-[#49201a] dark:text-[#f2b84b]">
                  <Users className="size-4" />
                </div>
                <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                  All Service Requests
                </h2>
              </div>
              <p className="mt-2 text-xs text-[#92786b] dark:text-[#bda195]">
                Latest customer booking enquiries and their current status.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e8d8b8] bg-[#fff8e9] px-3 py-1.5 text-xs font-semibold text-[#986a18] dark:border-[#765322] dark:bg-[#3c2912] dark:text-[#f2c66f]">
              <span className="size-2 rounded-full bg-emerald-500" />
              {requests.length} records
            </span>
          </div>

          {requests.length === 0 ? (
            <div className="px-5 py-20 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#f9e9d6] text-[#a80707] dark:bg-[#49201a] dark:text-[#f2b84b]">
                <ClipboardList className="size-8" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                No service requests yet
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#92786b] dark:text-[#bda195]">
                Customer booking requests will appear here as soon as someone
                submits a service enquiry.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#fbf6ed] text-[11px] uppercase tracking-wider text-[#92786b] dark:bg-[#351613] dark:text-[#c7a99a]">
                    <tr>
                      <th className="px-5 py-4 font-bold">Customer</th>
                      <th className="px-5 py-4 font-bold">Service</th>
                      <th className="px-5 py-4 font-bold">Preferred Date</th>
                      <th className="px-5 py-4 font-bold">Price</th>
                      <th className="px-5 py-4 font-bold">Status</th>
                      <th className="px-5 py-4 font-bold">Requested On</th>
                      <th className="px-5 py-4 text-right font-bold">
                        Contact
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#f0e7da] dark:divide-[#57302b]">
                    {requests.map((request) => (
                      <tr
                        key={request.id}
                        className="transition hover:bg-[#fffaf2] dark:hover:bg-[#351613]/70"
                      >
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                            {request.customerName}
                          </p>
                          <p className="mt-1 text-xs text-[#92786b] dark:text-[#bda195]">
                            {request.customerEmail || "No email provided"}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#92786b] dark:text-[#bda195]">
                            <PhoneIcon />
                            {request.customerPhone}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                            {request.serviceName}
                          </p>
                          {request.service && (
                            <p className="mt-1 text-xs text-[#a18b7d] dark:text-[#9f8175]">
                              {request.service.slug}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4 text-[#72574d] dark:text-[#d3bcae]">
                          {formatDate(request.preferredDate)}
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                            {formatCurrency(request.priceAtBooking)}
                          </p>
                          <p className="mt-1 text-xs text-[#92786b] dark:text-[#bda195]">
                            {request.pricingTypeAtBooking === "FIXED"
                              ? "Fixed price"
                              : "Starting from"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <ServiceRequestStatusSelect
                            id={request.id}
                            initialStatus={request.status}
                          />
                        </td>

                        <td className="px-5 py-4 text-xs text-[#92786b] dark:text-[#bda195]">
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
              <div className="divide-y divide-[#f0e7da] md:hidden dark:divide-[#57302b]">
                {requests.map((request) => (
                  <article key={request.id} className="space-y-4 p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                          {request.customerName}
                        </h3>
                        <p className="mt-1 text-sm text-[#92786b] dark:text-[#bda195]">
                          {request.serviceName}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-full border border-[#e8d8b8] bg-[#fff8e9] px-2.5 py-1 text-[10px] font-bold text-[#986a18] dark:border-[#765322] dark:bg-[#3c2912] dark:text-[#f2c66f]">
                        {request.status.replaceAll("_", " ")}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#fbf6ed] p-3 dark:bg-[#351613]">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wide text-[#a18b7d] dark:text-[#bda195]">
                          Preferred Date
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                          {formatDate(request.preferredDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wide text-[#a18b7d] dark:text-[#bda195]">
                          Price Snapshot
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                          {formatCurrency(request.priceAtBooking)}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wide text-[#a18b7d] dark:text-[#bda195]">
                          Requested On
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                          {formatDate(request.createdAt)}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wide text-[#a18b7d] dark:text-[#bda195]">
                          Pricing Type
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                          {request.pricingTypeAtBooking === "FIXED"
                            ? "Fixed price"
                            : "Starting from"}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-[#72574d] dark:text-[#d3bcae]">
                      <p className="flex items-center gap-2">
                        <PhoneIcon />
                        {request.customerPhone}
                      </p>
                      <p className="break-all">
                        {request.customerEmail || "No email provided"}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-[#eee4d6] pt-3 dark:border-[#57302b]">
                      <p className="text-xs font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                        Update Request Status
                      </p>
                      <ServiceRequestStatusSelect
                        id={request.id}
                        initialStatus={request.status}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-[#92786b] dark:text-[#bda195]">
                        Contact customer
                      </p>
                      <ServiceRequestContactActions
                        name={request.customerName}
                        phone={request.customerPhone}
                        serviceName={request.serviceName}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
  iconClass,
  accent,
}: {
  title: string;
  value: number;
  description: string;
  icon: ReactNode;
  iconClass: string;
  accent: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-[#e8dccb] border-l-4 ${accent} bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-[#57302b] dark:bg-[#2b1110]`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#92786b] dark:text-[#bda195]">
          {title}
        </p>
        <div
          className={`flex size-10 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold tabular-nums text-[#5c201d] dark:text-[#f8e9d0]">
        {value}
      </p>

      <p className="mt-1 text-xs text-[#a18b7d] dark:text-[#9f8175]">
        {description}
      </p>
    </div>
  );
}

function PhoneIcon() {
  return (
    <span className="inline-block size-1.5 shrink-0 rounded-full bg-[#c89222]" />
  );
}
