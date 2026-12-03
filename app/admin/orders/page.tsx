// import Link from "next/link";
// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";

// function formatMoney(
//   amount: number | { toString(): string },
//   currency = "INR",
// ) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency,
//   }).format(Number(amount));
// }

// function formatDate(date: Date) {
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
//     orderBy: { createdAt: "desc" },
//     select: {
//       id: true,
//       orderNumber: true,
//       customerName: true,
//       customerEmail: true,
//       customerPhone: true,
//       status: true,
//       paymentStatus: true,
//       paymentMethod: true,
//       currency: true,
//       totalAmount: true,
//       createdAt: true,
//       items: {
//         select: {
//           id: true,
//           quantity: true,
//         },
//       },
//     },
//   });

//   const totalOrders = orders.length;

//   const paidOrders = orders.filter((order) => order.paymentStatus === "PAID");

//   const pendingOrders = orders.filter(
//     (order) => order.paymentStatus === "PENDING",
//   );

//   const failedOrders = orders.filter(
//     (order) => order.paymentStatus === "FAILED",
//   );

//   const totalRevenue = paidOrders.reduce(
//     (total, order) => total + Number(order.totalAmount),
//     0,
//   );

//   const totalProducts = orders.reduce(
//     (total, order) =>
//       total + order.items.reduce((sum, item) => sum + item.quantity, 0),
//     0,
//   );

//   return (
//     <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">
//             Orders Management
//           </h1>
//           <p className="mt-1 text-sm text-gray-500">
//             Monitor orders, payments, and customer purchases.
//           </p>
//         </div>

//         <div className="rounded-lg border bg-white px-4 py-2 text-sm text-gray-600">
//           {totalOrders} Total Orders
//         </div>
//       </div>

//       {/* Dashboard */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
//         <SummaryCard title="Total Orders" value={totalOrders} />

//         <SummaryCard
//           title="Paid Orders"
//           value={paidOrders.length}
//           description="Successfully paid"
//         />

//         <SummaryCard
//           title="Pending Payments"
//           value={pendingOrders.length}
//           description="Awaiting payment"
//         />

//         <SummaryCard
//           title="Failed Payments"
//           value={failedOrders.length}
//           description="Unsuccessful payments"
//         />

//         <SummaryCard
//           title="Paid Revenue"
//           value={formatMoney(totalRevenue)}
//           description="Paid orders only"
//         />
//       </div>

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <SummaryCard
//           title="Products Ordered"
//           value={totalProducts}
//           description="Total item quantities"
//         />

//         <SummaryCard
//           title="Average Order Value"
//           value={formatMoney(
//             paidOrders.length ? totalRevenue / paidOrders.length : 0,
//           )}
//           description="Based on paid orders"
//         />
//       </div>

//       {/* Orders table */}
//       <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
//         <div className="border-b border-gray-100 px-5 py-4">
//           <h2 className="font-semibold text-gray-900">All Orders</h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Select an order to view its complete details.
//           </p>
//         </div>

//         {orders.length === 0 ? (
//           <div className="p-12 text-center">
//             <p className="font-semibold text-gray-700">No orders found</p>
//             <p className="mt-1 text-sm text-gray-400">
//               Customer orders will appear here.
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[900px] text-left text-sm">
//               <thead className="bg-gray-50 text-xs uppercase text-gray-500">
//                 <tr>
//                   <th className="px-5 py-4">Order</th>
//                   <th className="px-5 py-4">Customer</th>
//                   <th className="px-5 py-4">Items</th>
//                   <th className="px-5 py-4">Total</th>
//                   <th className="px-5 py-4">Payment</th>
//                   <th className="px-5 py-4">Order Status</th>
//                   <th className="px-5 py-4">Date</th>
//                   <th className="px-5 py-4">Details</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-gray-100">
//                 {orders.map((order) => (
//                   <tr key={order.id} className="hover:bg-gray-50">
//                     <td className="px-5 py-4">
//                       <p className="font-semibold text-gray-900">
//                         {order.orderNumber}
//                       </p>
//                       <p className="mt-1 text-xs text-gray-400">{order.id}</p>
//                     </td>

//                     <td className="px-5 py-4">
//                       <p className="font-medium text-gray-900">
//                         {order.customerName}
//                       </p>
//                       <p className="mt-1 text-xs text-gray-500">
//                         {order.customerEmail}
//                       </p>
//                       <p className="mt-1 text-xs text-gray-500">
//                         {order.customerPhone}
//                       </p>
//                     </td>

//                     <td className="px-5 py-4">
//                       {order.items.reduce(
//                         (sum, item) => sum + item.quantity,
//                         0,
//                       )}
//                     </td>

//                     <td className="px-5 py-4 font-semibold text-gray-900">
//                       {formatMoney(order.totalAmount, order.currency)}
//                     </td>

//                     <td className="px-5 py-4">
//                       <StatusBadge status={order.paymentStatus} />
//                       {/* <p className="mt-1 text-xs text-gray-500">
//                         {order.paymentMethod?.replaceAll("_", " ") ?? "—"}
//                       </p> */}
//                     </td>

//                     <td className="px-5 py-4">
//                       <StatusBadge status={order.status} />
//                     </td>

//                     <td className="px-5 py-4 text-gray-600">
//                       {formatDate(order.createdAt)}
//                     </td>

//                     <td className="px-5 py-4">
//                       <Link
//                         href={`/admin/orders/${encodeURIComponent(order.orderNumber)}`}
//                         className="inline-flex items-center rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:border-gray-400 hover:bg-gray-50"
//                       >
//                         View Details
//                       </Link>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

import Link from "next/link";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  IndianRupee,
  Package,
  PackageCheck,
  Receipt,
  ShoppingBag,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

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

function formatDate(date: Date) {
  return dateFormatter.format(date);
}

const statusColors: Record<string, string> = {
  PAID: "border-green-500/25 bg-green-500/10 text-green-700 dark:text-green-400",
  CONFIRMED:
    "border-green-500/25 bg-green-500/10 text-green-700 dark:text-green-400",
  PROCESSING:
    "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-400",
  PENDING:
    "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  FAILED: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-400",
  CANCELLED:
    "border-gray-500/25 bg-gray-500/10 text-gray-600 dark:text-gray-400",
  REFUNDED:
    "border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-400",
  PARTIALLY_REFUNDED:
    "border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-400",
  SHIPPED:
    "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-400",
  DELIVERED:
    "border-green-500/25 bg-green-500/10 text-green-700 dark:text-green-400",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        statusColors[status] ??
        "border-gray-500/25 bg-gray-500/10 text-gray-600 dark:text-gray-400"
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
  icon: Icon,
  color,
}: {
  title: string;
  value: string | number;
  description?: string;
  icon: typeof ShoppingBag;
  color: "maroon" | "green" | "amber" | "red" | "purple" | "blue" | "gold";
}) {
  const styles = {
    maroon: {
      icon: "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]",
      bar: "bg-[#a80707] dark:bg-[#f2b84b]",
    },
    green: {
      icon: "bg-green-500/10 text-green-600 dark:text-green-400",
      bar: "bg-green-500",
    },
    amber: {
      icon: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      bar: "bg-amber-500",
    },
    red: {
      icon: "bg-red-500/10 text-red-600 dark:text-red-400",
      bar: "bg-red-500",
    },
    purple: {
      icon: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      bar: "bg-purple-500",
    },
    blue: {
      icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      bar: "bg-blue-500",
    },
    gold: {
      icon: "bg-[#c89222]/15 text-[#a87512] dark:text-[#f2b84b]",
      bar: "bg-[#c89222]",
    },
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#e8d8b9] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#917969] dark:text-[#c7a99b]">
            {title}
          </p>

          <p className="mt-3 break-words text-2xl font-bold tracking-tight text-[#5c201d] dark:text-[#fff4df]">
            {value}
          </p>

          {description && (
            <p className="mt-1 text-xs text-[#a58d7b] dark:text-[#bda394]">
              {description}
            </p>
          )}
        </div>

        <div className={`shrink-0 rounded-xl p-3 ${styles[color].icon}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 h-1 w-full ${styles[color].bar}`}
      />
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

  const averageOrderValue = paidOrders.length
    ? totalRevenue / paidOrders.length
    : 0;

  return (
    <main className="min-h-screen space-y-7 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#fff4df] md:p-7">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5c1717] via-[#811d1d] to-[#a80707] p-6 text-white shadow-lg shadow-[#5c201d]/10 md:p-8">
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 right-40 h-52 w-52 rounded-full bg-[#e9a83b]/15 blur-2xl" />

        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full border border-[#f5c76b]/30 bg-[#f5c76b]/15 p-2">
              <ShoppingBag className="h-4 w-4 text-[#f5c76b]" />
            </span>

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5d28c]">
              Store Management
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Orders Management
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
                Manage customer orders, track payment activity, monitor revenue,
                and review purchase details.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="rounded-lg bg-[#f5c76b]/20 p-2">
                <Receipt className="h-5 w-5 text-[#f5c76b]" />
              </div>

              <div>
                <p className="text-lg font-bold">
                  {totalOrders.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-white/65">Total orders</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <SummaryCard
          title="Total Orders"
          value={totalOrders}
          description="All recorded orders"
          icon={ShoppingBag}
          color="maroon"
        />

        <SummaryCard
          title="Paid Orders"
          value={paidOrders.length}
          description="Successfully paid"
          icon={CheckCircle2}
          color="green"
        />

        <SummaryCard
          title="Pending Payments"
          value={pendingOrders.length}
          description="Awaiting payment"
          icon={Clock3}
          color="amber"
        />

        <SummaryCard
          title="Failed Payments"
          value={failedOrders.length}
          description="Unsuccessful payments"
          icon={XCircle}
          color="red"
        />

        <SummaryCard
          title="Paid Revenue"
          value={formatMoney(totalRevenue)}
          description="Paid orders only"
          icon={IndianRupee}
          color="purple"
        />
      </section>

      {/* Secondary statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SummaryCard
          title="Products Ordered"
          value={totalProducts}
          description="Total item quantities across all orders"
          icon={Package}
          color="blue"
        />

        <SummaryCard
          title="Average Order Value"
          value={formatMoney(averageOrderValue)}
          description="Based on paid orders"
          icon={TrendingUp}
          color="gold"
        />
      </section>

      {/* Orders table */}
      <section className="overflow-hidden rounded-2xl border border-[#e8d8b9] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#eadcc5] p-5 dark:border-[#57302b] sm:flex-row sm:items-center">
          <div>
            <h2 className="flex items-center gap-2 font-semibold">
              <Receipt className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
              All Orders
            </h2>

            <p className="mt-1 text-xs text-[#917969] dark:text-[#bda394]">
              Select an order to view its complete details.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg bg-[#faf3e5] px-3 py-2 text-xs font-medium text-[#856b5e] dark:bg-[#1b0909] dark:text-[#c7a99b] sm:self-auto">
            <PackageCheck className="h-4 w-4 text-[#c89222]" />
            {totalOrders} records
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="rounded-2xl bg-[#a80707]/10 p-5 dark:bg-[#f2b84b]/10">
              <ShoppingBag className="h-9 w-9 text-[#a80707] dark:text-[#f2b84b]" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-[#5c201d] dark:text-[#fff4df]">
              No orders found
            </h3>

            <p className="mt-2 max-w-sm text-sm text-[#917969] dark:text-[#bda394]">
              Customer orders will appear here when customers complete purchases
              from your store.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1150px] text-left text-sm">
              <thead>
                <tr className="bg-[#faf6ed] text-[11px] uppercase tracking-wider text-[#856b5e] dark:bg-[#1b0909] dark:text-[#c7a99b]">
                  <th className="px-5 py-4 font-semibold">Order</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Items</th>
                  <th className="px-5 py-4 font-semibold">Total</th>
                  <th className="px-5 py-4 font-semibold">Payment</th>
                  <th className="px-5 py-4 font-semibold">Order Status</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Details
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f0e5d3] dark:divide-[#57302b]">
                {orders.map((order) => {
                  const itemCount = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0,
                  );

                  return (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-[#fdf9f1] dark:hover:bg-[#351614]"
                    >
                      {/* Order */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                            <Receipt className="h-5 w-5" />
                          </div>

                          <div className="min-w-0">
                            <p className="font-semibold text-[#5c201d] dark:text-[#fff4df]">
                              {order.orderNumber}
                            </p>
                            <p
                              className="mt-1 max-w-[150px] truncate font-mono text-[10px] text-[#a58d7b] dark:text-[#bda394]"
                              title={order.id}
                            >
                              ID: {order.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Customer */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#c89222]/15 text-xs font-bold text-[#a87512] dark:text-[#f2b84b]">
                            {order.customerName.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="font-semibold text-[#5c201d] dark:text-[#fff4df]">
                              {order.customerName}
                            </p>
                            <p className="mt-1 max-w-[190px] truncate text-xs text-[#917969] dark:text-[#bda394]">
                              {order.customerEmail}
                            </p>
                            <p className="mt-1 text-xs text-[#a58d7b] dark:text-[#bda394]">
                              {order.customerPhone}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Items */}
                      <td className="px-5 py-4">
                        <div className="inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
                          <Package className="h-3.5 w-3.5" />
                          {itemCount}
                        </div>
                      </td>

                      {/* Total */}
                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap font-bold text-[#5c201d] dark:text-[#fff4df]">
                          {formatMoney(order.totalAmount, order.currency)}
                        </p>
                        <p className="mt-1 text-[10px] text-[#a58d7b] dark:text-[#bda394]">
                          Order amount
                        </p>
                      </td>

                      {/* Payment */}
                      <td className="px-5 py-4">
                        <div className="space-y-2">
                          <StatusBadge status={order.paymentStatus} />
                          {order.paymentMethod && (
                            <p className="flex items-center gap-1.5 text-[10px] text-[#917969] dark:text-[#bda394]">
                              <CreditCard className="h-3 w-3" />
                              {order.paymentMethod.replaceAll("_", " ")}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Order Status */}
                      <td className="px-5 py-4">
                        <StatusBadge status={order.status} />
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-xs text-[#856b5e] dark:text-[#c7a99b]">
                          <CalendarDays className="h-4 w-4 text-[#c89222]" />
                          {formatDate(order.createdAt)}
                        </div>
                      </td>

                      {/* Details */}
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/admin/orders/${encodeURIComponent(order.orderNumber)}`}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#e8d8b9] bg-[#faf6ed] px-3 py-2 text-xs font-semibold text-[#811d1d] transition hover:border-[#a80707] hover:bg-[#a80707] hover:text-white dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#f2b84b] dark:hover:border-[#f2b84b] dark:hover:bg-[#f2b84b] dark:hover:text-[#35100d]"
                        >
                          View Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {orders.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-[#eadcc5] bg-[#faf6ed] px-5 py-3 text-xs text-[#917969] dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#bda394] sm:flex-row sm:items-center sm:justify-between">
            <span>Showing {orders.length} orders</span>

            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#c89222]" />
              Customer order records
            </span>
          </div>
        )}
      </section>
    </main>
  );
}
