// import Link from "next/link";
// import { redirect } from "next/navigation";
// import {
//   MessageSquare,
//   MessageCircle,
//   CalendarCheck,
//   Inbox,
//   Clock3,
//   CheckCircle2,
//   ArrowUpRight,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   Users,
//   AlertCircle,
//   Filter,
// } from "lucide-react";

// import type { LucideIcon } from "lucide-react";

// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";
// import { getEnquiries } from "@/services/Enquiry";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";

// import type {
//   EnquiryFilter,
//   EnquiryType,
//   EnquiryStatus,
// } from "@/services/Enquiry";

// /* -------------------------------------------------------------------------- */
// /* Helpers                                                                    */
// /* -------------------------------------------------------------------------- */

// const dateFormat = (date: Date) =>
//   new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   }).format(date);

// const dateTimeFormat = (date: Date) =>
//   new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//     hour: "numeric",
//     minute: "2-digit",
//   }).format(date);

// const statusStyles: Record<string, string> = {
//   NEW: "bg-blue-100 text-blue-700",
//   READ: "bg-gray-100 text-gray-700",
//   REPLIED: "bg-indigo-100 text-indigo-700",
//   RESOLVED: "bg-green-100 text-green-700",
//   SPAM: "bg-red-100 text-red-700",

//   PENDING: "bg-amber-100 text-amber-700",
//   CONTACTED: "bg-blue-100 text-blue-700",
//   INTERESTED: "bg-purple-100 text-purple-700",
//   FOLLOW_UP: "bg-orange-100 text-orange-700",
//   CONVERTED: "bg-green-100 text-green-700",
//   LOST: "bg-red-100 text-red-700",

//   CONFIRMED: "bg-blue-100 text-blue-700",
//   IN_PROGRESS: "bg-orange-100 text-orange-700",
//   COMPLETED: "bg-green-100 text-green-700",
//   CANCELLED: "bg-red-100 text-red-700",
// };

// function StatusBadge({ status }: { status: string }) {
//   return (
//     <Badge
//       variant="outline"
//       className={`border-0 whitespace-nowrap ${
//         statusStyles[status] ?? "bg-muted text-muted-foreground"
//       }`}
//     >
//       {status.replaceAll("_", " ")}
//     </Badge>
//   );
// }

// const enquiryTypeConfig: Record<
//   EnquiryType,
//   {
//     label: string;
//     icon: LucideIcon;
//     className: string;
//   }
// > = {
//   CONTACT: {
//     label: "Contact",
//     icon: MessageSquare,
//     className: "bg-blue-100 text-blue-700",
//   },
//   WHATSAPP: {
//     label: "WhatsApp",
//     icon: MessageCircle,
//     className: "bg-green-100 text-green-700",
//   },
//   SERVICE: {
//     label: "Service",
//     icon: CalendarCheck,
//     className: "bg-purple-100 text-purple-700",
//   },
// };

// function TypeBadge({ type }: { type: EnquiryType }) {
//   const config = enquiryTypeConfig[type];
//   const Icon = config.icon;

//   return (
//     <Badge variant="outline" className={`gap-1 border-0 ${config.className}`}>
//       <Icon className="size-3" />
//       {config.label}
//     </Badge>
//   );
// }

// function StatCard({
//   title,
//   value,
//   description,
//   icon: Icon,
//   href,
// }: {
//   title: string;
//   value: number;
//   description: string;
//   icon: LucideIcon;
//   href: string;
// }) {
//   return (
//     <Link href={href} className="block">
//       <Card className="transition-shadow hover:shadow-md">
//         <CardContent className="p-5">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <p className="text-sm text-muted-foreground">{title}</p>

//               <h3 className="mt-2 text-2xl font-bold tracking-tight">
//                 {value.toLocaleString("en-IN")}
//               </h3>

//               <p className="mt-1 text-xs text-muted-foreground">
//                 {description}
//               </p>
//             </div>

//             <div className="rounded-xl bg-primary/10 p-3 text-primary">
//               <Icon className="size-5" />
//             </div>
//           </div>

//           <div className="mt-4 flex items-center text-xs font-medium text-primary">
//             View enquiries
//             <ArrowUpRight className="ml-1 size-3.5" />
//           </div>
//         </CardContent>
//       </Card>
//     </Link>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* Navigation                                                                 */
// /* -------------------------------------------------------------------------- */

// const tabs = [
//   {
//     label: "All Enquiries",
//     value: "ALL",
//     icon: Inbox,
//   },
//   {
//     label: "Contact Messages",
//     value: "CONTACT",
//     icon: MessageSquare,
//   },
//   {
//     label: "WhatsApp Leads",
//     value: "WHATSAPP",
//     icon: MessageCircle,
//   },
//   {
//     label: "Service Enquiries",
//     value: "SERVICE",
//     icon: CalendarCheck,
//   },
// ] as const;

// const statusOptions: Record<string, { label: string; value: string }[]> = {
//   ALL: [
//     { label: "All Statuses", value: "ALL" },
//     { label: "New", value: "NEW" },
//     { label: "Read", value: "READ" },
//     { label: "Replied", value: "REPLIED" },
//     { label: "Resolved", value: "RESOLVED" },
//     { label: "Pending", value: "PENDING" },
//     { label: "Contacted", value: "CONTACTED" },
//     { label: "Interested", value: "INTERESTED" },
//     { label: "Follow Up", value: "FOLLOW_UP" },
//     { label: "Converted", value: "CONVERTED" },
//     { label: "Lost", value: "LOST" },
//     { label: "Confirmed", value: "CONFIRMED" },
//     { label: "In Progress", value: "IN_PROGRESS" },
//     { label: "Completed", value: "COMPLETED" },
//     { label: "Cancelled", value: "CANCELLED" },
//   ],

//   CONTACT: [
//     { label: "All Statuses", value: "ALL" },
//     { label: "New", value: "NEW" },
//     { label: "Read", value: "READ" },
//     { label: "Replied", value: "REPLIED" },
//     { label: "Resolved", value: "RESOLVED" },
//     { label: "Spam", value: "SPAM" },
//   ],

//   WHATSAPP: [
//     { label: "All Statuses", value: "ALL" },
//     { label: "Pending", value: "PENDING" },
//     { label: "Contacted", value: "CONTACTED" },
//     { label: "Interested", value: "INTERESTED" },
//     { label: "Follow Up", value: "FOLLOW_UP" },
//     { label: "Converted", value: "CONVERTED" },
//     { label: "Lost", value: "LOST" },
//   ],

//   SERVICE: [
//     { label: "All Statuses", value: "ALL" },
//     { label: "Pending", value: "PENDING" },
//     { label: "Confirmed", value: "CONFIRMED" },
//     { label: "In Progress", value: "IN_PROGRESS" },
//     { label: "Completed", value: "COMPLETED" },
//     { label: "Cancelled", value: "CANCELLED" },
//   ],
// };

// function makeHref(values: {
//   type?: string;
//   search?: string;
//   status?: string;
//   page?: number;
// }) {
//   const params = new URLSearchParams();

//   if (values.type && values.type !== "ALL") {
//     params.set("type", values.type);
//   }

//   if (values.search) {
//     params.set("search", values.search);
//   }

//   if (values.status && values.status !== "ALL") {
//     params.set("status", values.status);
//   }

//   if (values.page && values.page > 1) {
//     params.set("page", String(values.page));
//   }

//   const query = params.toString();

//   return `/admin/enquiries${query ? `?${query}` : ""}`;
// }

// /* -------------------------------------------------------------------------- */
// /* Page                                                                       */
// /* -------------------------------------------------------------------------- */

// type SearchParams = {
//   type?: string;
//   search?: string;
//   status?: string;
//   page?: string;
// };

// export default async function EnquiriesPage({
//   searchParams,
// }: {
//   searchParams: Promise<SearchParams>;
// }) {
//   /* --------------------------- Authorization ---------------------------- */

//   const currentUser = await getCurrentUser();

//   if (!currentUser) {
//     redirect("/login");
//   }

//   if (
//     !currentUser.isActive ||
//     !["ADMIN", "SUPER_ADMIN", "STAFF"].includes(currentUser.role)
//   ) {
//     redirect("/admin");
//   }

//   /* ---------------------------- URL filters ----------------------------- */

//   const params = await searchParams;

//   const validTypes = ["ALL", "CONTACT", "WHATSAPP", "SERVICE"];

//   const type = validTypes.includes(params.type ?? "")
//     ? (params.type as EnquiryType | "ALL")
//     : "ALL";

//   const search = params.search?.trim() ?? "";
//   const status = params.status ?? "ALL";

//   const parsedPage = Number(params.page);
//   const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

//   const pageSize = 15;

//   const filters: EnquiryFilter = {
//     type,
//     search,
//     status: status as EnquiryStatus | "ALL",
//     page,
//     pageSize,
//   };

//   /* ---------------------------- Fetch data ------------------------------ */

//   const now = new Date();

//   const [
//     data,
//     totalContact,
//     totalWhatsApp,
//     totalService,

//     newContact,
//     newWhatsApp,
//     newService,

//     followUpWhatsApp,
//     inProgressService,

//     resolvedContact,
//     resolvedWhatsApp,
//     completedService,
//   ] = await Promise.all([
//     getEnquiries(filters),

//     prisma.contactMessage.count(),
//     prisma.whatsAppRequest.count(),
//     prisma.serviceRequest.count(),

//     prisma.contactMessage.count({
//       where: { status: "NEW" },
//     }),
//     prisma.whatsAppRequest.count({
//       where: { status: "PENDING" },
//     }),
//     prisma.serviceRequest.count({
//       where: { status: "PENDING" },
//     }),

//     prisma.whatsAppRequest.count({
//       where: {
//         status: "FOLLOW_UP",
//         OR: [{ followUpAt: null }, { followUpAt: { lte: now } }],
//       },
//     }),

//     prisma.serviceRequest.count({
//       where: { status: "IN_PROGRESS" },
//     }),

//     prisma.contactMessage.count({
//       where: { status: "RESOLVED" },
//     }),
//     prisma.whatsAppRequest.count({
//       where: { status: { in: ["CONVERTED", "LOST"] } },
//     }),
//     prisma.serviceRequest.count({
//       where: { status: "COMPLETED" },
//     }),
//   ]);
//   console.log("Enquiry statistics:", {
//     totalContact,
//     totalWhatsApp,
//     totalService,
//     newContact,
//     newWhatsApp,
//     newService,
//     followUpWhatsApp,
//     inProgressService,
//     resolvedContact,
//     resolvedWhatsApp,
//     completedService,
//   });
//   const totalEnquiries = totalContact + totalWhatsApp + totalService;

//   const newEnquiries = newContact + newWhatsApp + newService;

//   const pendingAttention = followUpWhatsApp + inProgressService;

//   const resolvedEnquiries =
//     resolvedContact + resolvedWhatsApp + completedService;

//   const totalPages = data.pagination.totalPages;

//   const selectedStatuses = statusOptions[type] ?? statusOptions.ALL;

//   const currentHref = (nextPage: number) =>
//     makeHref({
//       type,
//       search,
//       status,
//       page: nextPage,
//     });

//   /* ---------------------------------------------------------------------- */
//   /* Render                                                                 */
//   /* ---------------------------------------------------------------------- */

//   return (
//     <div className="space-y-6 p-6">
//       {/* Header */}

//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//             <Inbox className="size-4 text-primary" />
//             Customer Management
//           </div>

//           <h1 className="mt-2 text-2xl font-bold tracking-tight">Enquiries</h1>

//           <p className="mt-1 text-sm text-muted-foreground">
//             Manage contact messages, WhatsApp leads and service enquiries from
//             one place.
//           </p>
//         </div>

//         <Button variant="outline">
//           <Link href="/admin">Back to Dashboard</Link>
//         </Button>
//       </div>

//       {/* Attention banner */}

//       {newEnquiries + pendingAttention > 0 && (
//         <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
//           <div className="flex items-start gap-3">
//             <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-600" />

//             <div>
//               <p className="font-semibold text-amber-900">
//                 Enquiries requiring attention
//               </p>

//               <p className="mt-1 text-sm text-amber-800">
//                 {newEnquiries} new enquiries and {pendingAttention} pending
//                 follow-ups or ongoing service requests.
//               </p>
//             </div>
//           </div>

//           <Button size="sm" variant="outline">
//             <Link
//               href={makeHref({ type: "ALL", status: "NEW" })}
//               className="flex items-center "
//             >
//               Review new enquiries
//               <ArrowUpRight className="ml-2 size-4" />
//             </Link>
//           </Button>
//         </div>
//       )}

//       {/* Statistics */}

//       <section className="space-y-3">
//         <h2 className="text-sm font-semibold text-muted-foreground">
//           ENQUIRY OVERVIEW
//         </h2>

//         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <StatCard
//             title="Total Enquiries"
//             value={totalEnquiries}
//             description={`${totalContact} contact · ${totalWhatsApp} WhatsApp · ${totalService} service`}
//             icon={Inbox}
//             href="/admin/enquiries"
//           />

//           <StatCard
//             title="New Enquiries"
//             value={newEnquiries}
//             description="Awaiting initial attention"
//             icon={MessageSquare}
//             href={makeHref({ type: "ALL", status: "NEW" })}
//           />

//           <StatCard
//             title="Pending Follow-ups"
//             value={pendingAttention}
//             description="WhatsApp follow-ups and ongoing services"
//             icon={Clock3}
//             href="/admin/enquiries?type=WHATSAPP&status=FOLLOW_UP"
//           />

//           <StatCard
//             title="Resolved"
//             value={resolvedEnquiries}
//             description="Resolved, converted or completed"
//             icon={CheckCircle2}
//             href="/admin/enquiries"
//           />
//         </div>
//       </section>

//       {/* Enquiry source overview */}

//       <section className="grid gap-4 sm:grid-cols-3">
//         <Link href={makeHref({ type: "CONTACT" })}>
//           <Card className="transition-shadow hover:shadow-md">
//             <CardContent className="flex items-center gap-4 p-4">
//               <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
//                 <MessageSquare className="size-5" />
//               </div>

//               <div>
//                 <p className="text-sm text-muted-foreground">
//                   Contact Messages
//                 </p>
//                 <p className="text-xl font-bold">{totalContact}</p>
//               </div>

//               <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
//             </CardContent>
//           </Card>
//         </Link>

//         <Link href={makeHref({ type: "WHATSAPP" })}>
//           <Card className="transition-shadow hover:shadow-md">
//             <CardContent className="flex items-center gap-4 p-4">
//               <div className="rounded-xl bg-green-100 p-3 text-green-700">
//                 <MessageCircle className="size-5" />
//               </div>

//               <div>
//                 <p className="text-sm text-muted-foreground">WhatsApp Leads</p>
//                 <p className="text-xl font-bold">{totalWhatsApp}</p>
//               </div>

//               <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
//             </CardContent>
//           </Card>
//         </Link>

//         <Link href={makeHref({ type: "SERVICE" })}>
//           <Card className="transition-shadow hover:shadow-md">
//             <CardContent className="flex items-center gap-4 p-4">
//               <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
//                 <CalendarCheck className="size-5" />
//               </div>

//               <div>
//                 <p className="text-sm text-muted-foreground">
//                   Service Enquiries
//                 </p>
//                 <p className="text-xl font-bold">{totalService}</p>
//               </div>

//               <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
//             </CardContent>
//           </Card>
//         </Link>
//       </section>

//       {/* Enquiry list */}

//       <section className="space-y-4">
//         <div>
//           <h2 className="text-lg font-semibold">Manage Enquiries</h2>

//           <p className="mt-1 text-sm text-muted-foreground">
//             Browse and manage incoming customer enquiries.
//           </p>
//         </div>

//         {/* Tabs */}

//         <div className="flex gap-2 overflow-x-auto border-b pb-2">
//           {tabs.map((tab) => {
//             const Icon = tab.icon;
//             const active = type === tab.value;

//             return (
//               <Link
//                 key={tab.value}
//                 href={makeHref({
//                   type: tab.value,
//                   search,
//                   page: 1,
//                 })}
//                 className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
//                   active
//                     ? "bg-primary text-primary-foreground"
//                     : "text-muted-foreground hover:bg-muted hover:text-foreground"
//                 }`}
//               >
//                 <Icon className="size-4" />
//                 {tab.label}
//               </Link>
//             );
//           })}
//         </div>

//         {/* Search and filters */}

//         <Card>
//           <CardContent className="p-4">
//             <form
//               action="/admin/enquiries"
//               method="GET"
//               className="flex flex-col gap-3 lg:flex-row"
//             >
//               {type !== "ALL" && (
//                 <input type="hidden" name="type" value={type} />
//               )}

//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

//                 <input
//                   type="search"
//                   name="search"
//                   defaultValue={search}
//                   placeholder="Search name, email, phone or message..."
//                   className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
//                 />
//               </div>

//               <div className="flex flex-col gap-3 sm:flex-row">
//                 <div className="relative">
//                   <Filter className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

//                   <select
//                     name="status"
//                     defaultValue={status}
//                     className="h-10 w-full min-w-44 appearance-none rounded-md border bg-background pl-9 pr-8 text-sm outline-none focus:border-primary"
//                   >
//                     {selectedStatuses.map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <Button type="submit">Apply Filters</Button>

//                 <Button variant="outline">
//                   <Link href={makeHref({ type })}>Reset</Link>
//                 </Button>
//               </div>
//             </form>
//           </CardContent>
//         </Card>

//         {/* Results count */}

//         <div className="flex flex-wrap items-center justify-between gap-2">
//           <p className="text-sm text-muted-foreground">
//             Showing{" "}
//             <span className="font-semibold text-foreground">
//               {data.enquiries.length}
//             </span>{" "}
//             of{" "}
//             <span className="font-semibold text-foreground">
//               {data.pagination.total}
//             </span>{" "}
//             enquiries
//           </p>

//           {(search || status !== "ALL") && (
//             <Button variant="ghost" size="sm">
//               <Link href={makeHref({ type })}>Clear filters</Link>
//             </Button>
//           )}
//         </div>

//         {/* Table */}

//         <Card>
//           <CardContent className="p-0">
//             {data.enquiries.length === 0 ? (
//               <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
//                 <div className="rounded-full bg-muted p-4">
//                   <Inbox className="size-8 text-muted-foreground" />
//                 </div>

//                 <h3 className="mt-4 font-semibold">No enquiries found</h3>

//                 <p className="mt-1 max-w-sm text-sm text-muted-foreground">
//                   {search || status !== "ALL"
//                     ? "Try changing your search or filters."
//                     : "Customer enquiries will appear here when someone contacts you."}
//                 </p>

//                 {(search || status !== "ALL" || type !== "ALL") && (
//                   <Button className="mt-4" variant="outline">
//                     <Link href="/admin/enquiries">View all enquiries</Link>
//                   </Button>
//                 )}
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full text-sm">
//                   <thead>
//                     <tr className="border-b bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
//                       <th className="px-4 py-3 font-medium">Customer</th>

//                       <th className="px-4 py-3 font-medium">Enquiry</th>

//                       <th className="px-4 py-3 font-medium">Type</th>

//                       <th className="px-4 py-3 font-medium">Status</th>

//                       <th className="px-4 py-3 font-medium">Submitted</th>

//                       <th className="px-4 py-3 text-right font-medium">
//                         Action
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y">
//                     {data.enquiries.map((enquiry) => (
//                       <tr
//                         key={`${enquiry.type}-${enquiry.id}`}
//                         className="transition-colors hover:bg-muted/30"
//                       >
//                         {/* Customer */}

//                         <td className="min-w-52 px-4 py-4">
//                           <p className="font-medium">{enquiry.name}</p>

//                           {enquiry.email && (
//                             <p className="mt-1 text-xs text-muted-foreground">
//                               {enquiry.email}
//                             </p>
//                           )}

//                           {enquiry.phone && (
//                             <p className="mt-1 text-xs text-muted-foreground">
//                               {enquiry.phone}
//                             </p>
//                           )}
//                         </td>

//                         {/* Subject */}

//                         <td className="min-w-48 max-w-64 px-4 py-4">
//                           <p className="font-medium">{enquiry.subject}</p>

//                           {enquiry.message && (
//                             <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
//                               {enquiry.message}
//                             </p>
//                           )}
//                         </td>

//                         {/* Type */}

//                         <td className="px-4 py-4">
//                           <TypeBadge type={enquiry.type} />
//                         </td>

//                         {/* Status */}

//                         <td className="px-4 py-4">
//                           <StatusBadge status={enquiry.status} />
//                         </td>

//                         {/* Date */}

//                         <td className="min-w-36 px-4 py-4">
//                           <p className="text-sm">
//                             {dateFormat(enquiry.createdAt)}
//                           </p>

//                           <p className="mt-1 text-xs text-muted-foreground">
//                             {dateTimeFormat(enquiry.createdAt)}
//                           </p>
//                         </td>

//                         {/* Action */}

//                         <td className="px-4 py-4 text-right">
//                           <Button size="sm" variant="outline">
//                             <Link
//                               className="flex items-center "
//                               href={`/admin/enquiries/${enquiry.type.toLowerCase()}/${enquiry.id}`}
//                             >
//                               View
//                               <ArrowUpRight className="ml-1 size-3.5" />
//                             </Link>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         {/* Pagination */}

//         {data.pagination.total > 0 && (
//           <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//             <p className="text-sm text-muted-foreground">
//               Page {page} of {Math.max(totalPages, 1)}
//             </p>

//             <div className="flex items-center gap-2">
//               <Button
//                 variant="outline"
//                 size="sm"
//                 disabled={!data.pagination.hasPreviousPage}
//                 className="bg-white"
//               >
//                 <Link
//                   href={currentHref(page - 1)}
//                   aria-disabled={!data.pagination.hasPreviousPage}
//                   tabIndex={data.pagination.hasPreviousPage ? 0 : -1}
//                   className="flex items-center "
//                 >
//                   <ChevronLeft className="mr-1 size-4" />
//                   Previous
//                 </Link>
//               </Button>

//               <Button
//                 variant="outline"
//                 size="sm"
//                 disabled={!data.pagination.hasNextPage}
//                 className="bg-white"
//               >
//                 <Link
//                   href={currentHref(page + 1)}
//                   aria-disabled={!data.pagination.hasNextPage}
//                   tabIndex={data.pagination.hasNextPage ? 0 : -1}
//                   className="flex items-center bg-white"
//                 >
//                   Next
//                   <ChevronRight className="ml-1 size-4" />
//                 </Link>
//               </Button>
//             </div>
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

import Link from "next/link";
import { redirect } from "next/navigation";
import {
  MessageSquare,
  MessageCircle,
  CalendarCheck,
  Inbox,
  Clock3,
  CheckCircle2,
  ArrowUpRight,
  Search,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Filter,
  Users,
  TrendingUp,
  RefreshCcw,
  Sparkles,
  ArrowLeft,
  CalendarDays,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { getEnquiries } from "@/services/Enquiry";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import type {
  EnquiryFilter,
  EnquiryType,
  EnquiryStatus,
} from "@/services/Enquiry";

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const dateFormat = (date: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);

const dateTimeFormat = (date: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(date);

const statusStyles: Record<string, string> = {
  NEW: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  READ: "border-gray-200 bg-gray-100 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300",
  REPLIED:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300",
  RESOLVED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  SPAM: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",

  PENDING:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300",
  CONTACTED:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  INTERESTED:
    "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/50 dark:text-purple-300",
  FOLLOW_UP:
    "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-300",
  CONVERTED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  LOST: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",

  CONFIRMED:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  IN_PROGRESS:
    "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-300",
  COMPLETED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  CANCELLED:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={`whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold ${
        statusStyles[status] ?? "border-border bg-muted text-muted-foreground"
      }`}
    >
      {status.replaceAll("_", " ")}
    </Badge>
  );
}

const enquiryTypeConfig: Record<
  EnquiryType,
  {
    label: string;
    icon: LucideIcon;
    className: string;
  }
> = {
  CONTACT: {
    label: "Contact",
    icon: MessageSquare,
    className:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  },
  WHATSAPP: {
    label: "WhatsApp",
    icon: MessageCircle,
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
  SERVICE: {
    label: "Service",
    icon: CalendarCheck,
    className:
      "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/50 dark:text-purple-300",
  },
};

function TypeBadge({ type }: { type: EnquiryType }) {
  const config = enquiryTypeConfig[type];
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={`gap-1.5 whitespace-nowrap flex items-center  rounded-full px-2.5 py-1 text-[11px] font-semibold ${config.className}`}
    >
      <Icon className="size-3.5" />
      {config.label}
    </Badge>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  href,
  accent,
}: {
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
  href: string;
  accent: string;
}) {
  return (
    <Link href={href} className="group block">
      <Card className="relative h-full overflow-hidden border-[#eadbd2] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />

        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">
                {title}
              </p>

              <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f8e9d2]">
                {value.toLocaleString("en-IN")}
              </h3>

              <p className="mt-1.5 text-xs text-muted-foreground">
                {description}
              </p>
            </div>

            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#f7eee7] text-[#a80707] transition-transform group-hover:scale-110 dark:bg-[#421b18] dark:text-[#f2b84b]">
              <Icon className="size-5" />
            </div>
          </div>

          <div className="mt-5 flex items-center text-xs font-semibold text-[#a80707] dark:text-[#f2b84b]">
            View enquiries
            <ArrowUpRight className="ml-1 size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

const tabs = [
  {
    label: "All Enquiries",
    value: "ALL",
    icon: Inbox,
  },
  {
    label: "Contact Messages",
    value: "CONTACT",
    icon: MessageSquare,
  },
  {
    label: "WhatsApp Leads",
    value: "WHATSAPP",
    icon: MessageCircle,
  },
  {
    label: "Service Enquiries",
    value: "SERVICE",
    icon: CalendarCheck,
  },
] as const;

const statusOptions: Record<string, { label: string; value: string }[]> = {
  ALL: [
    { label: "All Statuses", value: "ALL" },
    { label: "New", value: "NEW" },
    { label: "Read", value: "READ" },
    { label: "Replied", value: "REPLIED" },
    { label: "Resolved", value: "RESOLVED" },
    { label: "Pending", value: "PENDING" },
    { label: "Contacted", value: "CONTACTED" },
    { label: "Interested", value: "INTERESTED" },
    { label: "Follow Up", value: "FOLLOW_UP" },
    { label: "Converted", value: "CONVERTED" },
    { label: "Lost", value: "LOST" },
    { label: "Confirmed", value: "CONFIRMED" },
    { label: "In Progress", value: "IN_PROGRESS" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Cancelled", value: "CANCELLED" },
  ],

  CONTACT: [
    { label: "All Statuses", value: "ALL" },
    { label: "New", value: "NEW" },
    { label: "Read", value: "READ" },
    { label: "Replied", value: "REPLIED" },
    { label: "Resolved", value: "RESOLVED" },
    { label: "Spam", value: "SPAM" },
  ],

  WHATSAPP: [
    { label: "All Statuses", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Contacted", value: "CONTACTED" },
    { label: "Interested", value: "INTERESTED" },
    { label: "Follow Up", value: "FOLLOW_UP" },
    { label: "Converted", value: "CONVERTED" },
    { label: "Lost", value: "LOST" },
  ],

  SERVICE: [
    { label: "All Statuses", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Confirmed", value: "CONFIRMED" },
    { label: "In Progress", value: "IN_PROGRESS" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Cancelled", value: "CANCELLED" },
  ],
};

function makeHref(values: {
  type?: string;
  search?: string;
  status?: string;
  page?: number;
}) {
  const params = new URLSearchParams();

  if (values.type && values.type !== "ALL") {
    params.set("type", values.type);
  }

  if (values.search) {
    params.set("search", values.search);
  }

  if (values.status && values.status !== "ALL") {
    params.set("status", values.status);
  }

  if (values.page && values.page > 1) {
    params.set("page", String(values.page));
  }

  const query = params.toString();

  return `/admin/enquiries${query ? `?${query}` : ""}`;
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

type SearchParams = {
  type?: string;
  search?: string;
  status?: string;
  page?: string;
};

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  /* Authorization */

  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/login");
  }

  if (
    !currentUser.isActive ||
    !["ADMIN", "SUPER_ADMIN", "STAFF"].includes(currentUser.role)
  ) {
    redirect("/admin");
  }

  /* URL filters */

  const params = await searchParams;

  const validTypes = ["ALL", "CONTACT", "WHATSAPP", "SERVICE"];

  const type = validTypes.includes(params.type ?? "")
    ? (params.type as EnquiryType | "ALL")
    : "ALL";

  const search = params.search?.trim() ?? "";
  const status = params.status ?? "ALL";

  const parsedPage = Number(params.page);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const pageSize = 15;

  const filters: EnquiryFilter = {
    type,
    search,
    status: status as EnquiryStatus | "ALL",
    page,
    pageSize,
  };

  /* Fetch data */

  const now = new Date();

  const [
    data,
    totalContact,
    totalWhatsApp,
    totalService,
    newContact,
    newWhatsApp,
    newService,
    followUpWhatsApp,
    inProgressService,
    resolvedContact,
    resolvedWhatsApp,
    completedService,
  ] = await Promise.all([
    getEnquiries(filters),

    prisma.contactMessage.count(),
    prisma.whatsAppRequest.count(),
    prisma.serviceRequest.count(),

    prisma.contactMessage.count({
      where: { status: "NEW" },
    }),
    prisma.whatsAppRequest.count({
      where: { status: "PENDING" },
    }),
    prisma.serviceRequest.count({
      where: { status: "PENDING" },
    }),

    prisma.whatsAppRequest.count({
      where: {
        status: "FOLLOW_UP",
        OR: [{ followUpAt: null }, { followUpAt: { lte: now } }],
      },
    }),

    prisma.serviceRequest.count({
      where: { status: "IN_PROGRESS" },
    }),

    prisma.contactMessage.count({
      where: { status: "RESOLVED" },
    }),
    prisma.whatsAppRequest.count({
      where: { status: { in: ["CONVERTED", "LOST"] } },
    }),
    prisma.serviceRequest.count({
      where: { status: "COMPLETED" },
    }),
  ]);

  const totalEnquiries = totalContact + totalWhatsApp + totalService;
  const newEnquiries = newContact + newWhatsApp + newService;
  const pendingAttention = followUpWhatsApp + inProgressService;

  const resolvedEnquiries =
    resolvedContact + resolvedWhatsApp + completedService;

  const totalPages = data.pagination.totalPages;
  const selectedStatuses = statusOptions[type] ?? statusOptions.ALL;

  const currentHref = (nextPage: number) =>
    makeHref({
      type,
      search,
      status,
      page: nextPage,
    });

  return (
    <div className="min-h-screen space-y-7 bg-[#f7f2e8] p-4 dark:bg-[#1b0909] sm:p-6 lg:p-8">
      {/* Header */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c201d] via-[#861d1a] to-[#a80707] p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 size-64 rounded-full border-[25px] border-amber-300/10" />

        <div className="relative">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to Dashboard
          </Link>

          <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
                <Sparkles className="size-4" />
                Customer Management
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Enquiries
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                Manage contact messages, WhatsApp leads and service enquiries
                from one centralized workspace.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm sm:self-auto">
              <Inbox className="size-5 text-amber-300" />
              <div>
                <p className="text-xl font-bold">
                  {totalEnquiries.toLocaleString("en-IN")}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-white/60">
                  Total enquiries
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Attention Banner */}

      {newEnquiries + pendingAttention > 0 && (
        <div className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4 dark:border-amber-900 dark:from-amber-950/40 dark:to-orange-950/30 sm:p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300">
                <AlertCircle className="size-5" />
              </div>

              <div>
                <p className="font-semibold text-amber-950 dark:text-amber-200">
                  Enquiries requiring attention
                </p>
                <p className="mt-1 text-sm text-amber-800/80 dark:text-amber-300/80">
                  <span className="font-bold">{newEnquiries}</span> new
                  enquiries and{" "}
                  <span className="font-bold">{pendingAttention}</span> pending
                  follow-ups or ongoing service requests.
                </p>
              </div>
            </div>

            <Button
              size="sm"
              className="shrink-0 bg-amber-600 text-white hover:bg-amber-700"
            >
              <Link
                href={makeHref({ type: "ALL", status: "NEW" })}
                className="flex items-center gap-1.5"
              >
                Review new enquiries
                <ArrowUpRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Statistics */}

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-[#5c201d] dark:text-[#f8e9d2]">
              Enquiry Overview
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Summary of all incoming customer enquiries
            </p>
          </div>
          <span className="rounded-full border border-[#eadbd2] bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground dark:border-[#57302b] dark:bg-[#2b1110]">
            Live overview
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Enquiries"
            value={totalEnquiries}
            description={`${totalContact} contact · ${totalWhatsApp} WhatsApp · ${totalService} service`}
            icon={Inbox}
            accent="bg-[#a80707]"
            href="/admin/enquiries"
          />

          <StatCard
            title="New Enquiries"
            value={newEnquiries}
            description="Awaiting initial attention"
            icon={MessageSquare}
            accent="bg-blue-500"
            href={makeHref({ type: "ALL", status: "NEW" })}
          />

          <StatCard
            title="Pending Follow-ups"
            value={pendingAttention}
            description="Follow-ups and ongoing services"
            icon={Clock3}
            accent="bg-amber-500"
            href={makeHref({ type: "WHATSAPP", status: "FOLLOW_UP" })}
          />

          <StatCard
            title="Resolved"
            value={resolvedEnquiries}
            description="Resolved, converted or completed"
            icon={CheckCircle2}
            accent="bg-emerald-500"
            href="/admin/enquiries"
          />
        </div>
      </section>

      {/* Source Overview */}

      <section className="space-y-4">
        <div>
          <h2 className="font-semibold text-[#5c201d] dark:text-[#f8e9d2]">
            Enquiry Sources
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            View enquiries by their source
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Link href={makeHref({ type: "CONTACT" })} className="group">
            <Card className="border-[#dbeafe] bg-white transition-all hover:-translate-y-1 hover:shadow-md dark:border-blue-900 dark:bg-[#2b1110]">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <MessageSquare className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">
                    Contact Messages
                  </p>
                  <p className="mt-1 text-2xl font-bold text-blue-700 dark:text-blue-300">
                    {totalContact.toLocaleString("en-IN")}
                  </p>
                </div>
                <ArrowUpRight className="ml-auto size-4 text-blue-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>

          <Link href={makeHref({ type: "WHATSAPP" })} className="group">
            <Card className="border-emerald-100 bg-white transition-all hover:-translate-y-1 hover:shadow-md dark:border-emerald-900 dark:bg-[#2b1110]">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <MessageCircle className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">
                    WhatsApp Leads
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                    {totalWhatsApp.toLocaleString("en-IN")}
                  </p>
                </div>
                <ArrowUpRight className="ml-auto size-4 text-emerald-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>

          <Link href={makeHref({ type: "SERVICE" })} className="group">
            <Card className="border-purple-100 bg-white transition-all hover:-translate-y-1 hover:shadow-md dark:border-purple-900 dark:bg-[#2b1110]">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                  <CalendarCheck className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">
                    Service Enquiries
                  </p>
                  <p className="mt-1 text-2xl font-bold text-purple-700 dark:text-purple-300">
                    {totalService.toLocaleString("en-IN")}
                  </p>
                </div>
                <ArrowUpRight className="ml-auto size-4 text-purple-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Enquiry List */}

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f8e9d2]">
            Manage Enquiries
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse, filter and manage incoming customer enquiries.
          </p>
        </div>

        {/* Tabs */}

        <div className="flex gap-2 overflow-x-auto border-b border-[#eadbd2] pb-3 dark:border-[#57302b]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = type === tab.value;

            return (
              <Link
                key={tab.value}
                href={makeHref({
                  type: tab.value,
                  search,
                  page: 1,
                })}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#a80707] text-white shadow-md shadow-red-900/15"
                    : "border border-transparent text-muted-foreground hover:border-[#eadbd2] hover:bg-white hover:text-[#5c201d] dark:hover:border-[#57302b] dark:hover:bg-[#2b1110] dark:hover:text-[#f8e9d2]"
                }`}
              >
                <Icon className="size-4" />
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Search and Filters */}

        <Card className="border-[#eadbd2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="p-4 sm:p-5">
            <form
              action="/admin/enquiries"
              method="GET"
              className="flex flex-col gap-3 xl:flex-row"
            >
              {type !== "ALL" && (
                <input type="hidden" name="type" value={type} />
              )}

              <div className="relative min-w-0 flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  name="search"
                  defaultValue={search}
                  placeholder="Search name, email, phone or message..."
                  className="h-11 w-full rounded-xl border border-[#eadbd2] bg-[#fcfaf7] pl-10 pr-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#57302b] dark:bg-[#351816] dark:focus:border-[#f2b84b]"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 sm:min-w-48">
                  <Filter className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <select
                    name="status"
                    defaultValue={status}
                    className="h-11 w-full appearance-none rounded-xl border border-[#eadbd2] bg-[#fcfaf7] pl-10 pr-8 text-sm outline-none focus:border-[#a80707] dark:border-[#57302b] dark:bg-[#351816] dark:focus:border-[#f2b84b]"
                  >
                    {selectedStatuses.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  type="submit"
                  className="h-11 rounded-xl bg-[#a80707] px-5 text-white hover:bg-[#870505] flex items-center gap-1"
                >
                  <Search className="mr-2 size-4" />
                  Apply Filters
                </Button>

                <Button
                  variant="outline"
                  className="h-11 rounded-xl border-[#eadbd2] dark:border-[#57302b]"
                >
                  <Link
                    href={makeHref({ type })}
                    className="flex items-center gap-1"
                  >
                    <RefreshCcw className="mr-2 size-4" />
                    Reset
                  </Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results Count */}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-bold text-foreground">
              {data.enquiries.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-foreground">
              {data.pagination.total}
            </span>{" "}
            enquiries
          </p>

          {(search || status !== "ALL") && (
            <Link
              href={makeHref({ type })}
              className="text-xs font-semibold text-[#a80707] hover:underline dark:text-[#f2b84b]"
            >
              Clear filters
            </Link>
          )}
        </div>

        {/* Table */}

        <Card className="overflow-hidden border-[#eadbd2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="p-0">
            {data.enquiries.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-[#f7eee7] text-[#a80707] dark:bg-[#421b18] dark:text-[#f2b84b]">
                  <Inbox className="size-8" />
                </div>

                <h3 className="mt-4 font-semibold text-[#5c201d] dark:text-[#f8e9d2]">
                  No enquiries found
                </h3>

                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  {search || status !== "ALL"
                    ? "Try changing your search or filters."
                    : "Customer enquiries will appear here when someone contacts you."}
                </p>

                {(search || status !== "ALL" || type !== "ALL") && (
                  <Button variant="outline" className="mt-4 rounded-xl">
                    <Link href="/admin/enquiries">View all enquiries</Link>
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-sm">
                  <thead>
                    <tr className="border-b border-[#eadbd2] bg-[#faf6f0] text-left text-[11px] uppercase tracking-wider text-muted-foreground dark:border-[#57302b] dark:bg-[#351816]">
                      <th className="px-5 py-4 font-semibold">Customer</th>
                      <th className="px-5 py-4 font-semibold">Enquiry</th>
                      <th className="px-5 py-4 font-semibold">Source</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 font-semibold">Submitted</th>
                      <th className="px-5 py-4 text-right font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#f0e6df] dark:divide-[#57302b]">
                    {data.enquiries.map((enquiry) => {
                      const name = enquiry.name || "Unknown Customer";
                      const initials = name
                        .split(" ")
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")
                        .toUpperCase();

                      return (
                        <tr
                          key={`${enquiry.type}-${enquiry.id}`}
                          className="transition-colors hover:bg-[#fcfaf7] dark:hover:bg-[#351816]"
                        >
                          <td className="min-w-56 px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f7eee7] text-xs font-bold text-[#a80707] dark:bg-[#421b18] dark:text-[#f2b84b]">
                                {initials || <Users className="size-4" />}
                              </div>

                              <div className="min-w-0">
                                <p className="truncate font-semibold text-[#49201c] dark:text-[#f8e9d2]">
                                  {name}
                                </p>

                                {enquiry.email && (
                                  <p className="mt-1 max-w-48 truncate text-xs text-muted-foreground">
                                    {enquiry.email}
                                  </p>
                                )}

                                {enquiry.phone && (
                                  <p className="mt-1 text-xs text-muted-foreground">
                                    {enquiry.phone}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>

                          <td className="min-w-64 max-w-80 px-5 py-4">
                            <p className="font-semibold text-foreground">
                              {enquiry.subject || "No subject"}
                            </p>

                            {enquiry.message && (
                              <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
                                {enquiry.message}
                              </p>
                            )}
                          </td>

                          <td className="px-5 py-4">
                            <TypeBadge type={enquiry.type} />
                          </td>

                          <td className="px-5 py-4">
                            <StatusBadge status={enquiry.status} />
                          </td>

                          <td className="min-w-40 px-5 py-4">
                            <div className="flex items-start gap-2">
                              <CalendarDays className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                              <div>
                                <p className="text-sm font-medium">
                                  {dateFormat(enquiry.createdAt)}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                  {dateTimeFormat(enquiry.createdAt)}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-right">
                            <Button
                              size="sm"
                              variant="outline"
                              className="rounded-lg border-[#eadbd2] text-[#a80707] hover:bg-[#f7eee7] hover:text-[#870505] dark:border-[#57302b] dark:text-[#f2b84b] dark:hover:bg-[#421b18]"
                            >
                              <Link
                                href={`/admin/enquiries/${enquiry.type.toLowerCase()}/${enquiry.id}`}
                                className="flex items-center gap-2"
                              >
                                View
                                <ArrowUpRight className="ml-1 size-3.5" />
                              </Link>
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}

        {data.pagination.total > 0 && (
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#eadbd2] bg-white p-4 dark:border-[#57302b] dark:bg-[#2b1110] sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[#5c201d] dark:text-[#f8e9d2]">
                Page {page} of {Math.max(totalPages, 1)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {data.pagination.total.toLocaleString("en-IN")} total results
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={!data.pagination.hasPreviousPage}
                className="rounded-lg border-[#eadbd2] dark:border-[#57302b]"
              >
                {data.pagination.hasPreviousPage ? (
                  <Link href={currentHref(page - 1)}>
                    <ChevronLeft className="mr-1 size-4" />
                    Previous
                  </Link>
                ) : (
                  <>
                    <ChevronLeft className="mr-1 size-4" />
                    Previous
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled={!data.pagination.hasNextPage}
                className="rounded-lg border-[#eadbd2] dark:border-[#57302b]"
              >
                {data.pagination.hasNextPage ? (
                  <Link href={currentHref(page + 1)}>
                    Next
                    <ChevronRight className="ml-1 size-4" />
                  </Link>
                ) : (
                  <>
                    Next
                    <ChevronRight className="ml-1 size-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eadbd2] pt-5 text-xs text-muted-foreground dark:border-[#57302b]">
        <p>Refinix Solutions · Enquiry Management</p>
        <p className="flex items-center gap-1.5">
          <TrendingUp className="size-3.5" />
          Customer communication overview
        </p>
      </div>
    </div>
  );
}
