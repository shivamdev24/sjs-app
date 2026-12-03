// import Link from "next/link";
// import { notFound, redirect } from "next/navigation";
// import type { ReactNode } from "react";
// import type { LucideIcon } from "lucide-react";
// import {
//   ArrowLeft,
//   CalendarDays,
//   CheckCircle2,
//   Clock3,
//   CreditCard,
//   FileText,
//   MapPin,
//   Package,
//   PackageCheck,
//   ReceiptText,
//   ShieldCheck,
//   Truck,
//   UserRound,
//   XCircle,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// /* -------------------------------------------------------------------------- */
// /* Config                                                                     */
// /* -------------------------------------------------------------------------- */

// const ORDERS_PATH = "/orders"; // Route of your orders list page
// const TIME_ZONE = "Asia/Kolkata";

// const CARD =
//   "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";

// const PAID_STATUSES = ["PAID", "COMPLETED", "SUCCESS", "SUCCESSFUL"];
// const STOPPED_STATUSES = ["CANCELLED", "REFUNDED", "REJECTED", "FAILED"];

// const PROGRESS_STEPS = [
//   { label: "Order placed", hint: "Received", icon: ReceiptText },
//   { label: "Processing", hint: "Being prepared", icon: Package },
//   { label: "Shipped", hint: "On the way", icon: Truck },
//   { label: "Delivered", hint: "Completed", icon: PackageCheck },
// ];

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
//   COMPLETED: "success",
//   DELIVERED: "success",
//   CONFIRMED: "success",
//   SUCCESS: "success",
//   SUCCESSFUL: "success",
//   PROCESSING: "info",
//   SHIPPED: "info",
//   IN_PROGRESS: "info",
//   PENDING: "warning",
//   CANCELLED: "danger",
//   REFUNDED: "danger",
//   REJECTED: "danger",
//   FAILED: "danger",
// };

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
//     month: "long",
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

// const toneFor = (status: string): Tone =>
//   STATUS_TONES[status.toUpperCase()] ?? "neutral";

// function getProgressStage(status: string): number {
//   if (status === "DELIVERED" || status === "COMPLETED") return 3;
//   if (status === "SHIPPED") return 2;
//   if (status === "PROCESSING" || status === "CONFIRMED") return 1;
//   return 0;
// }

// const ADDRESS_KEYS = [
//   "fullName",
//   "phone",
//   "email",
//   "address",
//   "landmark",
//   "city",
//   "state",
//   "postalCode",
//   "country",
// ] as const;

// type AddressKey = (typeof ADDRESS_KEYS)[number];
// type ParsedAddress = Partial<Record<AddressKey, string>>;

// function parseAddress(value: unknown): ParsedAddress | null {
//   if (!value || typeof value !== "object" || Array.isArray(value)) {
//     return null;
//   }

//   const record = value as Record<string, unknown>;
//   const parsed: ParsedAddress = {};

//   for (const key of ADDRESS_KEYS) {
//     const raw = record[key];
//     if (typeof raw === "string" && raw.trim()) {
//       parsed[key] = raw.trim();
//     }
//   }

//   return Object.keys(parsed).length > 0 ? parsed : null;
// }

// /* -------------------------------------------------------------------------- */
// /* Components                                                                 */
// /* -------------------------------------------------------------------------- */

// function StatusPill({ status, prefix }: { status: string; prefix?: string }) {
//   return (
//     <span
//       className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${TONE_CLASSES[toneFor(status)]}`}
//     >
//       {prefix ? `${prefix}: ` : null}
//       {formatStatus(status)}
//     </span>
//   );
// }

// function SectionHeader({
//   icon: Icon,
//   title,
//   description,
// }: {
//   icon: LucideIcon;
//   title: string;
//   description?: string;
// }) {
//   return (
//     <div className="flex items-center gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
//         <Icon className="h-5 w-5" aria-hidden="true" />
//       </div>
//       <div>
//         <h2 className="font-bold text-slate-900">{title}</h2>
//         {description && <p className="text-sm text-slate-500">{description}</p>}
//       </div>
//     </div>
//   );
// }

// function InfoItem({
//   label,
//   value,
// }: {
//   label: string;
//   value: string | null | undefined;
// }) {
//   return (
//     <div>
//       <dt className="text-xs text-slate-400">{label}</dt>
//       <dd className="mt-1 break-words text-sm font-medium text-slate-800">
//         {value || "Not available"}
//       </dd>
//     </div>
//   );
// }

// function SummaryRow({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex items-center justify-between gap-4">
//       <dt className="text-slate-500">{label}</dt>
//       <dd className="font-medium tabular-nums text-slate-800">{value}</dd>
//     </div>
//   );
// }

// function Notice({
//   tone,
//   title,
//   children,
// }: {
//   tone: "danger" | "warning";
//   title: string;
//   children: ReactNode;
// }) {
//   const isDanger = tone === "danger";
//   const Icon = isDanger ? XCircle : Clock3;

//   return (
//     <div
//       role={isDanger ? "alert" : "status"}
//       className={`flex gap-3 rounded-2xl border p-4 text-sm ${
//         isDanger
//           ? "border-red-200 bg-red-50 text-red-800"
//           : "border-amber-200 bg-amber-50 text-amber-800"
//       }`}
//     >
//       <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
//       <div>
//         <p className="font-semibold">{title}</p>
//         <div className="mt-1 leading-6">{children}</div>
//       </div>
//     </div>
//   );
// }

// function AddressCard({
//   title,
//   address,
// }: {
//   title: string;
//   address: ParsedAddress | null;
// }) {
//   const cityLine = [address?.city, address?.state, address?.postalCode]
//     .filter(Boolean)
//     .join(", ");

//   return (
//     <section className={CARD}>
//       <SectionHeader icon={MapPin} title={title} />

//       {address ? (
//         <div className="mt-5 space-y-1 text-sm text-slate-700">
//           {address.fullName && (
//             <p className="font-semibold text-slate-900">{address.fullName}</p>
//           )}
//           {address.address && <p className="leading-6">{address.address}</p>}
//           {address.landmark && (
//             <p className="text-slate-500">Near {address.landmark}</p>
//           )}
//           {cityLine && <p>{cityLine}</p>}
//           {address.country && <p>{address.country}</p>}
//           {address.phone && (
//             <p className="pt-2 text-xs text-slate-500">
//               Phone: {address.phone}
//             </p>
//           )}
//         </div>
//       ) : (
//         <p className="mt-5 text-sm text-slate-400">Address not available.</p>
//       )}
//     </section>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* Page                                                                       */
// /* -------------------------------------------------------------------------- */

// interface PageProps {
//   params: Promise<{ id: string }>;
// }

// export default async function OrderDetailPage({ params }: PageProps) {
//   const { id } = await params;

//   const user = await getCurrentUser();
//   if (!user) redirect("/login");

//   // Scoping by userId means a guessed URL returns 404 instead of another
//   // customer's order.
//   const order = await prisma.order.findFirst({
//     where: {
//       userId: user.id,
//       OR: [{ id }, { orderNumber: id }],
//     },
//     include: {
//       items: { orderBy: { createdAt: "asc" } },
//       payments: { orderBy: { createdAt: "desc" } },
//       statusHistory: { orderBy: { createdAt: "desc" } },
//     },
//   });

//   if (!order) notFound();

//   const orderStatus = String(order.status).toUpperCase();
//   const paymentStatus = String(order.paymentStatus).toUpperCase();
//   const isCOD = order.paymentMethod === "CASH_ON_DELIVERY";
//   const isStopped = STOPPED_STATUSES.includes(orderStatus);
//   const isPaid = PAID_STATUSES.includes(paymentStatus);
//   const progressStage = getProgressStage(orderStatus);
//   const progressPercent = (progressStage / (PROGRESS_STEPS.length - 1)) * 100;
//   const itemCount = order.items.length;
//   const discount = Number(order.discountAmount);
//   const shipping = Number(order.shippingAmount);
//   const shippingAddress = parseAddress(order.shippingAddress);
//   const billingAddress = parseAddress(order.billingAddress);

//   return (
//     <main className="min-h-screen bg-slate-50">
//       <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
//         <Link
//           href={ORDERS_PATH}
//           className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
//         >
//           <ArrowLeft className="h-4 w-4" aria-hidden="true" />
//           Back to my orders
//         </Link>

//         {/* Header */}
//         <header
//           className={`${CARD} flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between`}
//         >
//           <div className="min-w-0">
//             <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
//               Order number
//             </p>
//             <h1 className="mt-1 break-all text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//               {order.orderNumber}
//             </h1>
//             <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
//               <CalendarDays className="h-4 w-4" aria-hidden="true" />
//               Placed on {formatDate(order.createdAt)}
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             <StatusPill status={orderStatus} />
//             <StatusPill status={paymentStatus} prefix="Payment" />
//           </div>
//         </header>

//         {/* Notices */}
//         {isStopped && (
//           <Notice
//             tone="danger"
//             title={`Order ${formatStatus(orderStatus).toLowerCase()}`}
//           >
//             {order.cancelledAt && (
//               <>Cancelled on {formatDate(order.cancelledAt)}. </>
//             )}
//             If you have questions about this order, please contact our support
//             team.
//           </Notice>
//         )}

//         {!isCOD && !isPaid && !isStopped && (
//           <Notice
//             tone={paymentStatus === "FAILED" ? "danger" : "warning"}
//             title={
//               paymentStatus === "FAILED"
//                 ? "Payment failed"
//                 : "Payment not completed yet"
//             }
//           >
//             {paymentStatus === "FAILED"
//               ? "The payment for this order did not go through. Please try again or contact our support team."
//               : "This order is not marked as paid yet. Check the payment details below for the latest status."}
//           </Notice>
//         )}

//         {/* Progress */}
//         {!isStopped && (
//           <section className={CARD}>
//             <h2 className="text-sm font-bold text-slate-900">
//               Delivery progress
//             </h2>

//             <div className="relative mt-6">
//               <div
//                 aria-hidden="true"
//                 className="absolute left-[12.5%] right-[12.5%] top-[15px] h-0.5 overflow-hidden rounded-full bg-slate-200"
//               >
//                 <div
//                   className="h-full rounded-full bg-emerald-500 transition-all duration-500"
//                   style={{ width: `${progressPercent}%` }}
//                 />
//               </div>

//               <ol className="relative grid grid-cols-4">
//                 {PROGRESS_STEPS.map((step, index) => {
//                   const done = index <= progressStage;
//                   const current = index === progressStage;
//                   const StepIcon = done ? CheckCircle2 : step.icon;

//                   return (
//                     <li
//                       key={step.label}
//                       aria-current={current ? "step" : undefined}
//                       className="flex flex-col items-center text-center"
//                     >
//                       <div
//                         className={`flex h-8 w-8 items-center justify-center rounded-full ring-4 ${
//                           done
//                             ? "bg-emerald-500 text-white ring-emerald-500/15"
//                             : "border-2 border-slate-200 bg-white text-slate-400 ring-transparent"
//                         }`}
//                       >
//                         <StepIcon className="h-4 w-4" aria-hidden="true" />
//                       </div>

//                       <p
//                         className={`mt-3 text-xs font-semibold sm:text-sm ${
//                           done ? "text-slate-900" : "text-slate-400"
//                         }`}
//                       >
//                         {step.label}
//                       </p>
//                       <p className="mt-0.5 hidden text-[11px] text-slate-400 sm:block">
//                         {step.hint}
//                       </p>
//                     </li>
//                   );
//                 })}
//               </ol>
//             </div>
//           </section>
//         )}

//         <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
//           {/* Main column */}
//           <div className="min-w-0 space-y-6">
//             {/* Items */}
//             <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//               <div className="border-b border-slate-200 p-5 sm:p-6">
//                 <SectionHeader
//                   icon={Package}
//                   title="Items"
//                   description={`${itemCount} ${
//                     itemCount === 1 ? "product" : "products"
//                   } in this order`}
//                 />
//               </div>

//               <ul className="divide-y divide-slate-100">
//                 {order.items.map((item) => (
//                   <li
//                     key={item.id}
//                     className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
//                   >
//                     <div className="flex min-w-0 items-center gap-4">
//                       {item.productImage ? (
//                         <img
//                           src={item.productImage}
//                           alt={item.productName}
//                           className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover"
//                         />
//                       ) : (
//                         <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
//                           <Package
//                             className="h-6 w-6 text-slate-400"
//                             aria-hidden="true"
//                           />
//                         </div>
//                       )}

//                       <div className="min-w-0">
//                         <p className="truncate font-semibold text-slate-900">
//                           {item.productName}
//                         </p>
//                         {item.productSku && (
//                           <p className="mt-0.5 text-xs text-slate-400">
//                             SKU: {item.productSku}
//                           </p>
//                         )}
//                         <p className="mt-1 text-sm text-slate-500">
//                           {item.quantity} ×{" "}
//                           {money(item.unitPrice, order.currency)}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-end justify-between gap-6 sm:block sm:text-right">
//                       <div className="space-y-0.5 text-xs text-slate-500">
//                         {Number(item.discountAmount) > 0 && (
//                           <p>
//                             Discount: -
//                             {money(item.discountAmount, order.currency)}
//                           </p>
//                         )}
//                         {Number(item.taxAmount) > 0 && (
//                           <p>Tax: {money(item.taxAmount, order.currency)}</p>
//                         )}
//                       </div>

//                       <p className="mt-1 text-base font-bold tabular-nums text-slate-900">
//                         {money(item.totalAmount, order.currency)}
//                       </p>
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             </section>

//             {/* Payments */}
//             <section className={CARD}>
//               <SectionHeader
//                 icon={CreditCard}
//                 title="Payments"
//                 description="Payment records linked to this order"
//               />

//               {order.payments.length === 0 ? (
//                 <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
//                   No payment records are linked to this order.
//                 </p>
//               ) : (
//                 <div className="mt-5 space-y-4">
//                   {order.payments.map((payment) => (
//                     <div
//                       key={payment.id}
//                       className="rounded-xl border border-slate-200 p-4"
//                     >
//                       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//                         <div>
//                           <p className="font-semibold text-slate-900">
//                             {payment.gateway
//                               ? formatStatus(payment.gateway)
//                               : "Payment"}
//                           </p>
//                           <p className="mt-1 text-xs text-slate-400">
//                             Created {formatDate(payment.createdAt)}
//                           </p>
//                         </div>

//                         <div className="flex items-center gap-3">
//                           <StatusPill status={payment.status} />
//                           <span className="font-bold tabular-nums text-slate-900">
//                             {money(payment.amount, payment.currency)}
//                           </span>
//                         </div>
//                       </div>

//                       <dl className="mt-5 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
//                         <InfoItem
//                           label="Payment method"
//                           value={
//                             payment.method ? formatStatus(payment.method) : null
//                           }
//                         />
//                         <InfoItem label="Purpose" value={payment.purpose} />
//                         <InfoItem
//                           label="Transaction ID"
//                           value={payment.transactionId}
//                         />
//                         <InfoItem
//                           label="Gateway order ID"
//                           value={payment.gatewayOrderId}
//                         />
//                         <InfoItem
//                           label="Paid on"
//                           value={formatDate(payment.paidAt)}
//                         />
//                       </dl>
//                     </div>
//                   ))}
//                 </div>
//               )}

//               <dl className="mt-5 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
//                 <InfoItem
//                   label="Order payment method"
//                   value={
//                     order.paymentMethod
//                       ? formatStatus(order.paymentMethod)
//                       : null
//                   }
//                 />
//                 <InfoItem
//                   label="Payment reference"
//                   value={order.paymentReference}
//                 />
//                 <InfoItem label="Paid at" value={formatDate(order.paidAt)} />
//               </dl>
//             </section>

//             {/* Status history */}
//             <section className={CARD}>
//               <SectionHeader
//                 icon={Clock3}
//                 title="Status history"
//                 description="Updates recorded for this order"
//               />

//               {order.statusHistory.length === 0 ? (
//                 <p className="mt-5 text-sm text-slate-500">
//                   No status updates yet.
//                 </p>
//               ) : (
//                 <ol className="mt-6">
//                   {order.statusHistory.map((entry, index) => {
//                     const isLatest = index === 0;
//                     const isLast = index === order.statusHistory.length - 1;

//                     return (
//                       <li
//                         key={entry.id}
//                         className="relative flex gap-4 pb-6 last:pb-0"
//                       >
//                         {!isLast && (
//                           <span
//                             aria-hidden="true"
//                             className="absolute bottom-0 left-[7px] top-5 w-0.5 bg-slate-200"
//                           />
//                         )}

//                         <span
//                           aria-hidden="true"
//                           className={`relative mt-1 h-4 w-4 shrink-0 rounded-full ring-4 ${
//                             isLatest
//                               ? "bg-emerald-500 ring-emerald-100"
//                               : "bg-slate-300 ring-slate-100"
//                           }`}
//                         />

//                         <div className="min-w-0">
//                           <p
//                             className={`font-semibold ${
//                               isLatest ? "text-slate-900" : "text-slate-700"
//                             }`}
//                           >
//                             {formatStatus(entry.status)}
//                           </p>
//                           {entry.note && (
//                             <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-600">
//                               {entry.note}
//                             </p>
//                           )}
//                           <p className="mt-1 text-xs text-slate-400">
//                             {formatDate(entry.createdAt)}
//                           </p>
//                         </div>
//                       </li>
//                     );
//                   })}
//                 </ol>
//               )}
//             </section>

//             {/* Notes */}
//             {order.notes && (
//               <section className={CARD}>
//                 <SectionHeader icon={FileText} title="Order notes" />
//                 <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">
//                   {order.notes}
//                 </p>
//               </section>
//             )}
//           </div>

//           {/* Sidebar */}
//           <aside className="space-y-6 lg:sticky lg:top-6">
//             {/* Totals */}
//             <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//               <div className="border-b border-slate-200 p-5">
//                 <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
//                   Summary
//                 </p>
//                 <h2 className="mt-1 text-lg font-bold text-slate-900">
//                   Order total
//                 </h2>
//               </div>

//               <div className="space-y-5 p-5">
//                 <dl className="space-y-3 text-sm">
//                   <SummaryRow
//                     label="Subtotal"
//                     value={money(order.subtotal, order.currency)}
//                   />
//                   <SummaryRow
//                     label="Discount"
//                     value={
//                       discount > 0
//                         ? `-${money(discount, order.currency)}`
//                         : money(0, order.currency)
//                     }
//                   />
//                   {order.couponCode && (
//                     <SummaryRow label="Coupon" value={order.couponCode} />
//                   )}
//                   <SummaryRow
//                     label="Shipping"
//                     value={
//                       shipping > 0 ? money(shipping, order.currency) : "Free"
//                     }
//                   />
//                   <SummaryRow
//                     label="Tax"
//                     value={money(order.taxAmount, order.currency)}
//                   />
//                 </dl>

//                 <div className="rounded-2xl bg-slate-900 p-5 text-white">
//                   <p className="text-sm text-slate-300">Grand total</p>
//                   <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
//                     {money(order.totalAmount, order.currency)}
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
//                   <ShieldCheck
//                     className="h-5 w-5 shrink-0 text-emerald-600"
//                     aria-hidden="true"
//                   />
//                   <p className="text-xs font-medium text-slate-600">
//                     Secure order and payment records
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* Customer */}
//             <section className={CARD}>
//               <SectionHeader icon={UserRound} title="Customer" />
//               <dl className="mt-5 space-y-4">
//                 <InfoItem label="Name" value={order.customerName} />
//                 <InfoItem label="Email" value={order.customerEmail} />
//                 <InfoItem label="Phone" value={order.customerPhone} />
//               </dl>
//             </section>

//             <AddressCard title="Shipping address" address={shippingAddress} />
//             <AddressCard title="Billing address" address={billingAddress} />

//             <p className="px-1 text-xs leading-5 text-slate-400">
//               Questions about this order? Contact our support team and quote{" "}
//               {order.orderNumber}.
//             </p>
//           </aside>
//         </div>

//         <div className="flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-400">
//           <span>Order ID: {order.id}</span>
//           <span>Last updated: {formatDate(order.updatedAt)}</span>
//         </div>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  MapPin,
  Package,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
  Truck,
  UserRound,
  XCircle,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

/* -------------------------------------------------------------------------- */
/* Configuration                                                              */
/* -------------------------------------------------------------------------- */

const ORDERS_PATH = "/orders";
const TIME_ZONE = "Asia/Kolkata";

const CARD =
  "rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-[0_4px_20px_rgba(37,43,56,0.035)] sm:p-6";

const PAID_STATUSES = ["PAID", "COMPLETED", "SUCCESS", "SUCCESSFUL"];
const STOPPED_STATUSES = ["CANCELLED", "REFUNDED", "REJECTED", "FAILED"];

const PROGRESS_STEPS = [
  { label: "Order placed", hint: "Received", icon: ReceiptText },
  { label: "Processing", hint: "Being prepared", icon: Package },
  { label: "Shipped", hint: "On the way", icon: Truck },
  { label: "Delivered", hint: "Completed", icon: PackageCheck },
];

type Tone = "success" | "info" | "warning" | "danger" | "neutral";

const TONE_CLASSES: Record<Tone, string> = {
  success: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  info: "bg-blue-50 text-blue-700 ring-blue-600/20",
  warning: "bg-amber-50 text-amber-700 ring-amber-600/20",
  danger: "bg-red-50 text-red-700 ring-red-600/20",
  neutral: "bg-[#f1f0ec] text-[#555b66] ring-[#555b66]/15",
};

const STATUS_TONES: Record<string, Tone> = {
  PAID: "success",
  COMPLETED: "success",
  DELIVERED: "success",
  CONFIRMED: "success",
  SUCCESS: "success",
  SUCCESSFUL: "success",
  PROCESSING: "info",
  SHIPPED: "info",
  IN_PROGRESS: "info",
  PENDING: "warning",
  CANCELLED: "danger",
  REFUNDED: "danger",
  REJECTED: "danger",
  FAILED: "danger",
};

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
    month: "long",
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

const toneFor = (status: string): Tone =>
  STATUS_TONES[status.toUpperCase()] ?? "neutral";

function getProgressStage(status: string): number {
  if (status === "DELIVERED" || status === "COMPLETED") return 3;
  if (status === "SHIPPED") return 2;
  if (status === "PROCESSING" || status === "CONFIRMED") return 1;
  return 0;
}

const ADDRESS_KEYS = [
  "fullName",
  "phone",
  "email",
  "address",
  "landmark",
  "city",
  "state",
  "postalCode",
  "country",
] as const;

type AddressKey = (typeof ADDRESS_KEYS)[number];
type ParsedAddress = Partial<Record<AddressKey, string>>;

function parseAddress(value: unknown): ParsedAddress | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const record = value as Record<string, unknown>;
  const parsed: ParsedAddress = {};

  for (const key of ADDRESS_KEYS) {
    const raw = record[key];

    if (typeof raw === "string" && raw.trim()) {
      parsed[key] = raw.trim();
    }
  }

  return Object.keys(parsed).length > 0 ? parsed : null;
}

/* -------------------------------------------------------------------------- */
/* Components                                                                 */
/* -------------------------------------------------------------------------- */

function StatusPill({ status, prefix }: { status: string; prefix?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${TONE_CLASSES[toneFor(status)]}`}
    >
      {prefix ? `${prefix}: ` : null}
      {formatStatus(status)}
    </span>
  );
}

function SectionHeader({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f2eb] text-[#927746]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <h2 className="font-bold text-[#252b38]">{title}</h2>
        {description && (
          <p className="mt-0.5 text-sm text-[#92949a]">{description}</p>
        )}
      </div>
    </div>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium uppercase tracking-wide text-[#a1a1a1]">
        {label}
      </dt>
      <dd className="mt-1 break-words text-sm font-medium text-[#343a46]">
        {value || "Not available"}
      </dd>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <dt className="text-[#858994]">{label}</dt>
      <dd className="text-right font-semibold tabular-nums text-[#343a46]">
        {value}
      </dd>
    </div>
  );
}

function Notice({
  tone,
  title,
  children,
}: {
  tone: "danger" | "warning";
  title: string;
  children: ReactNode;
}) {
  const isDanger = tone === "danger";
  const Icon = isDanger ? XCircle : Clock3;

  return (
    <div
      role={isDanger ? "alert" : "status"}
      className={`flex gap-3 rounded-2xl border p-4 text-sm ${
        isDanger
          ? "border-red-200 bg-red-50 text-red-800"
          : "border-amber-200 bg-amber-50 text-amber-800"
      }`}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />

      <div>
        <p className="font-bold">{title}</p>
        <div className="mt-1 leading-6">{children}</div>
      </div>
    </div>
  );
}

function AddressCard({
  title,
  address,
}: {
  title: string;
  address: ParsedAddress | null;
}) {
  const cityLine = [address?.city, address?.state, address?.postalCode]
    .filter(Boolean)
    .join(", ");

  return (
    <section className={CARD}>
      <SectionHeader icon={MapPin} title={title} />

      {address ? (
        <div className="mt-5 space-y-1.5 text-sm text-[#555b66]">
          {address.fullName && (
            <p className="font-bold text-[#252b38]">{address.fullName}</p>
          )}

          {address.address && <p className="leading-6">{address.address}</p>}

          {address.landmark && (
            <p className="text-[#92949a]">Near {address.landmark}</p>
          )}

          {cityLine && <p>{cityLine}</p>}
          {address.country && <p>{address.country}</p>}

          {address.phone && (
            <p className="border-t border-[#f0eee9] pt-3 text-xs text-[#92949a]">
              Phone: {address.phone}
            </p>
          )}
        </div>
      ) : (
        <p className="mt-5 text-sm text-[#a1a1a1]">Address not available.</p>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: PageProps) {
  const { id } = await params;

  const user = await getCurrentUser();

  if (!user) redirect("/login");

  const order = await prisma.order.findFirst({
    where: {
      userId: user.id,
      OR: [{ id }, { orderNumber: id }],
    },
    include: {
      items: { orderBy: { createdAt: "asc" } },
      payments: { orderBy: { createdAt: "desc" } },
      statusHistory: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!order) notFound();

  const orderStatus = String(order.status).toUpperCase();
  const paymentStatus = String(order.paymentStatus).toUpperCase();
  const isCOD = order.paymentMethod === "CASH_ON_DELIVERY";
  const isStopped = STOPPED_STATUSES.includes(orderStatus);
  const isPaid = PAID_STATUSES.includes(paymentStatus);
  const progressStage = getProgressStage(orderStatus);
  const progressPercent = (progressStage / (PROGRESS_STEPS.length - 1)) * 100;

  const itemCount = order.items.length;
  const discount = Number(order.discountAmount);
  const shipping = Number(order.shippingAmount);
  const shippingAddress = parseAddress(order.shippingAddress);
  const billingAddress = parseAddress(order.billingAddress);

  return (
    <main className="min-h-screen bg-[#f7f6f2]">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 lg:px-8 lg:py-10">
        {/* Navigation */}
        <Link
          href={ORDERS_PATH}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#777b83] transition hover:text-[#252b38]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to my orders
        </Link>

        {/* Order header */}
        <header className="relative overflow-hidden rounded-3xl bg-[#252b38] p-6 text-white shadow-[0_12px_35px_rgba(37,43,56,0.12)] sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full border border-white/10"
          />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#c7ad79]">
                <ReceiptText className="h-4 w-4" />
                Order details
              </div>

              <h1 className="mt-3 break-all text-2xl font-bold tracking-tight sm:text-3xl">
                {order.orderNumber}
              </h1>

              <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Placed on {formatDate(order.createdAt)}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <StatusPill status={orderStatus} />
              <StatusPill status={paymentStatus} prefix="Payment" />
            </div>
          </div>
        </header>

        {/* Notices */}
        {isStopped && (
          <Notice
            tone="danger"
            title={`Order ${formatStatus(orderStatus).toLowerCase()}`}
          >
            {order.cancelledAt && (
              <>Cancelled on {formatDate(order.cancelledAt)}. </>
            )}
            If you have questions about this order, please contact our support
            team.
          </Notice>
        )}

        {!isCOD && !isPaid && !isStopped && (
          <Notice
            tone={paymentStatus === "FAILED" ? "danger" : "warning"}
            title={
              paymentStatus === "FAILED"
                ? "Payment failed"
                : "Payment not completed yet"
            }
          >
            {paymentStatus === "FAILED"
              ? "The payment for this order did not go through. Please try again or contact our support team."
              : "This order is not marked as paid yet. Check the payment details below for the latest status."}
          </Notice>
        )}

        {/* Delivery progress */}
        {!isStopped && (
          <section className={CARD}>
            <div className="flex flex-col gap-1">
              <h2 className="font-bold text-[#252b38]">Delivery progress</h2>
              <p className="text-sm text-[#92949a]">
                Track the current stage of your order
              </p>
            </div>

            <div className="relative mt-8">
              <div
                aria-hidden="true"
                className="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 overflow-hidden rounded-full bg-[#e9e7e1]"
              >
                <div
                  className="h-full rounded-full bg-[#9b865c] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <ol className="relative grid grid-cols-4">
                {PROGRESS_STEPS.map((step, index) => {
                  const done = index <= progressStage;
                  const current = index === progressStage;
                  const StepIcon = done ? CheckCircle2 : step.icon;

                  return (
                    <li
                      key={step.label}
                      aria-current={current ? "step" : undefined}
                      className="flex flex-col items-center text-center"
                    >
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ring-4 ${
                          done
                            ? "bg-[#9b865c] text-white ring-[#9b865c]/15"
                            : "border-2 border-[#e5e2da] bg-white text-[#b0b0b0] ring-transparent"
                        }`}
                      >
                        <StepIcon className="h-4 w-4" aria-hidden="true" />
                      </div>

                      <p
                        className={`mt-3 text-[11px] font-bold sm:text-sm ${
                          done ? "text-[#343a46]" : "text-[#a1a1a1]"
                        }`}
                      >
                        {step.label}
                      </p>

                      <p className="mt-0.5 hidden text-[11px] text-[#a1a1a1] sm:block">
                        {step.hint}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Main column */}
          <div className="min-w-0 space-y-6">
            {/* Items */}
            <section className="overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-[0_4px_20px_rgba(37,43,56,0.035)]">
              <div className="border-b border-[#eeece6] p-5 sm:p-6">
                <SectionHeader
                  icon={Package}
                  title="Order items"
                  description={`${itemCount} ${
                    itemCount === 1 ? "product" : "products"
                  } in this order`}
                />
              </div>

              <ul className="divide-y divide-[#f0eee9]">
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {item.productImage ? (
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="h-20 w-20 shrink-0 rounded-2xl border border-[#eeece6] bg-[#f7f6f2] object-cover"
                        />
                      ) : (
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#eeece6] bg-[#f7f6f2]">
                          <Package
                            className="h-7 w-7 text-[#a1a1a1]"
                            aria-hidden="true"
                          />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="font-bold text-[#252b38]">
                          {item.productName}
                        </p>

                        {item.productSku && (
                          <p className="mt-1 text-xs text-[#a1a1a1]">
                            SKU: {item.productSku}
                          </p>
                        )}

                        <p className="mt-2 text-sm text-[#858994]">
                          {item.quantity} ×{" "}
                          {money(item.unitPrice, order.currency)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-6 sm:block sm:text-right">
                      <div className="space-y-1 text-xs text-[#92949a]">
                        {Number(item.discountAmount) > 0 && (
                          <p>
                            Discount: -
                            {money(item.discountAmount, order.currency)}
                          </p>
                        )}

                        {Number(item.taxAmount) > 0 && (
                          <p>Tax: {money(item.taxAmount, order.currency)}</p>
                        )}
                      </div>

                      <p className="mt-1 text-lg font-bold tabular-nums text-[#252b38]">
                        {money(item.totalAmount, order.currency)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Payments */}
            <section className={CARD}>
              <SectionHeader
                icon={CreditCard}
                title="Payments"
                description="Payment records linked to this order"
              />

              {order.payments.length === 0 ? (
                <p className="mt-5 rounded-xl bg-[#f7f6f2] p-4 text-sm text-[#858994]">
                  No payment records are linked to this order.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {order.payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="rounded-xl border border-[#eeece6] p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-bold text-[#252b38]">
                            {payment.gateway
                              ? formatStatus(payment.gateway)
                              : "Payment"}
                          </p>

                          <p className="mt-1 text-xs text-[#a1a1a1]">
                            Created {formatDate(payment.createdAt)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <StatusPill status={payment.status} />

                          <span className="font-bold tabular-nums text-[#252b38]">
                            {money(payment.amount, payment.currency)}
                          </span>
                        </div>
                      </div>

                      <dl className="mt-5 grid gap-4 border-t border-[#f0eee9] pt-4 sm:grid-cols-2">
                        <InfoItem
                          label="Payment method"
                          value={
                            payment.method ? formatStatus(payment.method) : null
                          }
                        />

                        <InfoItem label="Purpose" value={payment.purpose} />

                        <InfoItem
                          label="Transaction ID"
                          value={payment.transactionId}
                        />

                        <InfoItem
                          label="Gateway order ID"
                          value={payment.gatewayOrderId}
                        />

                        <InfoItem
                          label="Paid on"
                          value={formatDate(payment.paidAt)}
                        />
                      </dl>
                    </div>
                  ))}
                </div>
              )}

              <dl className="mt-5 grid gap-4 rounded-xl bg-[#f7f6f2] p-4 sm:grid-cols-3">
                <InfoItem
                  label="Order payment method"
                  value={
                    order.paymentMethod
                      ? formatStatus(order.paymentMethod)
                      : null
                  }
                />

                <InfoItem
                  label="Payment reference"
                  value={order.paymentReference}
                />

                <InfoItem label="Paid at" value={formatDate(order.paidAt)} />
              </dl>
            </section>

            {/* Status history */}
            <section className={CARD}>
              <SectionHeader
                icon={Clock3}
                title="Status history"
                description="Updates recorded for this order"
              />

              {order.statusHistory.length === 0 ? (
                <p className="mt-5 text-sm text-[#858994]">
                  No status updates yet.
                </p>
              ) : (
                <ol className="mt-6">
                  {order.statusHistory.map((entry, index) => {
                    const isLatest = index === 0;
                    const isLast = index === order.statusHistory.length - 1;

                    return (
                      <li
                        key={entry.id}
                        className="relative flex gap-4 pb-6 last:pb-0"
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-[7px] top-5 w-0.5 bg-[#e9e5dc]"
                          />
                        )}

                        <span
                          aria-hidden="true"
                          className={`relative mt-1 h-4 w-4 shrink-0 rounded-full ring-4 ${
                            isLatest
                              ? "bg-[#9b865c] ring-[#9b865c]/15"
                              : "bg-[#d7d4cc] ring-[#f1f0ec]"
                          }`}
                        />

                        <div className="min-w-0">
                          <p
                            className={`font-bold ${
                              isLatest ? "text-[#252b38]" : "text-[#656a74]"
                            }`}
                          >
                            {formatStatus(entry.status)}
                          </p>

                          {entry.note && (
                            <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#656a74]">
                              {entry.note}
                            </p>
                          )}

                          <p className="mt-1 text-xs text-[#a1a1a1]">
                            {formatDate(entry.createdAt)}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>

            {/* Notes */}
            {order.notes && (
              <section className={CARD}>
                <SectionHeader icon={FileText} title="Order notes" />

                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#555b66]">
                  {order.notes}
                </p>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-6">
            {/* Order summary */}
            <section className="overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-[0_4px_20px_rgba(37,43,56,0.035)]">
              <div className="border-b border-[#eeece6] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b865c]">
                  Order summary
                </p>

                <h2 className="mt-1 text-xl font-bold text-[#252b38]">
                  Total breakdown
                </h2>
              </div>

              <div className="space-y-5 p-5">
                <dl className="space-y-4">
                  <SummaryRow
                    label="Subtotal"
                    value={money(order.subtotal, order.currency)}
                  />

                  <SummaryRow
                    label="Discount"
                    value={
                      discount > 0
                        ? `-${money(discount, order.currency)}`
                        : money(0, order.currency)
                    }
                  />

                  {order.couponCode && (
                    <SummaryRow label="Coupon" value={order.couponCode} />
                  )}

                  <SummaryRow
                    label="Shipping"
                    value={
                      shipping > 0 ? money(shipping, order.currency) : "Free"
                    }
                  />

                  <SummaryRow
                    label="Tax"
                    value={money(order.taxAmount, order.currency)}
                  />
                </dl>

                <div className="rounded-2xl bg-[#252b38] p-5 text-white">
                  <p className="text-sm font-medium text-white/60">
                    Grand total
                  </p>

                  <p className="mt-2 break-words text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
                    {money(order.totalAmount, order.currency)}
                  </p>

                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/60">
                    <ShieldCheck className="h-4 w-4 text-[#c7ad79]" />
                    Secure order and payment records
                  </div>
                </div>
              </div>
            </section>

            {/* Customer */}
            <section className={CARD}>
              <SectionHeader icon={UserRound} title="Customer" />

              <dl className="mt-5 space-y-4">
                <InfoItem label="Name" value={order.customerName} />
                <InfoItem label="Email" value={order.customerEmail} />
                <InfoItem label="Phone" value={order.customerPhone} />
              </dl>
            </section>

            <AddressCard title="Shipping address" address={shippingAddress} />

            <AddressCard title="Billing address" address={billingAddress} />

            <div className="rounded-2xl border border-[#e9e5dc] bg-[#f1eee6] p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#927746]" />

                <p className="text-xs leading-6 text-[#77736a]">
                  Questions about this order? Contact our support team and quote{" "}
                  <span className="font-bold text-[#343a46]">
                    {order.orderNumber}
                  </span>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap justify-between gap-2 border-t border-[#e9e5dc] pt-4 text-xs text-[#a1a1a1]">
          <span>Order ID: {order.id}</span>
          <span>Last updated: {formatDate(order.updatedAt)}</span>
        </div>
      </div>
    </main>
  );
}
