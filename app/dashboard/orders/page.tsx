// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { redirect } from "next/navigation";
// import Link from "next/link";

// import {
//   ArrowLeft,
//   Package,
//   ShoppingBag,
//   CreditCard,
//   CalendarDays,
//   MapPin,
//   UserRound,
//   Mail,
//   Phone,
//   Receipt,
//   Truck,
//   Clock,
//   FileText,
//   CheckCircle2,
//   XCircle,
//   Wallet,
//   BriefcaseBusiness,
// } from "lucide-react";

// import type { OrderStatus, PaymentStatus } from "@/generated/prisma/client";

// type AddressData = Record<string, unknown>;

// const currency = (amount: number | string, currencyCode = "INR") =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: currencyCode,
//   }).format(Number(amount));

// function formatDate(date: Date | null | undefined) {
//   if (!date) return "Not available";

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   }).format(date);
// }

// function formatStatus(status: string) {
//   return status.replaceAll("_", " ");
// }

// function orderStatusStyle(status: OrderStatus) {
//   switch (status) {
//     case "CONFIRMED":
//     case "DELIVERED":
//       return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";

//     case "PROCESSING":
//     case "SHIPPED":
//       return "bg-blue-50 text-blue-700 ring-blue-600/20";

//     case "PENDING":
//       return "bg-amber-50 text-amber-700 ring-amber-600/20";

//     case "CANCELLED":
//     case "REFUNDED":
//       return "bg-red-50 text-red-700 ring-red-600/20";

//     default:
//       return "bg-slate-100 text-slate-700 ring-slate-500/20";
//   }
// }

// function paymentStatusStyle(status: PaymentStatus) {
//   switch (status) {
//     case "PAID":
//       return "bg-emerald-50 text-emerald-700";

//     case "PENDING":
//     case "PROCESSING":
//       return "bg-amber-50 text-amber-700";

//     case "FAILED":
//       return "bg-red-50 text-red-700";

//     case "REFUNDED":
//     case "PARTIALLY_REFUNDED":
//       return "bg-slate-100 text-slate-700";

//     default:
//       return "bg-slate-100 text-slate-700";
//   }
// }

// function serviceStatusStyle(status: string) {
//   switch (status) {
//     case "COMPLETED":
//       return "bg-emerald-50 text-emerald-700";

//     case "CONFIRMED":
//     case "IN_PROGRESS":
//       return "bg-blue-50 text-blue-700";

//     case "PENDING":
//       return "bg-amber-50 text-amber-700";

//     case "CANCELLED":
//       return "bg-red-50 text-red-700";

//     default:
//       return "bg-slate-100 text-slate-700";
//   }
// }

// function addressObject(value: unknown): AddressData | null {
//   if (!value || typeof value !== "object" || Array.isArray(value)) {
//     return null;
//   }

//   return value as AddressData;
// }

// function AddressCard({ title, address }: { title: string; address: unknown }) {
//   const data = addressObject(address);

//   const preferredOrder = [
//     "fullName",
//     "email",
//     "phone",
//     "address",
//     "landmark",
//     "city",
//     "state",
//     "postalCode",
//     "country",
//   ];

//   if (!data || Object.keys(data).length === 0) {
//     return (
//       <div className="rounded-xl border border-slate-200 p-4">
//         <div className="flex items-center gap-2">
//           <MapPin className="h-4 w-4 text-slate-500" />
//           <h4 className="font-semibold text-slate-900">{title}</h4>
//         </div>
//         <p className="mt-3 text-sm text-slate-400">
//           Address information not available.
//         </p>
//       </div>
//     );
//   }

//   const orderedKeys = [
//     ...preferredOrder.filter((key) => key in data),
//     ...Object.keys(data).filter((key) => !preferredOrder.includes(key)),
//   ];

//   const labels: Record<string, string> = {
//     fullName: "Full Name",
//     email: "Email",
//     phone: "Phone",
//     address: "Address",
//     landmark: "Landmark",
//     city: "City",
//     state: "State",
//     postalCode: "PIN Code",
//     country: "Country",
//   };

//   return (
//     <div className="rounded-xl border border-slate-200 p-4">
//       <div className="flex items-center gap-2">
//         <MapPin className="h-4 w-4 text-slate-500" />
//         <h4 className="font-semibold text-slate-900">{title}</h4>
//       </div>

//       <div className="mt-4 space-y-3">
//         {orderedKeys.map((key) => {
//           const value = data[key];

//           if (value === null || value === undefined || value === "") {
//             return null;
//           }

//           const displayValue =
//             typeof value === "object" ? JSON.stringify(value) : String(value);

//           return (
//             <div key={key}>
//               <p className="text-xs text-slate-400">
//                 {labels[key] || key.replace(/([A-Z])/g, " $1")}
//               </p>
//               <p className="mt-0.5 break-words text-sm font-medium text-slate-800">
//                 {displayValue}
//               </p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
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
//       <p className="text-xs text-slate-400">{label}</p>
//       <p className="mt-1 break-words text-sm font-medium text-slate-800">
//         {value ?? "Not available"}
//       </p>
//     </div>
//   );
// }

// export default async function OrdersPage() {
//   const user = await getCurrentUser();

//   if (!user) redirect("/login");

//   const [orders, serviceRequests] = await Promise.all([
//     prisma.order.findMany({
//       where: {
//         userId: user.id,
//       },
//       include: {
//         items: {
//           orderBy: {
//             createdAt: "asc",
//           },
//         },
//         payments: {
//           orderBy: {
//             createdAt: "desc",
//           },
//         },
//         statusHistory: {
//           orderBy: {
//             createdAt: "desc",
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc",
//       },
//     }),

//     prisma.serviceRequest.findMany({
//       where: {
//         userId: user.id,
//       },
//       include: {
//         service: {
//           select: {
//             id: true,
//             name: true,
//             price: true,
//             duration: true,
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc",
//       },
//     }),
//   ]);

//   const totalOrders = orders.length;

//   const paidOrders = orders.filter(
//     (order) => order.paymentStatus === "PAID",
//   ).length;

//   const activeServices = serviceRequests.filter(
//     (request) =>
//       request.status === "PENDING" ||
//       request.status === "CONFIRMED" ||
//       request.status === "IN_PROGRESS",
//   ).length;

//   return (
//     <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl space-y-8">
//         {/* Page Header */}
//         <div>
//           <Link
//             href="/dashboard"
//             className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to Dashboard
//           </Link>

//           <h1 className="text-3xl font-bold tracking-tight text-slate-900">
//             My Orders & Services
//           </h1>

//           <p className="mt-2 text-sm text-slate-500">
//             Manage your purchases, payments, delivery information and service
//             requests.
//           </p>
//         </div>

//         {/* Summary */}
//         <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           <SummaryCard
//             icon={<ShoppingBag className="h-5 w-5" />}
//             label="Total Orders"
//             value={totalOrders}
//           />

//           <SummaryCard
//             icon={<CheckCircle2 className="h-5 w-5" />}
//             label="Paid Orders"
//             value={paidOrders}
//           />

//           <SummaryCard
//             icon={<BriefcaseBusiness className="h-5 w-5" />}
//             label="Service Requests"
//             value={serviceRequests.length}
//           />

//           <SummaryCard
//             icon={<Clock className="h-5 w-5" />}
//             label="Active Services"
//             value={activeServices}
//           />
//         </section>

//         {/* Product Orders */}
//         <section className="space-y-5">
//           <div>
//             <h2 className="text-xl font-bold text-slate-900">Product Orders</h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Complete order, delivery and payment information.
//             </p>
//           </div>

//           {orders.length === 0 ? (
//             <EmptyState
//               icon={<Package className="h-10 w-10" />}
//               title="No orders found"
//               description="Your product orders will appear here."
//             />
//           ) : (
//             orders.map((order) => (
//               <article
//                 key={order.id}
//                 className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//               >
//                 {/* Order Header */}
//                 <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
//                   <div className="min-w-0">
//                     <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                       Order Number
//                     </p>

//                     <h3 className="mt-1 break-all text-lg font-bold text-slate-900">
//                       {order.orderNumber}
//                     </h3>

//                     <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
//                       <CalendarDays className="h-3.5 w-3.5" />
//                       Placed on {formatDate(order.createdAt)}
//                     </p>
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     <span
//                       className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${orderStatusStyle(order.status)}`}
//                     >
//                       {formatStatus(order.status)}
//                     </span>

//                     <span
//                       className={`rounded-full px-3 py-1.5 text-xs font-semibold ${paymentStatusStyle(order.paymentStatus)}`}
//                     >
//                       Payment: {formatStatus(order.paymentStatus)}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="space-y-8 p-5 sm:p-6">
//                   {/* Customer Information */}
//                   <section>
//                     <SectionTitle
//                       icon={<UserRound className="h-4 w-4" />}
//                       title="Customer Information"
//                     />

//                     <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//                       <InfoItem
//                         label="Customer Name"
//                         value={order.customerName}
//                       />

//                       <InfoItem
//                         label="Email Address"
//                         value={order.customerEmail}
//                       />

//                       <InfoItem
//                         label="Phone Number"
//                         value={order.customerPhone}
//                       />
//                     </div>
//                   </section>

//                   {/* Addresses */}
//                   <section>
//                     <SectionTitle
//                       icon={<MapPin className="h-4 w-4" />}
//                       title="Address Information"
//                     />

//                     <div className="mt-4 grid gap-4 md:grid-cols-2">
//                       <AddressCard
//                         title="Shipping Address"
//                         address={order.shippingAddress}
//                       />

//                       <AddressCard
//                         title="Billing Address"
//                         address={order.billingAddress}
//                       />
//                     </div>
//                   </section>

//                   {/* Ordered Items */}
//                   <section>
//                     <SectionTitle
//                       icon={<Package className="h-4 w-4" />}
//                       title={`Ordered Products (${order.items.length})`}
//                     />

//                     <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
//                       <table className="w-full min-w-[650px] text-left text-sm">
//                         <thead className="bg-slate-50 text-xs uppercase text-slate-500">
//                           <tr>
//                             <th className="px-4 py-3">Product</th>
//                             <th className="px-4 py-3">SKU</th>
//                             <th className="px-4 py-3 text-right">Qty</th>
//                             <th className="px-4 py-3 text-right">Unit Price</th>
//                             <th className="px-4 py-3 text-right">Discount</th>
//                             <th className="px-4 py-3 text-right">Tax</th>
//                             <th className="px-4 py-3 text-right">Total</th>
//                           </tr>
//                         </thead>

//                         <tbody className="divide-y divide-slate-100">
//                           {order.items.map((item) => (
//                             <tr key={item.id}>
//                               <td className="px-4 py-4">
//                                 <div className="flex items-center gap-3">
//                                   {item.productImage ? (
//                                     <img
//                                       src={item.productImage}
//                                       alt={item.productName}
//                                       className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
//                                     />
//                                   ) : (
//                                     <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100">
//                                       <Package className="h-5 w-5 text-slate-400" />
//                                     </div>
//                                   )}

//                                   <span className="font-semibold text-slate-800">
//                                     {item.productName}
//                                   </span>
//                                 </div>
//                               </td>

//                               <td className="px-4 py-4 text-slate-500">
//                                 {item.productSku || "—"}
//                               </td>

//                               <td className="px-4 py-4 text-right">
//                                 {item.quantity}
//                               </td>

//                               <td className="px-4 py-4 text-right">
//                                 {currency(
//                                   Number(item.unitPrice),
//                                   order.currency,
//                                 )}
//                               </td>

//                               <td className="px-4 py-4 text-right">
//                                 {currency(
//                                   Number(item.discountAmount),
//                                   order.currency,
//                                 )}
//                               </td>

//                               <td className="px-4 py-4 text-right">
//                                 {currency(
//                                   Number(item.taxAmount),
//                                   order.currency,
//                                 )}
//                               </td>

//                               <td className="px-4 py-4 text-right font-semibold text-slate-900">
//                                 {currency(
//                                   Number(item.totalAmount),
//                                   order.currency,
//                                 )}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </section>

//                   {/* Price Breakdown */}
//                   <section>
//                     <SectionTitle
//                       icon={<Receipt className="h-4 w-4" />}
//                       title="Order Summary"
//                     />

//                     <div className="mt-4 rounded-xl border border-slate-200 p-4 sm:ml-auto sm:max-w-md">
//                       <div className="space-y-3">
//                         <PriceRow
//                           label="Subtotal"
//                           value={currency(
//                             Number(order.subtotal),
//                             order.currency,
//                           )}
//                         />

//                         <PriceRow
//                           label="Discount"
//                           value={`-${currency(Number(order.discountAmount), order.currency)}`}
//                         />

//                         {order.couponCode && (
//                           <PriceRow
//                             label="Coupon Applied"
//                             value={order.couponCode}
//                           />
//                         )}

//                         <PriceRow
//                           label="Shipping"
//                           value={currency(
//                             Number(order.shippingAmount),
//                             order.currency,
//                           )}
//                         />

//                         <PriceRow
//                           label="Tax"
//                           value={currency(
//                             Number(order.taxAmount),
//                             order.currency,
//                           )}
//                         />

//                         <div className="border-t border-slate-200 pt-3">
//                           <div className="flex items-center justify-between gap-4">
//                             <span className="font-bold text-slate-900">
//                               Grand Total
//                             </span>

//                             <span className="text-xl font-bold text-slate-900">
//                               {currency(
//                                 Number(order.totalAmount),
//                                 order.currency,
//                               )}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </section>

//                   {/* All Payments */}
//                   <section>
//                     <SectionTitle
//                       icon={<CreditCard className="h-4 w-4" />}
//                       title={`Payment Information (${order.payments.length})`}
//                     />

//                     <div className="mt-4 space-y-4">
//                       {order.payments.length === 0 ? (
//                         <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
//                           No payment records are associated with this order.
//                         </p>
//                       ) : (
//                         order.payments.map((payment) => (
//                           <div
//                             key={payment.id}
//                             className="rounded-xl border border-slate-200 p-4"
//                           >
//                             <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//                               <div>
//                                 <p className="font-semibold text-slate-900">
//                                   {payment.gateway || "Payment Gateway"}
//                                 </p>

//                                 <p className="mt-1 text-xs text-slate-400">
//                                   Payment created:{" "}
//                                   {formatDate(payment.createdAt)}
//                                 </p>
//                               </div>

//                               <div className="flex items-center gap-3">
//                                 <span
//                                   className={`rounded-full px-3 py-1 text-xs font-semibold ${paymentStatusStyle(payment.status)}`}
//                                 >
//                                   {formatStatus(payment.status)}
//                                 </span>

//                                 <span className="font-bold text-slate-900">
//                                   {currency(
//                                     Number(payment.amount),
//                                     payment.currency,
//                                   )}
//                                 </span>
//                               </div>
//                             </div>

//                             <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">
//                               <InfoItem
//                                 label="Payment Method"
//                                 value={formatStatus(payment.method)}
//                               />

//                               <InfoItem
//                                 label="Gateway"
//                                 value={payment.gateway}
//                               />

//                               <InfoItem
//                                 label="Payment Purpose"
//                                 value={payment.purpose}
//                               />

//                               <InfoItem
//                                 label="Gateway Order ID"
//                                 value={payment.gatewayOrderId}
//                               />

//                               <InfoItem
//                                 label="Transaction / Payment ID"
//                                 value={payment.transactionId}
//                               />

//                               <InfoItem
//                                 label="Payment Date"
//                                 value={formatDate(payment.paidAt)}
//                               />

//                               <InfoItem
//                                 label="Payment Record ID"
//                                 value={payment.id}
//                               />

//                               <InfoItem
//                                 label="Currency"
//                                 value={payment.currency}
//                               />

//                               <InfoItem
//                                 label="Description"
//                                 value={payment.description}
//                               />
//                             </div>
//                           </div>
//                         ))
//                       )}

//                       <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
//                         <InfoItem
//                           label="Order Payment Reference"
//                           value={order.paymentReference}
//                         />

//                         <InfoItem
//                           label="Order Paid At"
//                           value={formatDate(order.paidAt)}
//                         />

//                         <InfoItem
//                           label="Payment Method"
//                           value={
//                             order.paymentMethod
//                               ? formatStatus(order.paymentMethod)
//                               : "Not available"
//                           }
//                         />
//                       </div>
//                     </div>
//                   </section>

//                   {/* Order Timeline */}
//                   <section>
//                     <SectionTitle
//                       icon={<Truck className="h-4 w-4" />}
//                       title={`Order Status History (${order.statusHistory.length})`}
//                     />

//                     <div className="mt-5">
//                       {order.statusHistory.length === 0 ? (
//                         <p className="text-sm text-slate-500">
//                           No order status updates available.
//                         </p>
//                       ) : (
//                         <div className="relative ml-2 space-y-6 border-l-2 border-slate-200 pl-6">
//                           {order.statusHistory.map((history) => (
//                             <div key={history.id} className="relative">
//                               <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-slate-700 ring-2 ring-slate-200" />

//                               <p className="font-semibold text-slate-900">
//                                 {formatStatus(history.status)}
//                               </p>

//                               {history.note && (
//                                 <p className="mt-1 text-sm leading-6 text-slate-600">
//                                   {history.note}
//                                 </p>
//                               )}

//                               <p className="mt-1 text-xs text-slate-400">
//                                 {formatDate(history.createdAt)}
//                               </p>
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   </section>

//                   {/* Additional Order Information */}
//                   {(order.notes || order.cancelledAt) && (
//                     <section className="rounded-xl border border-slate-200 p-4">
//                       <SectionTitle
//                         icon={<FileText className="h-4 w-4" />}
//                         title="Additional Information"
//                       />

//                       {order.notes && (
//                         <div className="mt-4">
//                           <p className="text-xs text-slate-400">Order Notes</p>
//                           <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
//                             {order.notes}
//                           </p>
//                         </div>
//                       )}

//                       {order.cancelledAt && (
//                         <div className="mt-4">
//                           <p className="text-xs text-slate-400">Cancelled At</p>
//                           <p className="mt-1 text-sm font-medium text-red-600">
//                             {formatDate(order.cancelledAt)}
//                           </p>
//                         </div>
//                       )}
//                     </section>
//                   )}

//                   <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-400">
//                     <span>Order ID: {order.id}</span>
//                     <span>Last updated: {formatDate(order.updatedAt)}</span>
//                   </div>
//                 </div>
//               </article>
//             ))
//           )}
//         </section>

//         {/* Service Requests */}
//         <section className="space-y-5">
//           <div>
//             <h2 className="text-xl font-bold text-slate-900">
//               My Service Requests
//             </h2>

//             <p className="mt-1 text-sm text-slate-500">
//               Track the progress of your requested services.
//             </p>
//           </div>

//           {serviceRequests.length === 0 ? (
//             <EmptyState
//               icon={<BriefcaseBusiness className="h-10 w-10" />}
//               title="No service requests"
//               description="Your service bookings and requests will appear here."
//             />
//           ) : (
//             serviceRequests.map((request) => (
//               <article
//                 key={request.id}
//                 className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
//               >
//                 <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//                   <div>
//                     <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                       Service Request
//                     </p>

//                     <h3 className="mt-1 text-lg font-bold text-slate-900">
//                       {request.serviceName}
//                     </h3>

//                     <p className="mt-1 break-all text-xs text-slate-400">
//                       Request ID: {request.id}
//                     </p>
//                   </div>

//                   <span
//                     className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${serviceStatusStyle(request.status)}`}
//                   >
//                     {formatStatus(request.status)}
//                   </span>
//                 </div>

//                 <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//                   <InfoItem label="Service Name" value={request.serviceName} />

//                   <InfoItem
//                     label="Current Service Price"
//                     value={
//                       request.service?.price != null
//                         ? currency(Number(request.service.price))
//                         : "Not available"
//                     }
//                   />

//                   <InfoItem
//                     label="Service Duration"
//                     value={request.service?.duration || "Not specified"}
//                   />

//                   <InfoItem
//                     label="Preferred Date"
//                     value={
//                       request.preferredDate
//                         ? formatDate(request.preferredDate)
//                         : "Not specified"
//                     }
//                   />

//                   <InfoItem
//                     label="Preferred Time"
//                     value={request.preferredTime}
//                   />

//                   <InfoItem
//                     label="Requested On"
//                     value={formatDate(request.createdAt)}
//                   />
//                 </div>

//                 {request.description && (
//                   <div className="mt-5 rounded-xl bg-slate-50 p-4">
//                     <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
//                       Your Request Details
//                     </p>
//                     <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
//                       {request.description}
//                     </p>
//                   </div>
//                 )}

//                 {request.adminNotes && (
//                   <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
//                     <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
//                       Update From Our Team
//                     </p>
//                     <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-blue-900">
//                       {request.adminNotes}
//                     </p>
//                   </div>
//                 )}

//                 <div className="mt-5 border-t border-slate-100 pt-4">
//                   <p className="text-xs text-slate-400">
//                     Last updated: {formatDate(request.updatedAt)}
//                   </p>
//                 </div>
//               </article>
//             ))
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }

// /* Reusable Components */

// function SummaryCard({
//   icon,
//   label,
//   value,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value: number;
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//       <div className="flex items-center gap-3">
//         <div className="rounded-xl bg-slate-100 p-3 text-slate-700">{icon}</div>
//         <p className="text-sm font-medium text-slate-500">{label}</p>
//       </div>

//       <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
//     </div>
//   );
// }

// function SectionTitle({
//   icon,
//   title,
// }: {
//   icon: React.ReactNode;
//   title: string;
// }) {
//   return (
//     <div className="flex items-center gap-2">
//       <div className="rounded-lg bg-slate-100 p-2 text-slate-600">{icon}</div>
//       <h4 className="font-bold text-slate-900">{title}</h4>
//     </div>
//   );
// }

// function PriceRow({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex items-center justify-between gap-4 text-sm">
//       <span className="text-slate-500">{label}</span>
//       <span className="font-medium text-slate-800">{value}</span>
//     </div>
//   );
// }

// function EmptyState({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
//       <div className="mx-auto flex justify-center text-slate-300">{icon}</div>

//       <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>

//       <p className="mt-2 text-sm text-slate-500">{description}</p>

//       <Link
//         href="/"
//         className="mt-5 inline-flex rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
//       >
//         Explore
//       </Link>
//     </div>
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
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

/* -------------------------------------------------------------------------- */
/* Config                                                                     */
/* -------------------------------------------------------------------------- */

const DASHBOARD_PATH = "/dashboard";
const ORDERS_PATH = "/orders";
const SHOP_PATH = "/our-store";
const SERVICES_PATH = "/"; // Route where customers request services
const TIME_ZONE = "Asia/Kolkata";

const orderDetailPath = (id: string) => `/dashboard/orders/${id}`;

const CARD = "rounded-2xl border border-slate-200 bg-white shadow-sm";

const DONE_STATUSES = ["DELIVERED", "COMPLETED"];
const STOPPED_STATUSES = ["CANCELLED", "REFUNDED", "REJECTED", "FAILED"];
const ACTIVE_SERVICE_STATUSES = ["PENDING", "CONFIRMED", "IN_PROGRESS"];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "In progress" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];
type FilterTab = { key: FilterKey; label: string; count: number };

type Tone = "success" | "info" | "warning" | "danger" | "neutral";

const TONE_CLASSES: Record<Tone, string> = {
  success: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  info: "bg-blue-50 text-blue-700 ring-blue-600/20",
  warning: "bg-amber-50 text-amber-700 ring-amber-600/20",
  danger: "bg-red-50 text-red-700 ring-red-600/20",
  neutral: "bg-slate-100 text-slate-700 ring-slate-500/20",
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

// The list only needs item fields it displays. Payments and status history
// are loaded on the detail page.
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
      className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${TONE_CLASSES[tone]}`}
    >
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
    <div>
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-slate-800">
        {value || "Not available"}
      </dd>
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
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
        {description}
      </p>

      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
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
      className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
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
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {tab.label}
            <span
              className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                isActive
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-600"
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
            className="h-12 w-12 rounded-xl border-2 border-white object-cover shadow-sm"
          />
        ) : (
          <div
            key={item.id}
            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white bg-slate-100 shadow-sm"
          >
            <Package className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
        ),
      )}

      {hiddenCount > 0 && (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white bg-slate-900 text-xs font-semibold text-white shadow-sm">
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
    <article className={`${CARD} overflow-hidden transition hover:shadow-md`}>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Order
          </p>
          <h3 className="mt-1 break-all font-mono text-base font-bold text-slate-900 sm:text-lg">
            {order.orderNumber}
          </h3>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDate(order.createdAt)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <StatusPill status={order.status} />
          <StatusPill status={order.paymentStatus} prefix="Payment" />
        </div>
      </div>

      <div className="flex items-center gap-4 border-t border-slate-100 px-5 py-4 sm:px-6">
        <ItemThumbs items={order.items} />

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            {order.items[0]?.productName ?? "No items"}
          </p>
          <p className="text-xs text-slate-500">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {isStopped ? (
        <div className="flex items-center gap-2 border-t border-red-100 bg-red-50 px-5 py-3 text-xs font-medium text-red-700 sm:px-6">
          <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {formatStatus(status)}
            {order.cancelledAt && ` on ${formatDate(order.cancelledAt)}`}
          </span>
        </div>
      ) : (
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <StageIcon
                className="h-4 w-4 text-emerald-600"
                aria-hidden="true"
              />
              {PROGRESS_STEPS[stage].label}
            </div>
            <span className="text-xs text-slate-400">
              Step {stage + 1} of {PROGRESS_STEPS.length}
            </span>
          </div>

          <div aria-hidden="true" className="mt-3 grid grid-cols-4 gap-1.5">
            {PROGRESS_STEPS.map((step, index) => (
              <span
                key={step.label}
                className={`h-1.5 rounded-full transition-colors ${
                  index <= stage ? "bg-emerald-500" : "bg-slate-200"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-xs text-slate-500">Total</p>
          <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-900">
            {money(order.totalAmount, order.currency)}
          </p>
        </div>

        <Link
          href={orderDetailPath(order.id)}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          View details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function ServiceCard({ request }: { request: ServiceRow }) {
  return (
    <article className={`${CARD} p-5 sm:p-6`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Service request
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            {request.serviceName}
          </h3>
          <p className="mt-1 break-all font-mono text-xs text-slate-400">
            {request.id}
          </p>
        </div>

        <StatusPill status={request.status} />
      </div>

      <dl className="mt-5 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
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
      </dl>

      {/* {request.description && (
        <div className="mt-4 rounded-xl border border-slate-100 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Your request
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
            {request.description}
          </p>
        </div>
      )} */}

      {request.adminNotes && (
        <div className="mt-4 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Update from our team
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-blue-900">
              {request.adminNotes}
            </p>
          </div>
        </div>
      )}

      <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-400">
        Requested {formatDate(request.createdAt)} · Updated{" "}
        {formatDate(request.updatedAt)}
      </p>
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
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Header */}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href={DASHBOARD_PATH}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to dashboard
            </Link>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              My orders &amp; services
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">
              Track your purchases, deliveries and service requests in one
              place.
            </p>
          </div>

          <Link
            href={SHOP_PATH}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
          >
            Shop now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        {/* Summary */}
        <section
          aria-label="Order summary"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className={`${CARD} p-5`}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <stat.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
              </div>
              <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Product orders */}
        <section aria-labelledby="orders-heading" className="space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="orders-heading"
                className="text-xl font-bold text-slate-900"
              >
                Product orders
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {orders.length} {orders.length === 1 ? "order" : "orders"} in
                total
              </p>
            </div>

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
              description="Try another filter to see your other orders."
              actionLabel="Show all orders"
              href={ORDERS_PATH}
            />
          ) : (
            <ul className="grid gap-4">
              {visibleOrders.map((order) => (
                <li key={order.id}>
                  <OrderCard order={order} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Service requests */}
        <section aria-labelledby="services-heading" className="space-y-5">
          <div>
            <h2
              id="services-heading"
              className="text-xl font-bold text-slate-900"
            >
              My service requests
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow the progress of the services you have requested.
            </p>
          </div>

          {serviceRequests.length === 0 ? (
            <EmptyState
              icon={BriefcaseBusiness}
              title="No service requests"
              description="Your service bookings and requests will appear here."
              actionLabel="Browse services"
              href={SERVICES_PATH}
            />
          ) : (
            <ul className="grid gap-4">
              {serviceRequests.map((request) => (
                <li key={request.id}>
                  <ServiceCard request={request} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
