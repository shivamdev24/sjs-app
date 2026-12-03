// import Link from "next/link";
// import { redirect } from "next/navigation";
// import type { LucideIcon } from "lucide-react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   BriefcaseBusiness,
//   CalendarDays,
//   CheckCircle2,
//   Clock3,
//   Info,
//   Package,
//   PackageCheck,
//   ReceiptText,
//   ShoppingBag,
//   Truck,
//   XCircle,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// /* -------------------------------------------------------------------------- */
// /* Config                                                                     */
// /* -------------------------------------------------------------------------- */

// const DASHBOARD_PATH = "/dashboard";
// const ORDERS_PATH = "/orders";
// const SHOP_PATH = "/our-store";
// const SERVICES_PATH = "/"; // Route where customers request services
// const TIME_ZONE = "Asia/Kolkata";

// const orderDetailPath = (id: string) => `/dashboard/orders/${id}`;

// const CARD = "rounded-2xl border border-slate-200 bg-white shadow-sm";

// const DONE_STATUSES = ["DELIVERED", "COMPLETED"];
// const STOPPED_STATUSES = ["CANCELLED", "REFUNDED", "REJECTED", "FAILED"];
// const ACTIVE_SERVICE_STATUSES = ["PENDING", "CONFIRMED", "IN_PROGRESS"];

// const FILTERS = [
//   { key: "all", label: "All" },
//   { key: "active", label: "In progress" },
//   { key: "delivered", label: "Delivered" },
//   { key: "cancelled", label: "Cancelled" },
// ] as const;

// type FilterKey = (typeof FILTERS)[number]["key"];
// type FilterTab = { key: FilterKey; label: string; count: number };

// type Tone = "success" | "info" | "warning" | "danger" | "neutral";

// const TONE_CLASSES: Record<Tone, string> = {
//   success: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
//   info: "bg-blue-50 text-blue-700 ring-blue-600/20",
//   warning: "bg-amber-50 text-amber-700 ring-amber-600/20",
//   danger: "bg-red-50 text-red-700 ring-red-600/20",
//   neutral: "bg-slate-100 text-slate-700 ring-slate-500/20",
// };

// const STATUS_TONES: Record<string, Tone> = {
//   PAID: "success",
//   SUCCESS: "success",
//   SUCCESSFUL: "success",
//   COMPLETED: "success",
//   DELIVERED: "success",
//   CONFIRMED: "success",
//   PROCESSING: "info",
//   SHIPPED: "info",
//   IN_PROGRESS: "info",
//   PENDING: "warning",
//   CANCELLED: "danger",
//   REFUNDED: "danger",
//   REJECTED: "danger",
//   FAILED: "danger",
// };

// const PROGRESS_STEPS = [
//   { label: "Order placed", icon: ReceiptText },
//   { label: "Processing", icon: Package },
//   { label: "Shipped", icon: Truck },
//   { label: "Delivered", icon: PackageCheck },
// ];

// /* -------------------------------------------------------------------------- */
// /* Helpers                                                                    */
// /* -------------------------------------------------------------------------- */

// const formatStatus = (status: string) =>
//   status
//     .toLowerCase()
//     .replace(/_/g, " ")
//     .replace(/\b\w/g, (char) => char.toUpperCase());

// const formatDate = (date: Date | null | undefined) => {
//   if (!date) return "Not available";

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//     hour: "numeric",
//     minute: "2-digit",
//     timeZone: TIME_ZONE,
//   }).format(date);
// };

// const money = (value: unknown, currency?: string | null) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: currency || "INR",
//   }).format(Number(value));

// function getProgressStage(status: string): number {
//   switch (status) {
//     case "DELIVERED":
//     case "COMPLETED":
//       return 3;
//     case "SHIPPED":
//       return 2;
//     case "PROCESSING":
//     case "CONFIRMED":
//       return 1;
//     default:
//       return 0;
//   }
// }

// function matchesFilter(status: string, filter: FilterKey): boolean {
//   const normalized = status.toUpperCase();

//   switch (filter) {
//     case "active":
//       return (
//         !DONE_STATUSES.includes(normalized) &&
//         !STOPPED_STATUSES.includes(normalized)
//       );
//     case "delivered":
//       return DONE_STATUSES.includes(normalized);
//     case "cancelled":
//       return STOPPED_STATUSES.includes(normalized);
//     default:
//       return true;
//   }
// }

// function parseFilter(value: string | string[] | undefined): FilterKey {
//   const raw = Array.isArray(value) ? value[0] : value;
//   return FILTERS.find((filter) => filter.key === raw)?.key ?? "all";
// }

// /* -------------------------------------------------------------------------- */
// /* Data                                                                       */
// /* -------------------------------------------------------------------------- */

// // The list only needs item fields it displays. Payments and status history
// // are loaded on the detail page.
// function getOrders(userId: string) {
//   return prisma.order.findMany({
//     where: { userId },
//     include: {
//       items: {
//         select: { id: true, productName: true, productImage: true },
//         orderBy: { createdAt: "asc" },
//       },
//     },
//     orderBy: { createdAt: "desc" },
//   });
// }

// function getServiceRequests(userId: string) {
//   return prisma.serviceRequest.findMany({
//     where: { userId },
//     include: {
//       service: {
//         select: { id: true, name: true, price: true, duration: true },
//       },
//     },
//     orderBy: { createdAt: "desc" },
//   });
// }

// type OrderRow = Awaited<ReturnType<typeof getOrders>>[number];
// type ServiceRow = Awaited<ReturnType<typeof getServiceRequests>>[number];

// /* -------------------------------------------------------------------------- */
// /* Components                                                                 */
// /* -------------------------------------------------------------------------- */

// function StatusPill({ status, prefix }: { status: string; prefix?: string }) {
//   const tone = STATUS_TONES[status.toUpperCase()] ?? "neutral";

//   return (
//     <span
//       className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${TONE_CLASSES[tone]}`}
//     >
//       {prefix ? `${prefix}: ` : null}
//       {formatStatus(status)}
//     </span>
//   );
// }

// function InfoItem({
//   label,
//   value,
// }: {
//   label: string;
//   value: string | number | null | undefined;
// }) {
//   return (
//     <div>
//       <dt className="text-xs text-slate-400">{label}</dt>
//       <dd className="mt-1 break-words text-sm font-semibold text-slate-800">
//         {value || "Not available"}
//       </dd>
//     </div>
//   );
// }

// function EmptyState({
//   icon: Icon,
//   title,
//   description,
//   actionLabel,
//   href,
// }: {
//   icon: LucideIcon;
//   title: string;
//   description: string;
//   actionLabel: string;
//   href: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
//       <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//         <Icon className="h-7 w-7" aria-hidden="true" />
//       </div>

//       <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
//       <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
//         {description}
//       </p>

//       <Link
//         href={href}
//         className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
//       >
//         {actionLabel}
//         <ArrowRight className="h-4 w-4" aria-hidden="true" />
//       </Link>
//     </div>
//   );
// }

// function FilterTabs({
//   tabs,
//   active,
// }: {
//   tabs: FilterTab[];
//   active: FilterKey;
// }) {
//   return (
//     <nav
//       aria-label="Filter orders"
//       className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
//     >
//       {tabs.map((tab) => {
//         const isActive = tab.key === active;
//         const href =
//           tab.key === "all" ? ORDERS_PATH : `${ORDERS_PATH}?filter=${tab.key}`;

//         return (
//           <Link
//             key={tab.key}
//             href={href}
//             aria-current={isActive ? "page" : undefined}
//             className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
//               isActive
//                 ? "bg-slate-900 text-white shadow-sm"
//                 : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
//             }`}
//           >
//             {tab.label}
//             <span
//               className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
//                 isActive
//                   ? "bg-white/20 text-white"
//                   : "bg-slate-100 text-slate-600"
//               }`}
//             >
//               {tab.count}
//             </span>
//           </Link>
//         );
//       })}
//     </nav>
//   );
// }

// function ItemThumbs({ items }: { items: OrderRow["items"] }) {
//   const visible = items.slice(0, 3);
//   const hiddenCount = items.length - visible.length;

//   return (
//     <div className="flex shrink-0 -space-x-3">
//       {visible.map((item) =>
//         item.productImage ? (
//           <img
//             key={item.id}
//             src={item.productImage}
//             alt=""
//             className="h-12 w-12 rounded-xl border-2 border-white object-cover shadow-sm"
//           />
//         ) : (
//           <div
//             key={item.id}
//             className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white bg-slate-100 shadow-sm"
//           >
//             <Package className="h-5 w-5 text-slate-400" aria-hidden="true" />
//           </div>
//         ),
//       )}

//       {hiddenCount > 0 && (
//         <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white bg-slate-900 text-xs font-semibold text-white shadow-sm">
//           +{hiddenCount}
//         </div>
//       )}
//     </div>
//   );
// }

// function OrderCard({ order }: { order: OrderRow }) {
//   const status = order.status.toUpperCase();
//   const isStopped = STOPPED_STATUSES.includes(status);
//   const stage = getProgressStage(status);
//   const StageIcon = PROGRESS_STEPS[stage].icon;
//   const itemCount = order.items.length;

//   return (
//     <article className={`${CARD} overflow-hidden transition hover:shadow-md`}>
//       <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
//         <div className="min-w-0">
//           <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
//             Order
//           </p>
//           <h3 className="mt-1 break-all font-mono text-base font-bold text-slate-900 sm:text-lg">
//             {order.orderNumber}
//           </h3>
//           <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
//             <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
//             {formatDate(order.createdAt)}
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <StatusPill status={order.status} />
//           <StatusPill status={order.paymentStatus} prefix="Payment" />
//         </div>
//       </div>

//       <div className="flex items-center gap-4 border-t border-slate-100 px-5 py-4 sm:px-6">
//         <ItemThumbs items={order.items} />

//         <div className="min-w-0">
//           <p className="truncate text-sm font-semibold text-slate-900">
//             {order.items[0]?.productName ?? "No items"}
//           </p>
//           <p className="text-xs text-slate-500">
//             {itemCount} {itemCount === 1 ? "item" : "items"}
//           </p>
//         </div>
//       </div>

//       {isStopped ? (
//         <div className="flex items-center gap-2 border-t border-red-100 bg-red-50 px-5 py-3 text-xs font-medium text-red-700 sm:px-6">
//           <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
//           <span>
//             {formatStatus(status)}
//             {order.cancelledAt && ` on ${formatDate(order.cancelledAt)}`}
//           </span>
//         </div>
//       ) : (
//         <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
//           <div className="flex items-center justify-between gap-4">
//             <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
//               <StageIcon
//                 className="h-4 w-4 text-emerald-600"
//                 aria-hidden="true"
//               />
//               {PROGRESS_STEPS[stage].label}
//             </div>
//             <span className="text-xs text-slate-400">
//               Step {stage + 1} of {PROGRESS_STEPS.length}
//             </span>
//           </div>

//           <div aria-hidden="true" className="mt-3 grid grid-cols-4 gap-1.5">
//             {PROGRESS_STEPS.map((step, index) => (
//               <span
//                 key={step.label}
//                 className={`h-1.5 rounded-full transition-colors ${
//                   index <= stage ? "bg-emerald-500" : "bg-slate-200"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
//         <div>
//           <p className="text-xs text-slate-500">Total</p>
//           <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-900">
//             {money(order.totalAmount, order.currency)}
//           </p>
//         </div>

//         <Link
//           href={orderDetailPath(order.id)}
//           className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-700"
//         >
//           View details
//           <ArrowRight className="h-4 w-4" aria-hidden="true" />
//         </Link>
//       </div>
//     </article>
//   );
// }

// function ServiceCard({ request }: { request: ServiceRow }) {
//   return (
//     <article className={`${CARD} p-5 sm:p-6`}>
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//         <div className="min-w-0">
//           <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
//             Service request
//           </p>
//           <h3 className="mt-1 text-lg font-bold text-slate-900">
//             {request.serviceName}
//           </h3>
//           <p className="mt-1 break-all font-mono text-xs text-slate-400">
//             {request.id}
//           </p>
//         </div>

//         <StatusPill status={request.status} />
//       </div>

//       <dl className="mt-5 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
//         <InfoItem
//           label="Preferred date"
//           value={
//             request.preferredDate ? formatDate(request.preferredDate) : null
//           }
//         />
//         <InfoItem label="Preferred time" value={request.preferredTime} />
//         <InfoItem label="Duration" value={request.service?.duration} />
//         <InfoItem
//           label="Service price"
//           value={
//             request.service?.price != null ? money(request.service.price) : null
//           }
//         />
//       </dl>

//       {/* {request.description && (
//         <div className="mt-4 rounded-xl border border-slate-100 p-4">
//           <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
//             Your request
//           </p>
//           <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
//             {request.description}
//           </p>
//         </div>
//       )} */}

//       {request.adminNotes && (
//         <div className="mt-4 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
//           <Info
//             className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
//             aria-hidden="true"
//           />
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
//               Update from our team
//             </p>
//             <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-blue-900">
//               {request.adminNotes}
//             </p>
//           </div>
//         </div>
//       )}

//       <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-400">
//         Requested {formatDate(request.createdAt)} · Updated{" "}
//         {formatDate(request.updatedAt)}
//       </p>
//     </article>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* Page                                                                       */
// /* -------------------------------------------------------------------------- */

// interface PageProps {
//   searchParams: Promise<{ filter?: string | string[] }>;
// }

// export default async function OrdersPage({ searchParams }: PageProps) {
//   const { filter } = await searchParams;

//   const user = await getCurrentUser();
//   if (!user) redirect("/login");

//   const [orders, serviceRequests] = await Promise.all([
//     getOrders(user.id),
//     getServiceRequests(user.id),
//   ]);

//   const activeFilter = parseFilter(filter);
//   const visibleOrders = orders.filter((order) =>
//     matchesFilter(order.status, activeFilter),
//   );

//   const tabs: FilterTab[] = FILTERS.map((filterOption) => ({
//     ...filterOption,
//     count: orders.filter((order) =>
//       matchesFilter(order.status, filterOption.key),
//     ).length,
//   }));

//   const inProgressCount = orders.filter((order) =>
//     matchesFilter(order.status, "active"),
//   ).length;

//   const deliveredCount = orders.filter((order) =>
//     matchesFilter(order.status, "delivered"),
//   ).length;

//   const activeServiceCount = serviceRequests.filter((request) =>
//     ACTIVE_SERVICE_STATUSES.includes(request.status.toUpperCase()),
//   ).length;

//   const stats: { label: string; value: number; icon: LucideIcon }[] = [
//     { label: "Total orders", value: orders.length, icon: ShoppingBag },
//     { label: "In progress", value: inProgressCount, icon: Clock3 },
//     { label: "Delivered", value: deliveredCount, icon: CheckCircle2 },
//     {
//       label: "Active services",
//       value: activeServiceCount,
//       icon: BriefcaseBusiness,
//     },
//   ];

//   return (
//     <main className="min-h-screen bg-slate-50">
//       <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
//         {/* Header */}
//         <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <Link
//               href={DASHBOARD_PATH}
//               className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
//             >
//               <ArrowLeft className="h-4 w-4" aria-hidden="true" />
//               Back to dashboard
//             </Link>

//             <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
//               My orders &amp; services
//             </h1>
//             <p className="mt-2 max-w-2xl text-sm text-slate-500">
//               Track your purchases, deliveries and service requests in one
//               place.
//             </p>
//           </div>

//           <Link
//             href={SHOP_PATH}
//             className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
//           >
//             Shop now
//             <ArrowRight className="h-4 w-4" aria-hidden="true" />
//           </Link>
//         </header>

//         {/* Summary */}
//         <section
//           aria-label="Order summary"
//           className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
//         >
//           {stats.map((stat) => (
//             <div key={stat.label} className={`${CARD} p-5`}>
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
//                   <stat.icon className="h-5 w-5" aria-hidden="true" />
//                 </div>
//                 <p className="text-sm font-medium text-slate-500">
//                   {stat.label}
//                 </p>
//               </div>
//               <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
//                 {stat.value}
//               </p>
//             </div>
//           ))}
//         </section>

//         {/* Product orders */}
//         <section aria-labelledby="orders-heading" className="space-y-5">
//           <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//             <div>
//               <h2
//                 id="orders-heading"
//                 className="text-xl font-bold text-slate-900"
//               >
//                 Product orders
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 {orders.length} {orders.length === 1 ? "order" : "orders"} in
//                 total
//               </p>
//             </div>

//             <FilterTabs tabs={tabs} active={activeFilter} />
//           </div>

//           {orders.length === 0 ? (
//             <EmptyState
//               icon={Package}
//               title="No orders yet"
//               description="When you place an order, it will appear here with its delivery and payment status."
//               actionLabel="Start shopping"
//               href={SHOP_PATH}
//             />
//           ) : visibleOrders.length === 0 ? (
//             <EmptyState
//               icon={Package}
//               title="No orders in this view"
//               description="Try another filter to see your other orders."
//               actionLabel="Show all orders"
//               href={ORDERS_PATH}
//             />
//           ) : (
//             <ul className="grid gap-4">
//               {visibleOrders.map((order) => (
//                 <li key={order.id}>
//                   <OrderCard order={order} />
//                 </li>
//               ))}
//             </ul>
//           )}
//         </section>

//         {/* Service requests */}
//         <section aria-labelledby="services-heading" className="space-y-5">
//           <div>
//             <h2
//               id="services-heading"
//               className="text-xl font-bold text-slate-900"
//             >
//               My service requests
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Follow the progress of the services you have requested.
//             </p>
//           </div>

//           {serviceRequests.length === 0 ? (
//             <EmptyState
//               icon={BriefcaseBusiness}
//               title="No service requests"
//               description="Your service bookings and requests will appear here."
//               actionLabel="Browse services"
//               href={SERVICES_PATH}
//             />
//           ) : (
//             <ul className="grid gap-4">
//               {serviceRequests.map((request) => (
//                 <li key={request.id}>
//                   <ServiceCard request={request} />
//                 </li>
//               ))}
//             </ul>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { redirect } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Info,
  Package,
  PackageCheck,
  ReceiptText,
  ShoppingBag,
  Truck,
  XCircle,
  ShieldCheck,
  Sparkles,
  CreditCard,
  ChevronRight,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

/* -------------------------------------------------------------------------- */
/* Config                                                                     */
/* -------------------------------------------------------------------------- */

const DASHBOARD_PATH = "/dashboard";
const ORDERS_PATH = "/dashboard/orders";
const SHOP_PATH = "/our-store";
const SERVICES_PATH = "/";
const TIME_ZONE = "Asia/Kolkata";

const orderDetailPath = (id: string) => `/dashboard/orders/${id}`;

const CARD =
  "rounded-[22px] border border-[#eae6dc] bg-white shadow-[0_4px_18px_rgba(37,43,56,0.025)]";

const DONE_STATUSES = ["DELIVERED", "COMPLETED"];
const STOPPED_STATUSES = ["CANCELLED", "REFUNDED", "REJECTED", "FAILED"];
const ACTIVE_SERVICE_STATUSES = ["PENDING", "CONFIRMED", "IN_PROGRESS"];

const FILTERS = [
  { key: "all", label: "All orders" },
  { key: "active", label: "In progress" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];
type FilterTab = { key: FilterKey; label: string; count: number };

type Tone = "success" | "info" | "warning" | "danger" | "neutral";

const TONE_CLASSES: Record<Tone, string> = {
  success: "bg-[#eaf5ee] text-[#28764a] ring-[#28764a]/15",
  info: "bg-[#edf2fa] text-[#416b9f] ring-[#416b9f]/15",
  warning: "bg-[#fbf3df] text-[#98742c] ring-[#98742c]/15",
  danger: "bg-[#fceeed] text-[#b34d48] ring-[#b34d48]/15",
  neutral: "bg-[#f1f0ec] text-[#777466] ring-[#777466]/15",
};

const STATUS_TONES: Record<string, Tone> = {
  PAID: "success",
  SUCCESS: "success",
  SUCCESSFUL: "success",
  COMPLETED: "success",
  DELIVERED: "success",
  CONFIRMED: "success",
  PROCESSING: "info",
  SHIPPED: "info",
  IN_PROGRESS: "info",
  PENDING: "warning",
  CANCELLED: "danger",
  REFUNDED: "danger",
  REJECTED: "danger",
  FAILED: "danger",
};

const PROGRESS_STEPS = [
  { label: "Order placed", icon: ReceiptText },
  { label: "Processing", icon: Package },
  { label: "Shipped", icon: Truck },
  { label: "Delivered", icon: PackageCheck },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const formatStatus = (status: string) =>
  status
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const formatDate = (date: Date | null | undefined) => {
  if (!date) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(date);
};

const money = (value: unknown, currency?: string | null) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency || "INR",
  }).format(Number(value));

function getProgressStage(status: string): number {
  switch (status) {
    case "DELIVERED":
    case "COMPLETED":
      return 3;
    case "SHIPPED":
      return 2;
    case "PROCESSING":
    case "CONFIRMED":
      return 1;
    default:
      return 0;
  }
}

function matchesFilter(status: string, filter: FilterKey): boolean {
  const normalized = status.toUpperCase();

  switch (filter) {
    case "active":
      return (
        !DONE_STATUSES.includes(normalized) &&
        !STOPPED_STATUSES.includes(normalized)
      );
    case "delivered":
      return DONE_STATUSES.includes(normalized);
    case "cancelled":
      return STOPPED_STATUSES.includes(normalized);
    default:
      return true;
  }
}

function parseFilter(value: string | string[] | undefined): FilterKey {
  const raw = Array.isArray(value) ? value[0] : value;
  return FILTERS.find((filter) => filter.key === raw)?.key ?? "all";
}

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

function getOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        select: { id: true, productName: true, productImage: true },
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

function getServiceRequests(userId: string) {
  return prisma.serviceRequest.findMany({
    where: { userId },
    include: {
      service: {
        select: { id: true, name: true, price: true, duration: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

type OrderRow = Awaited<ReturnType<typeof getOrders>>[number];
type ServiceRow = Awaited<ReturnType<typeof getServiceRequests>>[number];

/* -------------------------------------------------------------------------- */
/* Components                                                                 */
/* -------------------------------------------------------------------------- */

function StatusPill({ status, prefix }: { status: string; prefix?: string }) {
  const tone = STATUS_TONES[status.toUpperCase()] ?? "neutral";

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold ring-1 ring-inset ${TONE_CLASSES[tone]}`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {prefix ? `${prefix}: ` : null}
      {formatStatus(status)}
    </span>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string | number | null | undefined;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#a09a8d]">
        {label}
      </dt>
      <dd className="mt-2 break-words text-sm font-semibold text-[#343a46]">
        {value || "Not available"}
      </dd>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  count,
}: {
  eyebrow: string;
  title: string;
  description: string;
  count?: number;
}) {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#a18448]">
          {eyebrow}
        </p>
        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#252b38] sm:text-2xl">
          {title}
        </h2>
        <p className="mt-1.5 text-sm text-[#858274]">{description}</p>
      </div>

      {count !== undefined && (
        <span className="inline-flex w-fit items-center rounded-full bg-[#f1eee5] px-3 py-1.5 text-xs font-semibold text-[#81704c]">
          {count} {count === 1 ? "record" : "records"}
        </span>
      )}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  href,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
}) {
  return (
    <div className="rounded-[24px] border border-dashed border-[#ded8ca] bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5f0e4] text-[#a18448]">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>

      <h3 className="mt-5 text-lg font-bold text-[#252b38]">{title}</h3>

      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#858274]">
        {description}
      </p>

      <Link
        href={href}
        className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-[#252b38] px-5 text-sm font-semibold text-white transition hover:bg-[#414b5e]"
      >
        {actionLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

function FilterTabs({
  tabs,
  active,
}: {
  tabs: FilterTab[];
  active: FilterKey;
}) {
  return (
    <nav
      aria-label="Filter orders"
      className="flex max-w-full gap-1 overflow-x-auto rounded-xl border border-[#eae6dc] bg-white p-1.5 shadow-sm"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        const href =
          tab.key === "all" ? ORDERS_PATH : `${ORDERS_PATH}?filter=${tab.key}`;

        return (
          <Link
            key={tab.key}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-semibold transition sm:text-sm ${
              isActive
                ? "bg-[#252b38] text-white shadow-sm"
                : "text-[#817f74] hover:bg-[#f5f3ed] hover:text-[#252b38]"
            }`}
          >
            {tab.label}
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] tabular-nums ${
                isActive
                  ? "bg-white/15 text-white"
                  : "bg-[#f1f0ec] text-[#777466]"
              }`}
            >
              {tab.count}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

function ItemThumbs({ items }: { items: OrderRow["items"] }) {
  const visible = items.slice(0, 3);
  const hiddenCount = items.length - visible.length;

  return (
    <div className="flex shrink-0 -space-x-3">
      {visible.map((item) =>
        item.productImage ? (
          <img
            key={item.id}
            src={item.productImage}
            alt=""
            className="h-12 w-12 rounded-xl border-[3px] border-white bg-[#f5f3ed] object-cover shadow-sm"
          />
        ) : (
          <div
            key={item.id}
            className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-white bg-[#f1f0ec] shadow-sm"
          >
            <Package className="h-5 w-5 text-[#9c978a]" aria-hidden="true" />
          </div>
        ),
      )}

      {hiddenCount > 0 && (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-white bg-[#252b38] text-xs font-bold text-white shadow-sm">
          +{hiddenCount}
        </div>
      )}
    </div>
  );
}

function OrderCard({ order }: { order: OrderRow }) {
  const status = order.status.toUpperCase();
  const isStopped = STOPPED_STATUSES.includes(status);
  const stage = getProgressStage(status);
  const StageIcon = PROGRESS_STEPS[stage].icon;
  const itemCount = order.items.length;

  return (
    <article
      className={`${CARD} group overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:border-[#d9cba9] hover:shadow-[0_14px_35px_rgba(37,43,56,0.07)]`}
    >
      {/* Order heading */}
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#a18448]">
            Order reference
          </p>

          <h3 className="mt-2 break-all font-mono text-base font-bold text-[#252b38] sm:text-lg">
            {order.orderNumber}
          </h3>

          <p className="mt-2 flex items-center gap-2 text-xs text-[#918d81]">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDate(order.createdAt)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <StatusPill status={order.status} />
          <StatusPill status={order.paymentStatus} prefix="Payment" />
        </div>
      </div>

      {/* Products */}
      <div className="flex items-center gap-4 border-y border-[#efede7] px-5 py-4 sm:px-6">
        <ItemThumbs items={order.items} />

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-[#343a46]">
            {order.items[0]?.productName ?? "No items"}
          </p>
          <p className="mt-1 text-xs text-[#918d81]">
            {itemCount} {itemCount === 1 ? "item" : "items"} in this order
          </p>
        </div>

        <span className="hidden rounded-full bg-[#f5f3ed] px-3 py-1.5 text-[10px] font-semibold text-[#817b6d] sm:inline-flex">
          Product order
        </span>
      </div>

      {/* Progress */}
      {isStopped ? (
        <div className="flex items-center gap-3 border-b border-[#f4dfdc] bg-[#fdf4f2] px-5 py-4 text-xs font-semibold text-[#ae5149] sm:px-6">
          <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {formatStatus(status)}
            {order.cancelledAt && ` on ${formatDate(order.cancelledAt)}`}
          </span>
        </div>
      ) : (
        <div className="border-b border-[#efede7] px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#343a46]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#edf5ee] text-[#398255]">
                <StageIcon className="h-4 w-4" aria-hidden="true" />
              </span>
              {PROGRESS_STEPS[stage].label}
            </div>

            <span className="text-[10px] font-semibold text-[#918d81]">
              Step {stage + 1} of {PROGRESS_STEPS.length}
            </span>
          </div>

          <div aria-hidden="true" className="mt-4 grid grid-cols-4 gap-1.5">
            {PROGRESS_STEPS.map((step, index) => (
              <span
                key={step.label}
                className={`h-1.5 rounded-full transition-colors ${
                  index <= stage ? "bg-[#6b9b77]" : "bg-[#e9e7e0]"
                }`}
              />
            ))}
          </div>

          <div className="mt-2 hidden grid-cols-4 text-[9px] font-medium text-[#a09a8d] sm:grid">
            {PROGRESS_STEPS.map((step) => (
              <span key={step.label}>{step.label}</span>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col gap-4 bg-[#fbfaf7] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#a09a8d]">
            Order total
          </p>

          <p className="mt-1 text-xl font-bold tabular-nums text-[#252b38]">
            {money(order.totalAmount, order.currency)}
          </p>
        </div>

        <Link
          href={orderDetailPath(order.id)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-5 text-sm font-semibold text-white transition hover:bg-[#414b5e]"
        >
          View order details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function ServiceCard({ request }: { request: ServiceRow }) {
  return (
    <article
      className={`${CARD} overflow-hidden transition duration-300 hover:border-[#d9cba9] hover:shadow-md`}
    >
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5f0e4] text-[#a18448]">
            <BriefcaseBusiness size={21} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#a18448]">
              Service request
            </p>

            <h3 className="mt-1.5 text-base font-bold text-[#252b38] sm:text-lg">
              {request.serviceName}
            </h3>

            <p className="mt-1 break-all font-mono text-[10px] text-[#a09a8d]">
              Reference: {request.id}
            </p>
          </div>
        </div>

        <StatusPill status={request.status} />
      </div>

      <div className="grid gap-5 border-y border-[#efede7] bg-[#fbfaf7] p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
        <InfoItem
          label="Preferred date"
          value={
            request.preferredDate ? formatDate(request.preferredDate) : null
          }
        />

        <InfoItem label="Preferred time" value={request.preferredTime} />

        <InfoItem label="Duration" value={request.service?.duration} />

        <InfoItem
          label="Service price"
          value={
            request.service?.price != null ? money(request.service.price) : null
          }
        />
      </div>

      {request.adminNotes && (
        <div className="m-5 flex gap-3 rounded-2xl border border-[#dfe7f1] bg-[#f2f6fb] p-4 sm:m-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#55779e]">
            <Info className="h-4 w-4" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#55779e]">
              Update from our team
            </p>

            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#405b79]">
              {request.adminNotes}
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-5 text-[10px] text-[#a09a8d] sm:px-6 sm:pb-6">
        <span>Requested {formatDate(request.createdAt)}</span>
        <span>Updated {formatDate(request.updatedAt)}</span>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

interface PageProps {
  searchParams: Promise<{ filter?: string | string[] }>;
}

export default async function OrdersPage({ searchParams }: PageProps) {
  const { filter } = await searchParams;

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [orders, serviceRequests] = await Promise.all([
    getOrders(user.id),
    getServiceRequests(user.id),
  ]);

  const activeFilter = parseFilter(filter);

  const visibleOrders = orders.filter((order) =>
    matchesFilter(order.status, activeFilter),
  );

  const tabs: FilterTab[] = FILTERS.map((filterOption) => ({
    ...filterOption,
    count: orders.filter((order) =>
      matchesFilter(order.status, filterOption.key),
    ).length,
  }));

  const inProgressCount = orders.filter((order) =>
    matchesFilter(order.status, "active"),
  ).length;

  const deliveredCount = orders.filter((order) =>
    matchesFilter(order.status, "delivered"),
  ).length;

  const activeServiceCount = serviceRequests.filter((request) =>
    ACTIVE_SERVICE_STATUSES.includes(request.status.toUpperCase()),
  ).length;

  const stats: { label: string; value: number; icon: LucideIcon }[] = [
    { label: "Total orders", value: orders.length, icon: ShoppingBag },
    { label: "In progress", value: inProgressCount, icon: Clock3 },
    { label: "Delivered", value: deliveredCount, icon: CheckCircle2 },
    {
      label: "Active services",
      value: activeServiceCount,
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-7 text-[#252b38] sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Link
              href={DASHBOARD_PATH}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#858274] transition hover:text-[#252b38]"
            >
              <ArrowLeft size={16} />
              Back to dashboard
            </Link>

            <div className="mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a18448]">
              <ShoppingBag size={14} />
              My Account
              <ChevronRight size={13} />
              Orders & Services
            </div>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#252b38] sm:text-4xl">
              My orders &amp; services
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#858274]">
              Track your purchases, deliveries and service requests in one
              convenient place.
            </p>
          </div>

          <Link
            href={SHOP_PATH}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#414b5e]"
          >
            <ShoppingBag size={16} />
            Continue shopping
            <ArrowRight size={16} />
          </Link>
        </header>

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-[26px] bg-[#202737] text-white shadow-[0_15px_45px_rgba(31,39,55,0.10)]">
          <div className="pointer-events-none absolute -right-16 -top-32 h-80 w-80 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-5 -top-24 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-36 left-1/3 h-64 w-64 rounded-full bg-[#a18448]/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c7aa6b]/30 bg-[#c7aa6b]/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#dfc58d]">
                <Sparkles size={13} />
                Your purchase overview
              </span>

              <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                Every purchase,
                <span className="block text-[#d6bd82]">
                  every update, right here.
                </span>
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
                Keep track of your product orders and service bookings. Check
                payment information and stay updated on progress.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:min-w-[180px] sm:flex-col sm:items-start sm:gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d6bd82]/15 text-[#dfc58d]">
                <ReceiptText size={22} />
              </div>

              <div>
                <p className="text-3xl font-bold tabular-nums text-white">
                  {orders.length + serviceRequests.length}
                </p>
                <p className="mt-1 text-xs text-slate-300">Total records</p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section aria-label="Order summary">
          <div className="mb-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a18448]">
              At a glance
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#252b38]">
              Your activity
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`${CARD} p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f0e4] text-[#a18448]">
                    <stat.icon size={21} aria-hidden="true" />
                  </div>

                  <span className="text-[10px] font-bold tracking-widest text-[#c3bdae]">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-5 text-3xl font-bold tabular-nums text-[#252b38]">
                  {stat.value}
                </p>

                <p className="mt-1 text-xs font-medium text-[#858274]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Product orders */}
        <section aria-labelledby="orders-heading" className="space-y-5">
          <SectionHeading
            eyebrow="Shopping activity"
            title="Product orders"
            description="View your purchases, payment status and delivery progress."
            count={orders.length}
          />

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <h3
              id="orders-heading"
              className="text-sm font-semibold text-[#55594f]"
            >
              Filter your orders
            </h3>

            <FilterTabs tabs={tabs} active={activeFilter} />
          </div>

          {orders.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No orders yet"
              description="When you place an order, it will appear here with its delivery and payment status."
              actionLabel="Start shopping"
              href={SHOP_PATH}
            />
          ) : visibleOrders.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No orders in this view"
              description="There are no orders matching this filter. Try viewing all orders."
              actionLabel="Show all orders"
              href={ORDERS_PATH}
            />
          ) : (
            <ul className="grid gap-5">
              {visibleOrders.map((order) => (
                <li key={order.id}>
                  <OrderCard order={order} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Services */}
        <section aria-labelledby="services-heading" className="space-y-5">
          <SectionHeading
            eyebrow="Your bookings"
            title="My service requests"
            description="Follow the progress of the services you have requested."
            count={serviceRequests.length}
          />

          {serviceRequests.length === 0 ? (
            <EmptyState
              icon={BriefcaseBusiness}
              title="No service requests"
              description="Your service bookings and requests will appear here."
              actionLabel="Browse services"
              href={SERVICES_PATH}
            />
          ) : (
            <ul className="grid gap-5">
              {serviceRequests.map((request) => (
                <li key={request.id}>
                  <ServiceCard request={request} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#eae6dc] bg-[#f1eee5] px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck size={19} className="shrink-0 text-[#a18448]" />

            <p className="text-xs leading-5 text-[#777466]">
              Your order and service information is available securely through
              your account.
            </p>
          </div>

          <Link
            href={DASHBOARD_PATH}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#806733] transition hover:text-[#4c3b1b]"
          >
            Account dashboard
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
