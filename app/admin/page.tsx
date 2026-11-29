// import { ChartAreaInteractive } from "@/components/chart-area-interactive";
// import { DataTable } from "@/components/data-table";
// import { SectionCards } from "@/components/section-cards";

// import data from "./data.json";

// type DataRow = {
//   id: number;
//   header: string;
//   type: string;
//   status: string;
//   target: string;
//   limit: string;
//   reviewer: string;
// };

// const tableData: DataRow[] = data;

// export default function Page() {
//   return (
//     <div>
//       <div className="flex flex-1 flex-col">
//         <div className="@container/main flex flex-1 flex-col gap-2">
//           <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
//             <SectionCards />
//             <div className="px-4 lg:px-6">
//               <ChartAreaInteractive />
//             </div>
//             <DataTable data={tableData} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// app/admin/page.tsx

import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import prisma from "@/lib/prisma";

import { SectionCards } from "@/components/section-cards";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";

function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function getMonthLabel(date: Date) {
  return date.toLocaleDateString("en-IN", {
    month: "short",
    year: "2-digit",
  });
}

export default async function AdminDashboardPage() {
  await requireBannerAdmin();

  const now = new Date();
  const sixMonthsAgo = new Date(now);
  sixMonthsAgo.setMonth(now.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const [
    totalUsers,
    activeUsers,
    totalOrders,
    paidOrders,
    activeProfiles,
    pendingServiceRequests,
    pendingWhatsAppRequests,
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
    }),

    prisma.matrimonialProfile.count({
      where: { status: "ACTIVE" },
    }),

    prisma.serviceRequest.count({
      where: { status: "PENDING" },
    }),

    prisma.whatsAppRequest.count({
      where: { status: "PENDING" },
    }),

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

  const chartMap = new Map<
    string,
    { month: string; revenue: number; orders: number }
  >();

  for (let i = 0; i < 6; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);

    chartMap.set(getMonthKey(date), {
      month: getMonthLabel(date),
      revenue: 0,
      orders: 0,
    });
  }

  for (const order of recentPaidOrders) {
    const key = getMonthKey(order.createdAt);
    const entry = chartMap.get(key);

    if (entry) {
      entry.revenue += Number(order.totalAmount);
      entry.orders += 1;
    }
  }

  const chartData = Array.from(chartMap.values());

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

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <SectionCards
            totalRevenue={Number(paidOrders._sum.totalAmount ?? 0)}
            totalOrders={totalOrders}
            totalUsers={totalUsers}
            activeUsers={activeUsers}
            activeProfiles={activeProfiles}
            pendingServiceRequests={pendingServiceRequests}
            pendingWhatsAppRequests={pendingWhatsAppRequests}
          />

          <div className="px-4 lg:px-6">
            <ChartAreaInteractive data={chartData} />
          </div>

          <div className="px-4 lg:px-6">
            <DataTable data={tableData} />
          </div>
        </div>
      </div>
    </div>
  );
}
