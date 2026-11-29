import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

export default async function MatrimonialSubscriptionsPage() {
  await requireMatrimonialStaff();

  const [subscriptions, total, active, expired, cancelled, paid, pending] =
    await Promise.all([
      prisma.matrimonialSubscription.findMany({
        include: {
          user: {
            select: {
              id: true,
              username: true,
              email: true,
            },
          },
          payments: {
            orderBy: { createdAt: "desc" },
            take: 1,
            select: {
              id: true,
              amount: true,
              currency: true,
              status: true,
              gateway: true,
              transactionId: true,
              gatewayOrderId: true,
              createdAt: true,
              paidAt: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),

      prisma.matrimonialSubscription.count(),
      prisma.matrimonialSubscription.count({ where: { status: "ACTIVE" } }),
      prisma.matrimonialSubscription.count({ where: { status: "EXPIRED" } }),
      prisma.matrimonialSubscription.count({ where: { status: "CANCELLED" } }),
      prisma.matrimonialSubscription.count({
        where: { paymentStatus: "PAID" },
      }),
      prisma.matrimonialSubscription.count({
        where: { paymentStatus: "PENDING" },
      }),
    ]);

  return (
    <main className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Matrimonial Subscriptions</h1>
        <p className="text-muted-foreground">
          Manage subscription records, expiry dates, and payment information.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Stat label="Total" value={total} />
        <Stat label="Active" value={active} />
        <Stat label="Expired" value={expired} />
        <Stat label="Cancelled" value={cancelled} />
        <Stat label="Paid" value={paid} />
        <Stat label="Payment Pending" value={pending} />
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[1200px] text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-left">Subscriber</th>
              <th className="p-3 text-left">Plan</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Subscription</th>
              <th className="p-3 text-left">Payment</th>
              <th className="p-3 text-left">Transaction ID</th>
              <th className="p-3 text-left">Start Date</th>
              <th className="p-3 text-left">Expiry Date</th>
              <th className="p-3 text-left">Created</th>
            </tr>
          </thead>

          <tbody>
            {subscriptions.map((subscription) => {
              const payment = subscription.payments[0];

              return (
                <tr key={subscription.id} className="border-t">
                  <td className="p-3">
                    <p className="font-medium">
                      {subscription.user.username ?? "No username"}
                    </p>
                    <p className="text-muted-foreground">
                      {subscription.user.email}
                    </p>
                  </td>

                  <td className="p-3">
                    <p className="font-medium">{subscription.planName}</p>
                    <p className="text-muted-foreground">
                      {subscription.planCode ?? "No plan code"}
                    </p>
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {subscription.amount.toFixed(2)}
                  </td>

                  <td className="p-3">
                    <Status value={subscription.status} />
                  </td>

                  <td className="p-3">
                    <div className="space-y-1">
                      <Status value={subscription.paymentStatus} />
                      {payment?.gateway && (
                        <p className="text-muted-foreground">
                          {payment.gateway}
                        </p>
                      )}
                    </div>
                  </td>

                  <td className="p-3">
                    <span className="font-mono text-xs">
                      {payment?.transactionId ??
                        subscription.paymentReference ??
                        "—"}
                    </span>
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {subscription.startsAt.toLocaleDateString("en-IN")}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {subscription.expiresAt.toLocaleDateString("en-IN")}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {subscription.createdAt.toLocaleDateString("en-IN")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {subscriptions.length === 0 && (
          <p className="p-8 text-center text-muted-foreground">
            No subscriptions found.
          </p>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

function Status({ value }: { value: string }) {
  return (
    <span className="inline-flex rounded-md border px-2 py-1 text-xs font-medium">
      {value}
    </span>
  );
}
