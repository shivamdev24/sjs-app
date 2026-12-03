// import Link from "next/link";
// import { notFound } from "next/navigation";
// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";
// import type { ReactNode } from "react";
// import OrderStatusForm from "../order-status-form";

// type AddressData = {
//   fullName?: string;
//   phone?: string;
//   email?: string;
//   address?: string;
//   landmark?: string;
//   city?: string;
//   state?: string;
//   postalCode?: string;
//   country?: string;
// };

// function asAddress(value: unknown): AddressData | null {
//   if (!value || typeof value !== "object" || Array.isArray(value)) {
//     return null;
//   }

//   return value as AddressData;
// }

// function formatMoney(
//   amount: number | { toString(): string },
//   currency = "INR",
// ) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency,
//   }).format(Number(amount));
// }

// function formatDate(date: Date | null | undefined) {
//   if (!date) return "—";

//   return new Intl.DateTimeFormat("en-IN", {
//     dateStyle: "medium",
//     timeStyle: "short",
//   }).format(date);
// }

// function StatusBadge({ status }: { status: string }) {
//   const colors: Record<string, string> = {
//     PAID: "bg-green-100 text-green-700",
//     CONFIRMED: "bg-green-100 text-green-700",
//     PROCESSING: "bg-blue-100 text-blue-700",
//     PENDING: "bg-yellow-100 text-yellow-700",
//     FAILED: "bg-red-100 text-red-700",
//     CANCELLED: "bg-gray-100 text-gray-700",
//     REFUNDED: "bg-purple-100 text-purple-700",
//     PARTIALLY_REFUNDED: "bg-purple-100 text-purple-700",
//     SHIPPED: "bg-indigo-100 text-indigo-700",
//     DELIVERED: "bg-green-100 text-green-700",
//   };

//   return (
//     <span
//       className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
//         colors[status] ?? "bg-gray-100 text-gray-700"
//       }`}
//     >
//       {status.replaceAll("_", " ")}
//     </span>
//   );
// }

// function Section({
//   title,
//   description,
//   children,
// }: {
//   title: string;
//   description?: string;
//   children: ReactNode;
// }) {
//   return (
//     <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
//       <div className="border-b border-gray-100 px-5 py-4">
//         <h3 className="font-semibold text-gray-900">{title}</h3>
//         {description && (
//           <p className="mt-1 text-xs text-gray-500">{description}</p>
//         )}
//       </div>
//       <div className="p-5">{children}</div>
//     </section>
//   );
// }

// function Detail({ label, value }: { label: string; value: ReactNode }) {
//   return (
//     <div className="min-w-0">
//       <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
//         {label}
//       </p>
//       <div className="mt-1 break-words text-sm font-medium text-gray-800">
//         {value || "—"}
//       </div>
//     </div>
//   );
// }

// function AddressCard({
//   title,
//   address,
// }: {
//   title: string;
//   address: AddressData | null;
// }) {
//   return (
//     <div className="rounded-lg border border-gray-200 p-4">
//       <h4 className="mb-4 font-semibold text-gray-900">{title}</h4>

//       {!address ? (
//         <p className="text-sm text-gray-400">Address not available.</p>
//       ) : (
//         <div className="space-y-2 text-sm text-gray-600">
//           <p className="font-semibold text-gray-900">
//             {address.fullName || "—"}
//           </p>

//           {address.phone && <p>{address.phone}</p>}
//           {address.email && <p>{address.email}</p>}

//           <p className="leading-6">
//             {address.address || ""}
//             {address.landmark && (
//               <>
//                 <br />
//                 {address.landmark}
//               </>
//             )}
//             <br />
//             {[address.city, address.state, address.postalCode]
//               .filter(Boolean)
//               .join(", ")}
//             {address.country && (
//               <>
//                 <br />
//                 {address.country}
//               </>
//             )}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// type PageProps = {
//   params: Promise<{
//     orderNumber: string;
//   }>;
// };

// export default async function AdminOrderDetailPage({ params }: PageProps) {
//   await getCurrentUser();

//   const { orderNumber } = await params;

//   const order = await prisma.order.findUnique({
//     where: {
//       orderNumber,
//     },
//     include: {
//       user: {
//         select: {
//           id: true,
//           email: true,
//           profile: {
//             select: {
//               name: true,
//             },
//           },
//         },
//       },
//       items: {
//         orderBy: {
//           createdAt: "asc",
//         },
//         include: {
//           discounts: true,
//         },
//       },
//       payments: {
//         orderBy: {
//           createdAt: "desc",
//         },
//       },
//       statusHistory: {
//         orderBy: {
//           createdAt: "desc",
//         },
//         include: {
//           updatedBy: {
//             select: {
//               id: true,
//               email: true,
//               username: true,
//               profile: {
//                 select: {
//                   name: true,
//                 },
//               },
//             },
//           },
//         },
//       },
//       discountUsages: {
//         include: {
//           discount: {
//             select: {
//               name: true,
//               code: true,
//             },
//           },
//         },
//       },
//     },
//   });

//   if (!order) {
//     console.error("ORDER NOT FOUND:", {
//       requestedOrderNumber: orderNumber,
//     });

//     notFound();
//   }

//   console.log("ORDER FOUND:", order);
//   const updatedByUser = await prisma.user.findUnique({
//     where: {
//       id: "cmwkl1h260006ucux1h9c490e",
//     },
//     include: {
//       profile: true,
//     },
//   });

//   console.log("STATUS UPDATED BY USER:", updatedByUser);

//   const shippingAddress = asAddress(order.shippingAddress);
//   const billingAddress = asAddress(order.billingAddress);

//   const totalQuantity = order.items.reduce(
//     (total, item) => total + item.quantity,
//     0,
//   );

//   return (
//     <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <Link
//             href="/admin/order"
//             className="text-sm font-medium text-gray-500 hover:text-gray-900"
//           >
//             ← Back to Orders
//           </Link>

//           <h1 className="mt-3 text-2xl font-bold text-gray-900">
//             Order Details
//           </h1>

//           <p className="mt-1 text-sm text-gray-500">
//             Order #{order.orderNumber}
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <StatusBadge status={order.status} />
//           <StatusBadge status={order.paymentStatus} />
//         </div>
//       </div>

//       {/* Overview */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <div className="rounded-xl border bg-white p-5">
//           <p className="text-sm text-gray-500">Order Total</p>
//           <p className="mt-2 text-2xl font-bold text-gray-900">
//             {formatMoney(order.totalAmount, order.currency)}
//           </p>
//         </div>

//         <div className="rounded-xl border bg-white p-5">
//           <p className="text-sm text-gray-500">Products</p>
//           <p className="mt-2 text-2xl font-bold text-gray-900">
//             {order.items.length}
//           </p>
//           <p className="mt-1 text-xs text-gray-400">
//             {totalQuantity} total units
//           </p>
//         </div>

//         <div className="rounded-xl border bg-white p-5">
//           <p className="text-sm text-gray-500">Payment Method</p>
//           <p className="mt-2 text-lg font-bold text-gray-900">
//             {order.paymentMethod?.replaceAll("_", " ") ?? "—"}
//           </p>
//         </div>

//         <div className="rounded-xl border bg-white p-5">
//           <p className="text-sm text-gray-500">Order Date</p>
//           <p className="mt-2 text-lg font-bold text-gray-900">
//             {formatDate(order.createdAt)}
//           </p>
//         </div>
//       </div>

//       {/* Order information */}
//       <Section
//         title="Order Information"
//         description="Order identification and timestamps"
//       >
//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           <Detail label="Order Number" value={order.orderNumber} />
//           <Detail label="Order ID" value={order.id} />
//           <Detail label="Currency" value={order.currency} />
//           <Detail
//             label="Payment Method"
//             value={order.paymentMethod?.replaceAll("_", " ")}
//           />
//           <Detail
//             label="Order Status"
//             value={<StatusBadge status={order.status} />}
//           />
//           <Detail
//             label="Payment Status"
//             value={<StatusBadge status={order.paymentStatus} />}
//           />
//           <Detail label="Created At" value={formatDate(order.createdAt)} />
//           <Detail label="Updated At" value={formatDate(order.updatedAt)} />
//           <Detail label="Paid At" value={formatDate(order.paidAt)} />
//           <Detail label="Cancelled At" value={formatDate(order.cancelledAt)} />
//           <Detail label="Coupon Code" value={order.couponCode || "—"} />
//           <Detail
//             label="Payment Reference"
//             value={order.paymentReference || "—"}
//           />
//         </div>

//         {order.notes && (
//           <div className="mt-5 rounded-lg bg-gray-50 p-4">
//             <p className="text-xs font-semibold uppercase text-gray-400">
//               Order Notes
//             </p>
//             <p className="mt-2 whitespace-pre-wrap text-sm text-gray-700">
//               {order.notes}
//             </p>
//           </div>
//         )}
//       </Section>

//       {/* Customer */}
//       <Section
//         title="Customer Information"
//         description="Customer details saved with this order"
//       >
//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           <Detail
//             label="Customer Name"
//             value={order.user?.profile?.name ?? "Guest Customer"}
//           />
//           <Detail
//             label="Email Address"
//             value={order.customerEmail || order.user?.email || "—"}
//           />
//           <Detail
//             label="Phone Number"
//             value={order.customerPhone || shippingAddress?.phone || "—"}
//           />
//           <Detail
//             label="Customer Type"
//             value={order.userId ? "Registered Customer" : "Guest Customer"}
//           />
//           <Detail label="Customer ID" value={order.user?.id || "—"} />
//           <Detail
//             label="Account Name"
//             value={order.user?.profile?.name ?? "—"}
//           />
//           <Detail label="Account Email" value={order.user?.email || "—"} />
//         </div>
//       </Section>

//       {/* Addresses */}
//       <Section
//         title="Delivery & Billing Addresses"
//         description="Address snapshots saved when the order was placed"
//       >
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//           <AddressCard title="Shipping Address" address={shippingAddress} />

//           <AddressCard
//             title="Billing Address"
//             address={billingAddress || shippingAddress}
//           />
//         </div>

//         {!billingAddress && (
//           <p className="mt-3 text-xs text-gray-400">
//             No separate billing address was saved. The shipping address is shown
//             as the billing address.
//           </p>
//         )}
//       </Section>

//       {/* Products */}
//       <Section
//         title="Ordered Products"
//         description={`${order.items.length} product line(s) in this order`}
//       >
//         {order.items.length === 0 ? (
//           <p className="text-sm text-gray-400">No products found.</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[750px] text-left text-sm">
//               <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
//                 <tr>
//                   <th className="px-4 py-3">Product</th>
//                   <th className="px-4 py-3">SKU</th>
//                   <th className="px-4 py-3">Quantity</th>
//                   <th className="px-4 py-3">Unit Price</th>
//                   <th className="px-4 py-3">Discount</th>
//                   <th className="px-4 py-3">Tax</th>
//                   <th className="px-4 py-3">Total</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y">
//                 {order.items.map((item) => (
//                   <tr key={item.id}>
//                     <td className="px-4 py-4">
//                       <div className="flex items-center gap-3">
//                         {item.productImage ? (
//                           // eslint-disable-next-line @next/next/no-img-element
//                           <img
//                             src={item.productImage}
//                             alt={item.productName}
//                             className="h-12 w-12 rounded-lg border object-cover"
//                           />
//                         ) : (
//                           <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
//                             N/A
//                           </div>
//                         )}

//                         <div>
//                           <p className="font-semibold text-gray-900">
//                             {item.productName}
//                           </p>
//                           <p className="mt-1 text-xs text-gray-400">
//                             Item ID: {item.id}
//                           </p>
//                         </div>
//                       </div>
//                     </td>

//                     <td className="px-4 py-4 text-gray-600">
//                       {item.productSku || "—"}
//                     </td>

//                     <td className="px-4 py-4">{item.quantity}</td>

//                     <td className="px-4 py-4">
//                       {formatMoney(item.unitPrice, order.currency)}
//                     </td>

//                     <td className="px-4 py-4">
//                       {formatMoney(item.discountAmount, order.currency)}
//                     </td>

//                     <td className="px-4 py-4">
//                       {formatMoney(item.taxAmount, order.currency)}
//                     </td>

//                     <td className="px-4 py-4 font-semibold">
//                       {formatMoney(item.totalAmount, order.currency)}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {order.items.some((item) => item.discounts.length > 0) && (
//           <div className="mt-5 space-y-3 border-t pt-5">
//             <h4 className="font-semibold text-gray-900">Product Discounts</h4>

//             {order.items.flatMap((item) =>
//               item.discounts.map((discount) => (
//                 <div
//                   key={discount.id}
//                   className="flex flex-wrap justify-between gap-2 text-sm"
//                 >
//                   <span className="text-gray-600">
//                     {item.productName}: {discount.name}
//                     {discount.code ? ` (${discount.code})` : ""}
//                   </span>
//                   <span className="font-medium">
//                     {formatMoney(discount.amount, order.currency)}
//                   </span>
//                 </div>
//               )),
//             )}
//           </div>
//         )}
//       </Section>

//       {/* Price breakdown */}
//       <Section
//         title="Order Amount Breakdown"
//         description="Complete calculation of the order total"
//       >
//         <div className="ml-auto max-w-md space-y-3">
//           <div className="flex justify-between gap-4 text-sm">
//             <span className="text-gray-500">Subtotal</span>
//             <span className="font-medium">
//               {formatMoney(order.subtotal, order.currency)}
//             </span>
//           </div>

//           <div className="flex justify-between gap-4 text-sm">
//             <span className="text-gray-500">Discount</span>
//             <span className="font-medium text-green-600">
//               -{formatMoney(order.discountAmount, order.currency)}
//             </span>
//           </div>

//           <div className="flex justify-between gap-4 text-sm">
//             <span className="text-gray-500">Shipping</span>
//             <span className="font-medium">
//               {formatMoney(order.shippingAmount, order.currency)}
//             </span>
//           </div>

//           <div className="flex justify-between gap-4 text-sm">
//             <span className="text-gray-500">Tax</span>
//             <span className="font-medium">
//               {formatMoney(order.taxAmount, order.currency)}
//             </span>
//           </div>

//           <div className="border-t pt-3">
//             <div className="flex justify-between gap-4">
//               <span className="font-bold text-gray-900">Grand Total</span>
//               <span className="text-xl font-bold text-gray-900">
//                 {formatMoney(order.totalAmount, order.currency)}
//               </span>
//             </div>
//           </div>
//         </div>
//       </Section>

//       {/* Coupon / discount usage */}
//       {order.discountUsages.length > 0 && (
//         <Section
//           title="Discount Usage"
//           description="Discount records associated with this order"
//         >
//           <div className="space-y-3">
//             {order.discountUsages.map((usage) => (
//               <div
//                 key={usage.id}
//                 className="flex flex-wrap justify-between gap-3 rounded-lg border p-4"
//               >
//                 <div>
//                   <p className="font-medium text-gray-900">
//                     {usage.discount.name}
//                   </p>
//                   <p className="mt-1 text-xs text-gray-500">
//                     Code: {usage.discount.code}
//                   </p>
//                   <p className="mt-1 text-xs text-gray-400">
//                     {formatDate(usage.createdAt)}
//                   </p>
//                 </div>

//                 <p className="font-semibold text-green-700">
//                   {formatMoney(usage.discountAmount, order.currency)}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </Section>
//       )}

//       {/* Payments */}
//       <Section
//         title="Payment Transactions"
//         description={`${order.payments.length} payment record(s) associated with this order`}
//       >
//         {order.payments.length === 0 ? (
//           <div className="rounded-lg bg-gray-50 p-5 text-center text-sm text-gray-400">
//             No payment transactions recorded.
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {order.payments.map((payment, index) => (
//               <div
//                 key={payment.id}
//                 className="rounded-lg border border-gray-200 p-4"
//               >
//                 <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//                   <div>
//                     <p className="font-semibold text-gray-900">
//                       Payment #{order.payments.length - index}
//                     </p>
//                     <p className="mt-1 text-xs text-gray-400">
//                       {payment.gateway || payment.method}
//                     </p>
//                   </div>

//                   <StatusBadge status={payment.status} />
//                 </div>

//                 <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//                   <Detail label="Payment ID" value={payment.id} />
//                   <Detail label="Gateway" value={payment.gateway || "—"} />
//                   <Detail
//                     label="Payment Method"
//                     value={payment.method.replaceAll("_", " ")}
//                   />
//                   <Detail
//                     label="Payment Amount"
//                     value={formatMoney(payment.amount, payment.currency)}
//                   />
//                   <Detail label="Currency" value={payment.currency} />
//                   <Detail
//                     label="Gateway Order ID"
//                     value={payment.gatewayOrderId || "—"}
//                   />
//                   <Detail
//                     label="Transaction ID"
//                     value={payment.transactionId || "—"}
//                   />
//                   <Detail
//                     label="Payment Created"
//                     value={formatDate(payment.createdAt)}
//                   />
//                   <Detail
//                     label="Payment Updated"
//                     value={formatDate(payment.updatedAt)}
//                   />
//                   <Detail label="Paid At" value={formatDate(payment.paidAt)} />
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </Section>

//       {/* Status history */}
//       <Section
//         title="Order Status History"
//         description="Recorded order status changes and notes"
//       >
//         {order.statusHistory.length === 0 ? (
//           <p className="text-sm text-gray-400">No status history recorded.</p>
//         ) : (
//           <div className="space-y-5">
//             {order.statusHistory.map((history) => (
//               <div
//                 key={history.id}
//                 className="flex gap-3 border-l-2 border-gray-200 pl-4"
//               >
//                 <div className="min-w-0 flex-1">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <StatusBadge status={history.status} />

//                       <span className="text-xs text-gray-400">
//                         {formatDate(history.createdAt)}
//                       </span>

//                       <span className="text-xs text-gray-500">
//                         Updated by:{" "}
//                         {history.updatedBy?.profile?.name ||
//                           history.updatedBy?.username ||
//                           "System"}
//                       </span>
//                     </div>
//                   </div>

//                   {history.note && (
//                     <p className="mt-2 whitespace-pre-wrap text-sm text-gray-600">
//                       {history.note}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </Section>

//       <OrderStatusForm
//         orderId={order.id}
//         orderNumber={order.orderNumber}
//         currentStatus={order.status}
//       />
//     </div>
//   );
// }

import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  MapPin,
  Package,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
  Wallet,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import OrderStatusForm from "../order-status-form";

type AddressData = {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  landmark?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
};

function asAddress(value: unknown): AddressData | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  return value as AddressData;
}

function formatMoney(
  amount: number | { toString(): string },
  currency = "INR",
) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount));
}

function formatDate(date: Date | null | undefined) {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

const statusStyles: Record<string, string> = {
  PAID: "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400",
  CONFIRMED:
    "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400",
  PROCESSING:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-400",
  PENDING:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-400",
  FAILED:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400",
  CANCELLED:
    "border-gray-200 bg-gray-100 text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300",
  REFUNDED:
    "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-400",
  PARTIALLY_REFUNDED:
    "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-400",
  SHIPPED:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-400",
  DELIVERED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-400",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
        statusStyles[status] ??
        "border-gray-200 bg-gray-100 text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status.replaceAll("_", " ")}
    </span>
  );
}

function Section({
  title,
  description,
  icon: Icon,
  children,
  accent = "maroon",
}: {
  title: string;
  description?: string;
  icon: typeof Package;
  children: ReactNode;
  accent?: "maroon" | "gold" | "orange" | "blue" | "green" | "purple";
}) {
  const accents = {
    maroon:
      "bg-[#a80707]/10 text-[#a80707] dark:bg-red-950/50 dark:text-red-400",
    gold: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
    orange:
      "bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
    green:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
    purple:
      "bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-400",
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#eadfd2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="flex items-center gap-3 border-b border-[#f0e7dd] px-5 py-4 dark:border-[#57302b] sm:px-6">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accents[accent]}`}
        >
          <Icon size={19} />
        </div>
        <div className="min-w-0">
          <h2 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-xs text-[#967b70] dark:text-[#b99c8e]">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function Detail({
  label,
  value,
  color = "default",
}: {
  label: string;
  value: ReactNode;
  color?: "default" | "green" | "red" | "gold";
}) {
  const colors = {
    default: "text-[#4f3530] dark:text-[#f5e7d5]",
    green: "text-emerald-700 dark:text-emerald-400",
    red: "text-red-700 dark:text-red-400",
    gold: "text-amber-700 dark:text-amber-400",
  };

  return (
    <div className="min-w-0 rounded-xl border border-[#f0e7dd] bg-[#fdfaf6] p-3.5 dark:border-[#57302b] dark:bg-[#351716]">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#a28b7c]">
        {label}
      </p>
      <div
        className={`mt-2 break-words text-sm font-semibold ${colors[color]}`}
      >
        {value || "—"}
      </div>
    </div>
  );
}

function AddressCard({
  title,
  address,
  accent,
}: {
  title: string;
  address: AddressData | null;
  accent: "maroon" | "gold";
}) {
  return (
    <div className="rounded-xl border border-[#eadfd2] bg-[#fdfaf6] p-5 dark:border-[#57302b] dark:bg-[#351716]">
      <div className="mb-4 flex items-center gap-2">
        <MapPin
          size={17}
          className={accent === "maroon" ? "text-[#a80707]" : "text-amber-600"}
        />
        <h3 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
          {title}
        </h3>
      </div>

      {!address ? (
        <p className="text-sm text-[#a28b7c]">Address not available.</p>
      ) : (
        <div className="space-y-2 text-sm text-[#765e52] dark:text-[#d1b9a8]">
          <p className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
            {address.fullName || "—"}
          </p>

          {address.phone && <p>{address.phone}</p>}
          {address.email && <p>{address.email}</p>}

          <p className="leading-6">
            {address.address || ""}
            {address.landmark && (
              <>
                <br />
                {address.landmark}
              </>
            )}
            <br />
            {[address.city, address.state, address.postalCode]
              .filter(Boolean)
              .join(", ")}
            {address.country && (
              <>
                <br />
                {address.country}
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  label,
  value,
  description,
  icon: Icon,
  accent,
}: {
  label: string;
  value: ReactNode;
  description?: string;
  icon: typeof ShoppingBag;
  accent: "maroon" | "gold" | "orange" | "green";
}) {
  const styles = {
    maroon:
      "bg-[#a80707]/10 text-[#a80707] dark:bg-red-950/50 dark:text-red-400",
    gold: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
    orange:
      "bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400",
    green:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-[#f7f2e8] dark:bg-[#351716]" />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#967b70] dark:text-[#b99c8e]">
            {label}
          </p>
          <div className="mt-2 break-words text-xl font-extrabold text-[#5c201d] dark:text-[#f8e8d0] sm:text-2xl">
            {value}
          </div>
          {description && (
            <p className="mt-1 text-xs text-[#a28b7c]">{description}</p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles[accent]}`}
        >
          <Icon size={21} />
        </div>
      </div>
      <div
        className={`absolute bottom-0 left-0 h-1 w-full ${
          accent === "maroon"
            ? "bg-[#a80707]"
            : accent === "gold"
              ? "bg-amber-500"
              : accent === "orange"
                ? "bg-orange-500"
                : "bg-emerald-500"
        }`}
      />
    </div>
  );
}

type PageProps = {
  params: Promise<{
    orderNumber: string;
  }>;
};

export default async function AdminOrderDetailPage({ params }: PageProps) {
  await getCurrentUser();

  const { orderNumber } = await params;

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          profile: {
            select: { name: true },
          },
        },
      },
      items: {
        orderBy: { createdAt: "asc" },
        include: { discounts: true },
      },
      payments: {
        orderBy: { createdAt: "desc" },
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
        include: {
          updatedBy: {
            select: {
              id: true,
              email: true,
              username: true,
              profile: {
                select: { name: true },
              },
            },
          },
        },
      },
      discountUsages: {
        include: {
          discount: {
            select: {
              name: true,
              code: true,
            },
          },
        },
      },
    },
  });

  if (!order) {
    notFound();
  }

  const shippingAddress = asAddress(order.shippingAddress);
  const billingAddress = asAddress(order.billingAddress);

  const totalQuantity = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f2e8] p-4 dark:bg-[#1b0909] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c201d] via-[#861d1a] to-[#a80707] p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-2 -top-16 h-52 w-52 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-32 w-32 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative">
          <Link
            href="/admin/order"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Orders
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                <Receipt size={15} />
                Order Management
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Order Details
              </h1>

              <p className="mt-2 text-sm text-white/70">
                Complete order information and transaction history
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm font-semibold">
                <ShoppingBag size={15} className="text-amber-300" />#
                {order.orderNumber}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <StatusBadge status={order.status} />
              <StatusBadge status={order.paymentStatus} />
            </div>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Order Total"
          value={formatMoney(order.totalAmount, order.currency)}
          description="Final payable amount"
          icon={Wallet}
          accent="maroon"
        />
        <SummaryCard
          label="Products"
          value={order.items.length}
          description={`${totalQuantity} total units`}
          icon={Package}
          accent="gold"
        />
        <SummaryCard
          label="Payment Method"
          value={order.paymentMethod?.replaceAll("_", " ") ?? "—"}
          description="Selected payment method"
          icon={CreditCard}
          accent="orange"
        />
        <SummaryCard
          label="Order Date"
          value={formatDate(order.createdAt)}
          description="India Standard Time"
          icon={CalendarDays}
          accent="green"
        />
      </div>

      {/* Order Information */}
      <Section
        title="Order Information"
        description="Order identification, payment details and timestamps"
        icon={Receipt}
        accent="maroon"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Detail label="Order Number" value={order.orderNumber} />
          <Detail label="Order ID" value={order.id} />
          <Detail label="Currency" value={order.currency} />
          <Detail
            label="Payment Method"
            value={order.paymentMethod?.replaceAll("_", " ")}
          />
          <Detail
            label="Order Status"
            value={<StatusBadge status={order.status} />}
          />
          <Detail
            label="Payment Status"
            value={<StatusBadge status={order.paymentStatus} />}
          />
          <Detail label="Created At" value={formatDate(order.createdAt)} />
          <Detail label="Updated At" value={formatDate(order.updatedAt)} />
          <Detail label="Paid At" value={formatDate(order.paidAt)} />
          <Detail label="Cancelled At" value={formatDate(order.cancelledAt)} />
          <Detail label="Coupon Code" value={order.couponCode || "—"} />
          <Detail
            label="Payment Reference"
            value={order.paymentReference || "—"}
          />
        </div>

        {order.notes && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/20">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400">
              <FileText size={16} />
              <p className="text-xs font-bold uppercase tracking-wider">
                Order Notes
              </p>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm text-amber-950 dark:text-amber-200">
              {order.notes}
            </p>
          </div>
        )}
      </Section>

      {/* Customer */}
      <Section
        title="Customer Information"
        description="Customer details saved with this order"
        icon={UserRound}
        accent="gold"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Detail
            label="Customer Name"
            value={order.user?.profile?.name ?? "Guest Customer"}
          />
          <Detail
            label="Email Address"
            value={order.customerEmail || order.user?.email || "—"}
          />
          <Detail
            label="Phone Number"
            value={order.customerPhone || shippingAddress?.phone || "—"}
          />
          <Detail
            label="Customer Type"
            value={order.userId ? "Registered Customer" : "Guest Customer"}
          />
          <Detail label="Customer ID" value={order.user?.id || "—"} />
          <Detail
            label="Account Name"
            value={order.user?.profile?.name ?? "—"}
          />
          <Detail label="Account Email" value={order.user?.email || "—"} />
        </div>
      </Section>

      {/* Addresses */}
      <Section
        title="Delivery & Billing Addresses"
        description="Address snapshots saved when the order was placed"
        icon={MapPin}
        accent="orange"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AddressCard
            title="Shipping Address"
            address={shippingAddress}
            accent="maroon"
          />
          <AddressCard
            title="Billing Address"
            address={billingAddress || shippingAddress}
            accent="gold"
          />
        </div>

        {!billingAddress && (
          <p className="mt-3 text-xs text-[#a28b7c]">
            No separate billing address was saved. The shipping address is shown
            as the billing address.
          </p>
        )}
      </Section>

      {/* Products */}
      <Section
        title="Ordered Products"
        description={`${order.items.length} product line(s) in this order`}
        icon={ShoppingBag}
        accent="green"
      >
        {order.items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#eadfd2] p-8 text-center dark:border-[#57302b]">
            <Package className="mx-auto text-[#a28b7c]" size={32} />
            <p className="mt-3 text-sm text-[#967b70]">
              No products found in this order.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-[#eadfd2] dark:border-[#57302b]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-[#f7f2e8] text-[10px] font-bold uppercase tracking-wider text-[#967b70] dark:bg-[#351716] dark:text-[#c5a99a]">
                  <tr>
                    <th className="px-4 py-4">Product</th>
                    <th className="px-4 py-4">SKU</th>
                    <th className="px-4 py-4">Quantity</th>
                    <th className="px-4 py-4">Unit Price</th>
                    <th className="px-4 py-4">Discount</th>
                    <th className="px-4 py-4">Tax</th>
                    <th className="px-4 py-4">Total</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f0e7dd] dark:divide-[#57302b]">
                  {order.items.map((item) => (
                    <tr
                      key={item.id}
                      className="transition hover:bg-[#fdfaf6] dark:hover:bg-[#351716]"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {item.productImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={item.productImage}
                              alt={item.productName}
                              className="h-12 w-12 rounded-xl border border-[#eadfd2] object-cover dark:border-[#57302b]"
                            />
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7f2e8] text-[#a28b7c] dark:bg-[#351716]">
                              <Package size={19} />
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
                              {item.productName}
                            </p>
                            <p className="mt-1 text-[10px] text-[#a28b7c]">
                              ID: {item.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-[#765e52] dark:text-[#d1b9a8]">
                        {item.productSku || "—"}
                      </td>
                      <td className="px-4 py-4 font-semibold text-[#5c201d] dark:text-[#f8e8d0]">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-4 text-[#765e52] dark:text-[#d1b9a8]">
                        {formatMoney(item.unitPrice, order.currency)}
                      </td>
                      <td className="px-4 py-4 text-emerald-700 dark:text-emerald-400">
                        {formatMoney(item.discountAmount, order.currency)}
                      </td>
                      <td className="px-4 py-4 text-[#765e52] dark:text-[#d1b9a8]">
                        {formatMoney(item.taxAmount, order.currency)}
                      </td>
                      <td className="px-4 py-4 font-extrabold text-[#5c201d] dark:text-[#f8e8d0]">
                        {formatMoney(item.totalAmount, order.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {order.items.some((item) => item.discounts.length > 0) && (
          <div className="mt-5 space-y-3 border-t border-[#eadfd2] pt-5 dark:border-[#57302b]">
            <h3 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
              Product Discounts
            </h3>

            {order.items.flatMap((item) =>
              item.discounts.map((discount) => (
                <div
                  key={discount.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm dark:bg-emerald-950/20"
                >
                  <span className="text-emerald-800 dark:text-emerald-300">
                    {item.productName}: {discount.name}
                    {discount.code ? ` (${discount.code})` : ""}
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {formatMoney(discount.amount, order.currency)}
                  </span>
                </div>
              )),
            )}
          </div>
        )}
      </Section>

      {/* Price Breakdown */}
      <Section
        title="Order Amount Breakdown"
        description="Complete calculation of the order total"
        icon={Wallet}
        accent="gold"
      >
        <div className="ml-auto max-w-md space-y-4">
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#967b70] dark:text-[#b99c8e]">Subtotal</span>
            <span className="font-semibold text-[#5c201d] dark:text-[#f8e8d0]">
              {formatMoney(order.subtotal, order.currency)}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#967b70] dark:text-[#b99c8e]">Discount</span>
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              -{formatMoney(order.discountAmount, order.currency)}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#967b70] dark:text-[#b99c8e]">Shipping</span>
            <span className="font-semibold text-[#5c201d] dark:text-[#f8e8d0]">
              {formatMoney(order.shippingAmount, order.currency)}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#967b70] dark:text-[#b99c8e]">Tax</span>
            <span className="font-semibold text-[#5c201d] dark:text-[#f8e8d0]">
              {formatMoney(order.taxAmount, order.currency)}
            </span>
          </div>

          <div className="rounded-xl bg-gradient-to-r from-[#5c201d] to-[#a80707] p-4 text-white">
            <div className="flex items-center justify-between gap-4">
              <span className="font-bold">Grand Total</span>
              <span className="text-xl font-extrabold">
                {formatMoney(order.totalAmount, order.currency)}
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* Discount Usage */}
      {order.discountUsages.length > 0 && (
        <Section
          title="Discount Usage"
          description="Discount records associated with this order"
          icon={Receipt}
          accent="purple"
        >
          <div className="space-y-3">
            {order.discountUsages.map((usage) => (
              <div
                key={usage.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#eadfd2] bg-[#fdfaf6] p-4 dark:border-[#57302b] dark:bg-[#351716]"
              >
                <div>
                  <p className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
                    {usage.discount.name}
                  </p>
                  <p className="mt-1 text-xs text-[#967b70]">
                    Code: {usage.discount.code}
                  </p>
                  <p className="mt-1 text-xs text-[#a28b7c]">
                    {formatDate(usage.createdAt)}
                  </p>
                </div>

                <p className="font-extrabold text-emerald-700 dark:text-emerald-400">
                  {formatMoney(usage.discountAmount, order.currency)}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Payments */}
      <Section
        title="Payment Transactions"
        description={`${order.payments.length} payment record(s) associated with this order`}
        icon={CreditCard}
        accent="blue"
      >
        {order.payments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#eadfd2] p-8 text-center dark:border-[#57302b]">
            <CreditCard className="mx-auto text-[#a28b7c]" size={30} />
            <p className="mt-3 text-sm text-[#967b70]">
              No payment transactions recorded.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {order.payments.map((payment, index) => (
              <div
                key={payment.id}
                className="rounded-xl border border-[#eadfd2] bg-[#fdfaf6] p-5 dark:border-[#57302b] dark:bg-[#351716]"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
                      <CreditCard size={19} />
                    </div>
                    <div>
                      <p className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
                        Payment #{order.payments.length - index}
                      </p>
                      <p className="mt-1 text-xs text-[#967b70]">
                        {payment.gateway || payment.method}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={payment.status} />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  <Detail label="Payment ID" value={payment.id} />
                  <Detail label="Gateway" value={payment.gateway || "—"} />
                  <Detail
                    label="Payment Method"
                    value={payment.method.replaceAll("_", " ")}
                  />
                  <Detail
                    label="Payment Amount"
                    value={formatMoney(payment.amount, payment.currency)}
                    color="green"
                  />
                  <Detail label="Currency" value={payment.currency} />
                  <Detail
                    label="Gateway Order ID"
                    value={payment.gatewayOrderId || "—"}
                  />
                  <Detail
                    label="Transaction ID"
                    value={payment.transactionId || "—"}
                  />
                  <Detail
                    label="Payment Created"
                    value={formatDate(payment.createdAt)}
                  />
                  <Detail
                    label="Payment Updated"
                    value={formatDate(payment.updatedAt)}
                  />
                  <Detail label="Paid At" value={formatDate(payment.paidAt)} />
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Status History */}
      <Section
        title="Order Status History"
        description="Recorded order status changes and notes"
        icon={Clock3}
        accent="orange"
      >
        {order.statusHistory.length === 0 ? (
          <p className="rounded-xl bg-[#fdfaf6] p-5 text-sm text-[#967b70] dark:bg-[#351716]">
            No status history recorded.
          </p>
        ) : (
          <div className="relative space-y-5">
            <div className="absolute bottom-3 left-[15px] top-3 w-px bg-[#eadfd2] dark:bg-[#57302b]" />

            {order.statusHistory.map((history) => (
              <div key={history.id} className="relative flex gap-4">
                <div className="z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#a80707] text-white dark:border-[#2b1110]">
                  <CheckCircle2 size={13} />
                </div>

                <div className="min-w-0 flex-1 rounded-xl border border-[#eadfd2] bg-[#fdfaf6] p-4 dark:border-[#57302b] dark:bg-[#351716]">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={history.status} />
                    <span className="text-xs text-[#a28b7c]">
                      {formatDate(history.createdAt)}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-[#967b70] dark:text-[#b99c8e]">
                    Updated by:{" "}
                    <span className="font-semibold text-[#5c201d] dark:text-[#f8e8d0]">
                      {history.updatedBy?.profile?.name ||
                        history.updatedBy?.username ||
                        "System"}
                    </span>
                  </p>

                  {history.note && (
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#765e52] dark:text-[#d1b9a8]">
                      {history.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Status Update */}
      <div className="overflow-hidden rounded-2xl border border-[#eadfd2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="flex items-center gap-3 border-b border-[#f0e7dd] px-5 py-4 dark:border-[#57302b] sm:px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">
            <Truck size={19} />
          </div>
          <div>
            <h2 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
              Order Fulfilment
            </h2>
            <p className="mt-0.5 text-xs text-[#967b70]">
              Manage the next stage of this order
            </p>
          </div>
          <div className="ml-auto hidden sm:block">
            <ShieldCheck className="text-emerald-600" size={22} />
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <OrderStatusForm
            orderId={order.id}
            orderNumber={order.orderNumber}
            currentStatus={order.status}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eadfd2] pt-4 text-xs text-[#a28b7c] dark:border-[#57302b]">
        <span>Refinix Solutions · Order Management</span>
        <Link
          href="/admin/order"
          className="inline-flex items-center gap-1 font-semibold text-[#a80707] transition hover:text-[#7c0505] dark:text-amber-400"
        >
          All Orders
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  );
}
