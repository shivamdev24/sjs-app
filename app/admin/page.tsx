// import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
// import prisma from "@/lib/prisma";

// import { SectionCards } from "@/components/section-cards";
// import { ChartAreaInteractive } from "@/components/chart-area-interactive";
// import { DataTable } from "@/components/data-table";

// function getMonthKey(date: Date) {
//   return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
// }

// function getMonthLabel(date: Date) {
//   return date.toLocaleDateString("en-IN", {
//     month: "short",
//     year: "2-digit",
//   });
// }

// export default async function AdminDashboardPage() {
//   await requireBannerAdmin();

//   const now = new Date();
//   const sixMonthsAgo = new Date(now);
//   sixMonthsAgo.setMonth(now.getMonth() - 5);
//   sixMonthsAgo.setDate(1);
//   sixMonthsAgo.setHours(0, 0, 0, 0);

//   const [
//     totalUsers,
//     activeUsers,
//     totalOrders,
//     paidOrders,
//     activeProfiles,
//     pendingServiceRequests,
//     pendingWhatsAppRequests,
//     recentOrders,
//     recentPaidOrders,
//   ] = await Promise.all([
//     prisma.user.count(),

//     prisma.user.count({
//       where: { isActive: true },
//     }),

//     prisma.order.count(),

//     prisma.order.aggregate({
//       where: { paymentStatus: "PAID" },
//       _sum: { totalAmount: true },
//       _count: true,
//     }),

//     prisma.matrimonialProfile.count({
//       where: { status: "ACTIVE" },
//     }),

//     prisma.serviceRequest.count({
//       where: { status: "PENDING" },
//     }),

//     prisma.whatsAppRequest.count({
//       where: { status: "PENDING" },
//     }),

//     prisma.order.findMany({
//       take: 10,
//       orderBy: { createdAt: "desc" },
//       select: {
//         id: true,
//         orderNumber: true,
//         customerName: true,
//         totalAmount: true,
//         currency: true,
//         status: true,
//         paymentStatus: true,
//         createdAt: true,
//       },
//     }),

//     prisma.order.findMany({
//       where: {
//         paymentStatus: "PAID",
//         createdAt: { gte: sixMonthsAgo },
//       },
//       select: {
//         totalAmount: true,
//         createdAt: true,
//       },
//       orderBy: { createdAt: "asc" },
//     }),
//   ]);

//   const chartMap = new Map<
//     string,
//     { month: string; revenue: number; orders: number }
//   >();

//   for (let i = 0; i < 6; i++) {
//     const date = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);

//     chartMap.set(getMonthKey(date), {
//       month: getMonthLabel(date),
//       revenue: 0,
//       orders: 0,
//     });
//   }

//   for (const order of recentPaidOrders) {
//     const key = getMonthKey(order.createdAt);
//     const entry = chartMap.get(key);

//     if (entry) {
//       entry.revenue += Number(order.totalAmount);
//       entry.orders += 1;
//     }
//   }

//   const chartData = Array.from(chartMap.values());

//   const tableData = recentOrders.map((order) => ({
//     id: order.id,
//     orderNumber: order.orderNumber,
//     customerName: order.customerName,
//     totalAmount: Number(order.totalAmount),
//     currency: order.currency,
//     status: order.status,
//     paymentStatus: order.paymentStatus,
//     createdAt: order.createdAt.toISOString(),
//   }));

//   return (
//     <div className="flex flex-1 flex-col">
//       <div className="@container/main flex flex-1 flex-col gap-2">
//         <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
//           <SectionCards
//             totalRevenue={Number(paidOrders._sum.totalAmount ?? 0)}
//             totalOrders={totalOrders}
//             totalUsers={totalUsers}
//             activeUsers={activeUsers}
//             activeProfiles={activeProfiles}
//             pendingServiceRequests={pendingServiceRequests}
//             pendingWhatsAppRequests={pendingWhatsAppRequests}
//           />

//           <div className="px-4 lg:px-6">
//             <ChartAreaInteractive data={chartData} />
//           </div>

//           <div className="px-4 lg:px-6">
//             <DataTable data={tableData} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import prisma from "@/lib/prisma";

import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";

import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  CreditCard,
  ShoppingBag,
  Users,
} from "lucide-react";

function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function getMonthLabel(date: Date) {
  return date.toLocaleDateString("en-IN", {
    month: "short",
    year: "2-digit",
  });
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

import { Clock, XCircle } from "lucide-react";

type MetricTone =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "emerald"
  | "pink"
  | "violet";

const metricColors: Record<MetricTone, string> = {
  success: "text-green-600 bg-green-500/10 border-green-500/20",
  warning: "text-amber-600 bg-amber-500/10 border-amber-500/20",
  danger: "text-red-600 bg-red-500/10 border-red-500/20",
  info: "text-blue-600 bg-blue-500/10 border-blue-500/20",
  emerald: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
  pink: "text-pink-600 bg-pink-500/10 border-pink-500/20",
  violet: "text-violet-600 bg-violet-500/10 border-violet-500/20",
};

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  tone = "info",
}: {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  tone?: MetricTone;
}) {
  return (
    <div className="group rounded-2xl border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>

        <div
          className={`flex size-10 items-center justify-center rounded-xl border ${metricColors[tone]}`}
        >
          <Icon className="size-5" />
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-2xl font-bold tracking-tight tabular-nums">
          {value}
        </h3>

        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export default async function AdminDashboardPage() {
  await requireBannerAdmin();

  const now = new Date();

  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [
    totalUsers,
    activeUsers,
    totalOrders,
    paidOrders,
    pendingOrders,
    cancelledOrders,
    activeProfiles,
    totalProfiles,
    pendingServiceRequests,
    totalServiceRequests,
    completedServiceRequests,
    pendingWhatsAppRequests,
    totalWhatsAppRequests,
    recentOrders,
    recentPaidOrders,
  ] = await Promise.all([
    prisma.user.count(),

    prisma.user.count({
      where: { isActive: true },
    }),

    prisma.order.count(),

    prisma.order.aggregate({
      where: { paymentStatus: "PAID" },
      _sum: { totalAmount: true },
      _count: true,
      _avg: { totalAmount: true },
    }),

    prisma.order.count({
      where: { paymentStatus: "PENDING" },
    }),

    prisma.order.count({
      where: { status: "CANCELLED" },
    }),

    prisma.matrimonialProfile.count({
      where: { status: "ACTIVE" },
    }),

    prisma.matrimonialProfile.count(),

    prisma.serviceRequest.count({
      where: { status: "PENDING" },
    }),

    prisma.serviceRequest.count(),

    prisma.serviceRequest.count({
      where: { status: "COMPLETED" },
    }),

    prisma.whatsAppRequest.count({
      where: { status: "PENDING" },
    }),

    prisma.whatsAppRequest.count(),

    prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        orderNumber: true,
        customerName: true,
        totalAmount: true,
        currency: true,
        status: true,
        paymentStatus: true,
        createdAt: true,
      },
    }),

    prisma.order.findMany({
      where: {
        paymentStatus: "PAID",
        createdAt: { gte: sixMonthsAgo },
      },
      select: {
        totalAmount: true,
        createdAt: true,
      },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  // Monthly analytics

  function getDateKey(date: Date) {
    return date.toISOString().slice(0, 10);
  }

  // Generate daily revenue data for the last six months.
  const dailyMap = new Map<
    string,
    { date: string; revenue: number; orders: number }
  >();

  const startDate = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1),
  );

  const endDate = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );

  for (
    const date = new Date(startDate);
    date <= endDate;
    date.setUTCDate(date.getUTCDate() + 1)
  ) {
    const key = getDateKey(date);

    dailyMap.set(key, {
      date: key,
      revenue: 0,
      orders: 0,
    });
  }

  // Add paid orders to their respective days.
  for (const order of recentPaidOrders) {
    const key = getDateKey(order.createdAt);
    const entry = dailyMap.get(key);

    if (entry) {
      entry.revenue += Number(order.totalAmount);
      entry.orders += 1;
    }
  }

  const chartData = Array.from(dailyMap.values());

  const totalRevenue = Number(paidOrders._sum.totalAmount ?? 0);

  const averageOrderValue = Number(paidOrders._avg.totalAmount ?? 0);

  const inactiveUsers = totalUsers - activeUsers;

  const conversionRate =
    totalOrders > 0
      ? ((paidOrders._count / totalOrders) * 100).toFixed(1)
      : "0.0";

  const tableData = recentOrders.map((order) => ({
    id: order.id,
    orderNumber: order.orderNumber,
    customerName: order.customerName,
    totalAmount: Number(order.totalAmount),
    currency: order.currency,
    status: order.status,
    paymentStatus: order.paymentStatus,
    createdAt: order.createdAt.toISOString(),
  }));

  console.log("datatable", tableData);

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-6 p-4 md:p-6">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Dashboard Overview
            </h1>

            <p className="text-sm text-muted-foreground">
              Monitor your business performance, sales and activities.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm">
            <Activity className="size-4 text-green-500" />

            <span className="text-muted-foreground">
              Live business overview
            </span>
          </div>
        </div>

        {/* Financial Analytics */}
        <section className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {/* <MetricCard
              title="Total Revenue"
              value={formatCurrency(totalRevenue)}
              description="Revenue from paid orders"
              icon={CreditCard}
              color="text-green-600"
            />

            <MetricCard
              title="Average Order Value"
              value={formatCurrency(averageOrderValue)}
              description="Average value of paid orders"
              icon={ShoppingBag}
              color="text-blue-600"
            />

            <MetricCard
              title="Paid Orders"
              value={paidOrders._count}
              description="Successfully paid orders"
              icon={BadgeCheck}
              color="text-emerald-600"
            />

            <MetricCard
              title="Payment Success"
              value={`${conversionRate}%`}
              description="Paid orders / all orders"
              icon={Activity}
              color="text-purple-600"
            /> */}

            {/* Financial */}
            <MetricCard
              title="Total Revenue"
              value={formatCurrency(totalRevenue)}
              description="Revenue from paid orders"
              icon={CreditCard}
              tone="emerald"
            />

            <MetricCard
              title="Average Order Value"
              value={formatCurrency(averageOrderValue)}
              description="Average value of paid orders"
              icon={ShoppingBag}
              tone="info"
            />

            <MetricCard
              title="Paid Orders"
              value={paidOrders._count}
              description="Successfully paid orders"
              icon={BadgeCheck}
              tone="success"
            />

            <MetricCard
              title="Payment Success"
              value={`${conversionRate}%`}
              description="Paid orders / all orders"
              icon={Activity}
              tone="success"
            />

            {/* Orders */}
            <MetricCard
              title="Total Orders"
              value={totalOrders}
              description="All orders received"
              icon={ShoppingBag}
              tone="info"
            />

            <MetricCard
              title="Pending Payments"
              value={pendingOrders}
              description="Orders awaiting payment"
              icon={Clock}
              tone="warning"
            />

            <MetricCard
              title="Cancelled Orders"
              value={cancelledOrders}
              description="Orders marked cancelled"
              icon={XCircle}
              tone="danger"
            />

            {/* Users */}
            <MetricCard
              title="Active Users"
              value={activeUsers}
              description="Currently active accounts"
              icon={Users}
              tone="success"
            />

            <MetricCard
              title="Inactive Users"
              value={inactiveUsers}
              description="Accounts not marked active"
              icon={Users}
              tone="danger"
            />

            {/* Matrimonial */}
            <MetricCard
              title="Active Matrimonial Profiles"
              value={activeProfiles}
              description={`${totalProfiles} total profiles`}
              icon={Users}
              tone="pink"
            />

            {/* Services */}
            <MetricCard
              title="Pending Services"
              value={pendingServiceRequests}
              description="Awaiting administrator action"
              icon={Clock}
              tone="warning"
            />

            <MetricCard
              title="Completed Services"
              value={completedServiceRequests}
              description="Successfully completed requests"
              icon={BadgeCheck}
              tone="success"
            />

            <MetricCard
              title="WhatsApp Requests"
              value={totalWhatsAppRequests}
              description={`${pendingWhatsAppRequests} pending requests`}
              icon={Activity}
              tone="success"
            />
          </div>
        </section>

        {/* Order Analytics */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Order Analytics</h2>

            <p className="text-sm text-muted-foreground">
              Overview of your order pipeline.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Total Orders"
              value={totalOrders}
              description="All orders received"
              icon={ShoppingBag}
            />

            <MetricCard
              title="Pending Payments"
              value={pendingOrders}
              description="Orders awaiting payment"
              icon={ArrowDownRight}
              tone="success"
            />

            <MetricCard
              title="Cancelled Orders"
              value={cancelledOrders}
              description="Orders marked cancelled"
              icon={ArrowDownRight}
              tone="danger"
            />

            <MetricCard
              title="Successful Payments"
              value={paidOrders._count}
              description="Completed payment transactions"
              icon={ArrowUpRight}
              tone="success"
            />
          </div>
        </section>

        {/* Users & Profiles */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Community Overview</h2>

            <p className="text-sm text-muted-foreground">
              User registrations and matrimonial platform activity.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Total Users"
              value={totalUsers}
              description="Registered platform users"
              icon={Users}
              tone="info"
            />

            <MetricCard
              title="Active Users"
              value={activeUsers}
              description="Currently active accounts"
              icon={BadgeCheck}
              tone="success"
            />

            <MetricCard
              title="Inactive Users"
              value={inactiveUsers}
              description="Accounts not marked active"
              icon={Users}
              tone="danger"
            />

            <MetricCard
              title="Active Matrimonial Profiles"
              value={activeProfiles}
              description={`${totalProfiles} total profiles`}
              icon={Users}
              tone="info"
            />
          </div>
        </section>

        {/* Services */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Service Operations</h2>

            <p className="text-sm text-muted-foreground">
              Track service requests and customer enquiries.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Total Service Requests"
              value={totalServiceRequests}
              description="All submitted requests"
              icon={Activity}
            />

            <MetricCard
              title="Pending Services"
              value={pendingServiceRequests}
              description="Awaiting administrator action"
              icon={ArrowDownRight}
              tone="warning"
            />

            <MetricCard
              title="Completed Services"
              value={completedServiceRequests}
              description="Successfully completed requests"
              icon={BadgeCheck}
              tone="success"
            />

            <MetricCard
              title="WhatsApp Requests"
              value={totalWhatsAppRequests}
              description={`${pendingWhatsAppRequests} pending requests`}
              icon={Activity}
              tone="success"
            />
          </div>
        </section>

        {/* Revenue Chart */}
        <section className="space-y-3">
          <div>
            <h2 className="text-lg font-semibold">
              Revenue & Sales Performance
            </h2>

            <p className="text-sm text-muted-foreground">
              Monthly paid revenue and order trends for the last six months.
            </p>
          </div>

          <ChartAreaInteractive data={chartData} />
        </section>

        {/* Recent Orders */}
        <section className="space-y-3">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Recent Orders</h2>

              <p className="text-sm text-muted-foreground">
                Latest customer transactions on your platform.
              </p>
            </div>

            <span className="text-xs text-muted-foreground">
              Showing latest 10 orders
            </span>
          </div>

          <DataTable data={tableData} />
        </section>
      </div>
    </div>
  );
}
