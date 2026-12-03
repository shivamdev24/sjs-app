// // components/data-table.tsx

// "use client";

// import Link from "next/link";

// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// interface OrderRow {
//   id: string;
//   orderNumber: string;
//   customerName: string;
//   totalAmount: number;
//   currency: string;
//   status: string;
//   paymentStatus: string;
//   createdAt: string;
// }

// interface DataTableProps {
//   data: OrderRow[];
// }

// function formatCurrency(amount: number, currency: string) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency,
//     maximumFractionDigits: 2,
//   }).format(amount);
// }

// function formatDate(date: string) {
//   return new Date(date).toLocaleDateString("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// export function DataTable({ data }: DataTableProps) {
//   return (
//     <Card>
//       <CardHeader className="flex flex-row items-center justify-between">
//         <CardTitle>Recent Orders</CardTitle>

//         <Link
//           href="/admin/orders"
//           className="text-sm text-primary hover:underline"
//         >
//           View all orders
//         </Link>
//       </CardHeader>

//       <CardContent>
//         <div className="overflow-x-auto">
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Order</TableHead>
//                 <TableHead>Customer</TableHead>
//                 <TableHead>Amount</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Payment</TableHead>
//                 <TableHead>Date</TableHead>
//               </TableRow>
//             </TableHeader>

//             <TableBody>
//               {data.length > 0 ? (
//                 data.map((order) => (
//                   <TableRow key={order.id}>
//                     <TableCell>
//                       <Link
//                         href={`/admin/orders/${order.orderNumber}`}
//                         className="font-medium hover:underline"
//                       >
//                         {order.orderNumber}
//                       </Link>
//                     </TableCell>

//                     <TableCell>{order.customerName}</TableCell>

//                     <TableCell className="font-medium">
//                       {formatCurrency(order.totalAmount, order.currency)}
//                     </TableCell>

//                     <TableCell>
//                       <Badge variant="outline">
//                         {order.status.replaceAll("_", " ")}
//                       </Badge>
//                     </TableCell>

//                     <TableCell>
//                       <Badge
//                         variant={
//                           order.paymentStatus === "PAID"
//                             ? "default"
//                             : "secondary"
//                         }
//                       >
//                         {order.paymentStatus.replaceAll("_", " ")}
//                       </Badge>
//                     </TableCell>

//                     <TableCell className="text-muted-foreground">
//                       {formatDate(order.createdAt)}
//                     </TableCell>
//                   </TableRow>
//                 ))
//               ) : (
//                 <TableRow>
//                   <TableCell
//                     colSpan={6}
//                     className="h-24 text-center text-muted-foreground"
//                   >
//                     No orders found.
//                   </TableCell>
//                 </TableRow>
//               )}
//             </TableBody>
//           </Table>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CreditCard,
  Package,
  ShoppingBag,
  UserRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface OrderRow {
  id: string;
  orderNumber: string;
  customerName: string;
  totalAmount: number;
  currency: string;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

interface DataTableProps {
  data: OrderRow[];
}

function formatCurrency(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("en-IN")}`;
  }
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}

function formatStatus(status: string) {
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "U"
  );
}

function getStatusStyle(status: string) {
  const value = status.toUpperCase();

  if (["COMPLETED", "DELIVERED", "ACTIVE", "SUCCESS"].includes(value)) {
    return {
      className:
        "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      dot: "bg-emerald-500",
    };
  }

  if (["PENDING", "PROCESSING", "CONFIRMED"].includes(value)) {
    return {
      className:
        "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
      dot: "bg-amber-500",
    };
  }

  if (["CANCELLED", "FAILED", "REJECTED", "INACTIVE"].includes(value)) {
    return {
      className:
        "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400",
      dot: "bg-red-500",
    };
  }

  if (["REFUNDED", "PARTIALLY_REFUNDED"].includes(value)) {
    return {
      className:
        "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400",
      dot: "bg-violet-500",
    };
  }

  if (["PAID"].includes(value)) {
    return {
      className:
        "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      dot: "bg-emerald-500",
    };
  }

  return {
    className: "border-border bg-muted/60 text-muted-foreground",
    dot: "bg-muted-foreground",
  };
}

function StatusBadge({ status }: { status: string }) {
  const style = getStatusStyle(status);

  return (
    <Badge
      variant="outline"
      className={`gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${style.className}`}
    >
      <span className={`size-1.5 rounded-full ${style.dot}`} />
      {formatStatus(status)}
    </Badge>
  );
}

function CustomerAvatar({ name }: { name: string }) {
  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[var(--chart-2)]/20 bg-gradient-to-br from-[var(--chart-2)]/20 via-[var(--chart-3)]/15 to-[var(--chart-1)]/10 text-xs font-bold text-foreground">
      {getInitials(name)}
    </div>
  );
}

export function DataTable({ data }: DataTableProps) {
  const paidOrders = data.filter(
    (order) => order.paymentStatus.toUpperCase() === "PAID",
  ).length;

  const pendingOrders = data.filter((order) =>
    ["PENDING", "PROCESSING"].includes(order.status.toUpperCase()),
  ).length;

  return (
    <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
      <CardHeader className="gap-4 border-b border-border/60 bg-gradient-to-r from-[var(--chart-1)]/[0.04] via-transparent to-[var(--chart-2)]/[0.08] px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--chart-1)]/10 text-[var(--chart-1)]">
              <ShoppingBag className="size-5" />
            </div>

            <div className="space-y-1">
              <CardTitle className="text-lg font-bold tracking-tight">
                Recent Orders
              </CardTitle>
              <CardDescription>
                Track your latest customer orders and payments
              </CardDescription>
            </div>
          </div>

          <Link
            href="/admin/orders"
            className="group inline-flex w-fit items-center gap-2 rounded-lg border border-[var(--chart-1)]/20 bg-[var(--chart-1)]/5 px-3.5 py-2 text-sm font-semibold text-[var(--chart-1)] transition-all hover:border-[var(--chart-1)]/40 hover:bg-[var(--chart-1)]/10"
          >
            View all orders
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/70 px-3 py-2">
            <Package className="size-3.5 text-[var(--chart-1)]" />
            <span className="text-xs text-muted-foreground">Total orders</span>
            <span className="text-sm font-bold tabular-nums">
              {data.length}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
            <CreditCard className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs text-muted-foreground">Paid</span>
            <span className="text-sm font-bold tabular-nums">{paidOrders}</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2">
            <CalendarDays className="size-3.5 text-amber-600 dark:text-amber-400" />
            <span className="text-xs text-muted-foreground">Pending</span>
            <span className="text-sm font-bold tabular-nums">
              {pendingOrders}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border/70 bg-muted/40 hover:bg-muted/40">
                <TableHead className="h-11 pl-5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:pl-6">
                  Order Details
                </TableHead>
                <TableHead className="h-11 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Customer
                </TableHead>
                <TableHead className="h-11 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Amount
                </TableHead>
                <TableHead className="h-11 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Order Status
                </TableHead>
                <TableHead className="h-11 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Payment
                </TableHead>
                <TableHead className="h-11 pr-5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:pr-6">
                  Date
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data.length > 0 ? (
                data.map((order) => (
                  <TableRow
                    key={order.id}
                    className="group border-b border-border/50 transition-colors hover:bg-[var(--chart-2)]/[0.06]"
                  >
                    <TableCell className="py-4 pl-5 sm:pl-6">
                      <div className="flex flex-col gap-1">
                        <Link
                          href={`/admin/orders/${encodeURIComponent(order.orderNumber)}`}
                          className="w-fit text-sm font-bold text-foreground transition-colors hover:text-[var(--chart-1)]"
                        >
                          Order ID: {order.orderNumber}
                        </Link>
                        <span className="text-[11px] text-muted-foreground">
                          userID: {order.id}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="py-4">
                      <div className="flex items-center gap-2.5">
                        <CustomerAvatar name={order.customerName} />
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="max-w-[150px] truncate text-sm font-semibold text-foreground">
                            {order.customerName || "Unknown customer"}
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            Customer
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="py-4">
                      <span className="whitespace-nowrap text-sm font-bold tabular-nums text-foreground">
                        {formatCurrency(order.totalAmount, order.currency)}
                      </span>
                    </TableCell>

                    <TableCell className="py-4">
                      <StatusBadge status={order.status} />
                    </TableCell>

                    <TableCell className="py-4">
                      <StatusBadge status={order.paymentStatus} />
                    </TableCell>

                    <TableCell className="py-4 pr-5 sm:pr-6">
                      <div className="flex items-center gap-2 whitespace-nowrap text-xs text-muted-foreground">
                        <CalendarDays className="size-3.5 text-[var(--chart-2)]" />
                        {formatDate(order.createdAt)}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-64">
                    <div className="flex flex-col items-center justify-center gap-3 text-center">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--chart-2)]/10 text-[var(--chart-1)]">
                        <ShoppingBag className="size-6" />
                      </div>

                      <div className="space-y-1">
                        <p className="font-semibold text-foreground">
                          No orders yet
                        </p>
                        <p className="text-xs text-muted-foreground">
                          New customer orders will appear here.
                        </p>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {data.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-border/60 bg-muted/20 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {data.length}
              </span>{" "}
              recent {data.length === 1 ? "order" : "orders"}
            </p>

            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--chart-1)] hover:underline"
            >
              Manage orders
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
