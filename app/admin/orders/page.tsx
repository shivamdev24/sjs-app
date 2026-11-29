// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";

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
//   children: React.ReactNode;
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

// function Detail({ label, value }: { label: string; value: React.ReactNode }) {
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

//           <p>{address.phone || "—"}</p>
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

// function SummaryCard({
//   title,
//   value,
//   description,
// }: {
//   title: string;
//   value: string | number;
//   description?: string;
// }) {
//   return (
//     <div className="rounded-xl border border-gray-200 bg-white p-5">
//       <p className="text-sm text-gray-500">{title}</p>
//       <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
//       {description && (
//         <p className="mt-1 text-xs text-gray-400">{description}</p>
//       )}
//     </div>
//   );
// }

// export default async function AdminOrdersPage() {
//   await getCurrentUser();

//   const orders = await prisma.order.findMany({
//     orderBy: {
//       createdAt: "desc",
//     },
//     include: {
//       user: {
//         select: {
//           id: true,
//           name: true,
//           email: true,
//         },
//       },
//       items: {
//         orderBy: {
//           createdAt: "asc",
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
//       },
//     },
//   });

//   const totalOrders = orders.length;

//   const paidOrders = orders.filter(
//     (order) => order.paymentStatus === "PAID",
//   ).length;

//   const pendingOrders = orders.filter(
//     (order) => order.paymentStatus === "PENDING",
//   ).length;

//   const failedOrders = orders.filter(
//     (order) => order.paymentStatus === "FAILED",
//   ).length;

//   const totalRevenue = orders
//     .filter((order) => order.paymentStatus === "PAID")
//     .reduce((total, order) => total + Number(order.totalAmount), 0);

//   const totalProducts = orders.reduce(
//     (total, order) =>
//       total + order.items.reduce((sum, item) => sum + item.quantity, 0),
//     0,
//   );

//   return (
//     <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">
//       {/* Header */}
//       <div>
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">
//               Orders Management
//             </h1>
//             <p className="mt-1 text-sm text-gray-500">
//               Complete customer orders, delivery addresses and payment records.
//             </p>
//           </div>

//           <div className="rounded-lg border bg-white px-4 py-2 text-sm text-gray-600">
//             {totalOrders} Total Orders
//           </div>
//         </div>
//       </div>

//       {/* Dashboard Summary */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
//         <SummaryCard title="Total Orders" value={totalOrders} />

//         <SummaryCard
//           title="Paid Orders"
//           value={paidOrders}
//           description="Successfully paid"
//         />

//         <SummaryCard
//           title="Pending Payments"
//           value={pendingOrders}
//           description="Awaiting payment"
//         />

//         <SummaryCard
//           title="Failed Payments"
//           value={failedOrders}
//           description="Payment unsuccessful"
//         />

//         <SummaryCard
//           title="Paid Revenue"
//           value={formatMoney(totalRevenue)}
//           description="From paid orders only"
//         />
//       </div>

//       {/* Additional Statistics */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <SummaryCard
//           title="Products Ordered"
//           value={totalProducts}
//           description="Total product quantities across all orders"
//         />

//         <SummaryCard
//           title="Average Order Value"
//           value={formatMoney(paidOrders ? totalRevenue / paidOrders : 0)}
//           description="Based on paid orders"
//         />
//       </div>

//       {/* Orders */}
//       <div className="space-y-5">
//         <div>
//           <h2 className="text-lg font-bold text-gray-900">All Orders</h2>
//           <p className="text-sm text-gray-500">Newest orders appear first.</p>
//         </div>

//         {orders.length === 0 ? (
//           <div className="rounded-xl border bg-white p-12 text-center">
//             <p className="font-semibold text-gray-700">No orders found</p>
//             <p className="mt-1 text-sm text-gray-400">
//               Customer orders will appear here.
//             </p>
//           </div>
//         ) : (
//           orders.map((order) => {
//             const shippingAddress = asAddress(order.shippingAddress);
//             const billingAddress = asAddress(order.billingAddress);

//             return (
//               <article
//                 key={order.id}
//                 className="space-y-5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5"
//               >
//                 {/* Order Header */}
//                 <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-white p-4">
//                   <div>
//                     <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
//                       Order Number
//                     </p>
//                     <h3 className="mt-1 text-lg font-bold text-gray-900">
//                       {order.orderNumber}
//                     </h3>
//                     <p className="mt-1 text-xs text-gray-500">
//                       Order ID: {order.id}
//                     </p>
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     <StatusBadge status={order.status} />
//                     <StatusBadge status={order.paymentStatus} />
//                   </div>
//                 </div>

//                 {/* Order Information */}
//                 <Section
//                   title="Order Information"
//                   description="Order identification and timestamps"
//                 >
//                   <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//                     <Detail label="Order Number" value={order.orderNumber} />
//                     <Detail label="Order ID" value={order.id} />
//                     <Detail
//                       label="Payment Method"
//                       value={order.paymentMethod}
//                     />
//                     <Detail label="Currency" value={order.currency} />
//                     <Detail
//                       label="Order Created"
//                       value={formatDate(order.createdAt)}
//                     />
//                     <Detail
//                       label="Last Updated"
//                       value={formatDate(order.updatedAt)}
//                     />
//                     <Detail
//                       label="Payment Date"
//                       value={formatDate(order.paidAt)}
//                     />
//                     <Detail
//                       label="Cancellation Date"
//                       value={formatDate(order.cancelledAt)}
//                     />
//                     <Detail
//                       label="Coupon Code"
//                       value={order.couponCode || "No coupon"}
//                     />
//                     <Detail
//                       label="Payment Reference"
//                       value={order.paymentReference || "—"}
//                     />
//                   </div>
//                 </Section>

//                 {/* Customer Information */}
//                 <Section
//                   title="Customer Information"
//                   description="Customer details associated with this order"
//                 >
//                   <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//                     <Detail
//                       label="Customer Name"
//                       value={order.customerName || order.user?.name || "Guest"}
//                     />
//                     <Detail
//                       label="Email Address"
//                       value={order.customerEmail || order.user?.email || "—"}
//                     />
//                     <Detail
//                       label="Phone Number"
//                       value={
//                         order.customerPhone || shippingAddress?.phone || "—"
//                       }
//                     />
//                     <Detail
//                       label="Customer ID"
//                       value={order.user?.id || order.userId || "Guest"}
//                     />
//                   </div>
//                 </Section>

//                 {/* Addresses */}
//                 <Section
//                   title="Delivery & Billing Addresses"
//                   description="Address snapshots saved when the customer placed the order"
//                 >
//                   <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//                     <AddressCard
//                       title="Shipping Address"
//                       address={shippingAddress}
//                     />

//                     <AddressCard
//                       title="Billing Address"
//                       address={billingAddress || shippingAddress}
//                     />
//                   </div>

//                   {!billingAddress && (
//                     <p className="mt-3 text-xs text-gray-400">
//                       Billing address was not separately provided. Shipping
//                       address is displayed as the billing address.
//                     </p>
//                   )}
//                 </Section>

//                 {/* Products */}
//                 <Section
//                   title="Ordered Products"
//                   description={`${order.items.length} product line(s) in this order`}
//                 >
//                   {order.items.length === 0 ? (
//                     <p className="text-sm text-gray-400">No products found.</p>
//                   ) : (
//                     <div className="overflow-x-auto">
//                       <table className="w-full min-w-[650px] text-left text-sm">
//                         <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
//                           <tr>
//                             <th className="px-4 py-3">Product</th>
//                             <th className="px-4 py-3">SKU</th>
//                             <th className="px-4 py-3">Quantity</th>
//                             <th className="px-4 py-3">Unit Price</th>
//                             <th className="px-4 py-3">Discount</th>
//                             <th className="px-4 py-3">Tax</th>
//                             <th className="px-4 py-3">Total</th>
//                           </tr>
//                         </thead>

//                         <tbody className="divide-y">
//                           {order.items.map((item) => (
//                             <tr key={item.id}>
//                               <td className="px-4 py-4">
//                                 <div className="flex items-center gap-3">
//                                   {item.productImage ? (
//                                     <img
//                                       src={item.productImage}
//                                       alt={item.productName}
//                                       className="h-12 w-12 rounded-lg border object-cover"
//                                     />
//                                   ) : (
//                                     <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
//                                       N/A
//                                     </div>
//                                   )}

//                                   <div>
//                                     <p className="font-semibold text-gray-900">
//                                       {item.productName}
//                                     </p>
//                                     <p className="mt-1 text-xs text-gray-400">
//                                       Item ID: {item.id}
//                                     </p>
//                                   </div>
//                                 </div>
//                               </td>

//                               <td className="px-4 py-4 text-gray-600">
//                                 {item.productSku || "—"}
//                               </td>

//                               <td className="px-4 py-4 font-medium">
//                                 {item.quantity}
//                               </td>

//                               <td className="px-4 py-4">
//                                 {formatMoney(item.unitPrice, order.currency)}
//                               </td>

//                               <td className="px-4 py-4">
//                                 {formatMoney(
//                                   item.discountAmount,
//                                   order.currency,
//                                 )}
//                               </td>

//                               <td className="px-4 py-4">
//                                 {formatMoney(item.taxAmount, order.currency)}
//                               </td>

//                               <td className="px-4 py-4 font-semibold text-gray-900">
//                                 {formatMoney(item.totalAmount, order.currency)}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </Section>

//                 {/* Price Breakdown */}
//                 <Section
//                   title="Order Amount Breakdown"
//                   description="Complete calculation of the order total"
//                 >
//                   <div className="ml-auto max-w-md space-y-3">
//                     <div className="flex justify-between gap-4 text-sm">
//                       <span className="text-gray-500">Subtotal</span>
//                       <span className="font-medium">
//                         {formatMoney(order.subtotal, order.currency)}
//                       </span>
//                     </div>

//                     <div className="flex justify-between gap-4 text-sm">
//                       <span className="text-gray-500">Discount</span>
//                       <span className="font-medium text-green-600">
//                         -{formatMoney(order.discountAmount, order.currency)}
//                       </span>
//                     </div>

//                     <div className="flex justify-between gap-4 text-sm">
//                       <span className="text-gray-500">Shipping</span>
//                       <span className="font-medium">
//                         {formatMoney(order.shippingAmount, order.currency)}
//                       </span>
//                     </div>

//                     <div className="flex justify-between gap-4 text-sm">
//                       <span className="text-gray-500">Tax</span>
//                       <span className="font-medium">
//                         {formatMoney(order.taxAmount, order.currency)}
//                       </span>
//                     </div>

//                     <div className="border-t pt-3">
//                       <div className="flex justify-between gap-4">
//                         <span className="font-bold text-gray-900">
//                           Grand Total
//                         </span>
//                         <span className="text-xl font-bold text-gray-900">
//                           {formatMoney(order.totalAmount, order.currency)}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </Section>

//                 {/* Payments */}
//                 <Section
//                   title="Payment Transactions"
//                   description={`${order.payments.length} payment record(s) associated with this order`}
//                 >
//                   {order.payments.length === 0 ? (
//                     <div className="rounded-lg bg-gray-50 p-5 text-center text-sm text-gray-400">
//                       No payment transactions recorded.
//                     </div>
//                   ) : (
//                     <div className="space-y-4">
//                       {order.payments.map((payment, index) => (
//                         <div
//                           key={payment.id}
//                           className="rounded-lg border border-gray-200 p-4"
//                         >
//                           <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//                             <div>
//                               <p className="font-semibold text-gray-900">
//                                 Payment #{order.payments.length - index}
//                               </p>
//                               <p className="mt-1 text-xs text-gray-400">
//                                 {payment.gateway || payment.method}
//                               </p>
//                             </div>

//                             <StatusBadge status={payment.status} />
//                           </div>

//                           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//                             <Detail label="Payment ID" value={payment.id} />

//                             <Detail
//                               label="Gateway"
//                               value={payment.gateway || "—"}
//                             />

//                             <Detail
//                               label="Payment Method"
//                               value={payment.method}
//                             />

//                             <Detail
//                               label="Payment Amount"
//                               value={formatMoney(
//                                 payment.amount,
//                                 payment.currency,
//                               )}
//                             />

//                             <Detail label="Currency" value={payment.currency} />

//                             <Detail
//                               label="Gateway Order ID"
//                               value={payment.gatewayOrderId || "—"}
//                             />

//                             <Detail
//                               label="Transaction ID"
//                               value={payment.transactionId || "—"}
//                             />

//                             <Detail
//                               label="Payment Created"
//                               value={formatDate(payment.createdAt)}
//                             />

//                             <Detail
//                               label="Payment Updated"
//                               value={formatDate(payment.updatedAt)}
//                             />

//                             <Detail
//                               label="Paid At"
//                               value={formatDate(payment.paidAt)}
//                             />
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </Section>

//                 {/* Order Status History */}
//                 <Section
//                   title="Order Status History"
//                   description="Recorded status changes and administrative notes"
//                 >
//                   {order.statusHistory.length === 0 ? (
//                     <p className="text-sm text-gray-400">
//                       No status history recorded.
//                     </p>
//                   ) : (
//                     <div className="space-y-4">
//                       {order.statusHistory.map((history) => (
//                         <div
//                           key={history.id}
//                           className="flex gap-3 border-l-2 border-gray-200 pl-4"
//                         >
//                           <div className="min-w-0 flex-1">
//                             <div className="flex flex-wrap items-center gap-2">
//                               <StatusBadge status={history.status} />
//                               <span className="text-xs text-gray-400">
//                                 {formatDate(history.createdAt)}
//                               </span>
//                             </div>

//                             {history.note && (
//                               <p className="mt-2 text-sm text-gray-600">
//                                 {history.note}
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </Section>
//               </article>
//             );
//           })
//         )}
//       </div>
//     </div>
//   );
// }

import Link from "next/link";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

function formatMoney(
  amount: number | { toString(): string },
  currency = "INR",
) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(Number(amount));
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    PAID: "bg-green-100 text-green-700",
    CONFIRMED: "bg-green-100 text-green-700",
    PROCESSING: "bg-blue-100 text-blue-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    FAILED: "bg-red-100 text-red-700",
    CANCELLED: "bg-gray-100 text-gray-700",
    REFUNDED: "bg-purple-100 text-purple-700",
    PARTIALLY_REFUNDED: "bg-purple-100 text-purple-700",
    SHIPPED: "bg-indigo-100 text-indigo-700",
    DELIVERED: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        colors[status] ?? "bg-gray-100 text-gray-700"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}

function SummaryCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string | number;
  description?: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
      {description && (
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      )}
    </div>
  );
}

export default async function AdminOrdersPage() {
  await getCurrentUser();

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      orderNumber: true,
      customerName: true,
      customerEmail: true,
      customerPhone: true,
      status: true,
      paymentStatus: true,
      paymentMethod: true,
      currency: true,
      totalAmount: true,
      createdAt: true,
      items: {
        select: {
          id: true,
          quantity: true,
        },
      },
    },
  });

  const totalOrders = orders.length;

  const paidOrders = orders.filter((order) => order.paymentStatus === "PAID");

  const pendingOrders = orders.filter(
    (order) => order.paymentStatus === "PENDING",
  );

  const failedOrders = orders.filter(
    (order) => order.paymentStatus === "FAILED",
  );

  const totalRevenue = paidOrders.reduce(
    (total, order) => total + Number(order.totalAmount),
    0,
  );

  const totalProducts = orders.reduce(
    (total, order) =>
      total + order.items.reduce((sum, item) => sum + item.quantity, 0),
    0,
  );

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Orders Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor orders, payments, and customer purchases.
          </p>
        </div>

        <div className="rounded-lg border bg-white px-4 py-2 text-sm text-gray-600">
          {totalOrders} Total Orders
        </div>
      </div>

      {/* Dashboard */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <SummaryCard title="Total Orders" value={totalOrders} />

        <SummaryCard
          title="Paid Orders"
          value={paidOrders.length}
          description="Successfully paid"
        />

        <SummaryCard
          title="Pending Payments"
          value={pendingOrders.length}
          description="Awaiting payment"
        />

        <SummaryCard
          title="Failed Payments"
          value={failedOrders.length}
          description="Unsuccessful payments"
        />

        <SummaryCard
          title="Paid Revenue"
          value={formatMoney(totalRevenue)}
          description="Paid orders only"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SummaryCard
          title="Products Ordered"
          value={totalProducts}
          description="Total item quantities"
        />

        <SummaryCard
          title="Average Order Value"
          value={formatMoney(
            paidOrders.length ? totalRevenue / paidOrders.length : 0,
          )}
          description="Based on paid orders"
        />
      </div>

      {/* Orders table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="font-semibold text-gray-900">All Orders</h2>
          <p className="mt-1 text-sm text-gray-500">
            Select an order to view its complete details.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-semibold text-gray-700">No orders found</p>
            <p className="mt-1 text-sm text-gray-400">
              Customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Order</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Items</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Order Status</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Details</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {order.orderNumber}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">{order.id}</p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {order.customerName}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {order.customerEmail}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {order.customerPhone}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {order.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0,
                      )}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-900">
                      {formatMoney(order.totalAmount, order.currency)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={order.paymentStatus} />
                      {/* <p className="mt-1 text-xs text-gray-500">
                        {order.paymentMethod?.replaceAll("_", " ") ?? "—"}
                      </p> */}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={order.status} />
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/orders/${encodeURIComponent(order.orderNumber)}`}
                        className="inline-flex items-center rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
