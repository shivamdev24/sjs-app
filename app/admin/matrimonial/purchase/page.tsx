import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

export default async function MatrimonialPurchasesPage() {
  await requireMatrimonialStaff();

  const [purchases, total, paid, pending, refunded] = await Promise.all([
    prisma.matrimonialProfilePurchase.findMany({
      include: {
        buyer: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        matrimonialProfile: {
          select: {
            id: true,
            fullName: true,
            status: true,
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

    prisma.matrimonialProfilePurchase.count(),
    prisma.matrimonialProfilePurchase.count({ where: { status: "PAID" } }),
    prisma.matrimonialProfilePurchase.count({ where: { status: "PENDING" } }),
    prisma.matrimonialProfilePurchase.count({ where: { status: "REFUNDED" } }),
  ]);

  return (
    <main className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Matrimonial Profile Purchases</h1>
        <p className="text-muted-foreground">
          View individual profile purchases and their payment transactions.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="Total Purchases" value={total} />
        <Stat label="Paid" value={paid} />
        <Stat label="Pending" value={pending} />
        <Stat label="Refunded" value={refunded} />
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[1100px] text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-left">Buyer</th>
              <th className="p-3 text-left">Purchased Profile</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Purchase Status</th>
              <th className="p-3 text-left">Payment</th>
              <th className="p-3 text-left">Transaction ID</th>
              <th className="p-3 text-left">Purchase Date</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {purchases.map((purchase) => {
              const payment = purchase.payments[0];

              return (
                <tr key={purchase.id} className="border-t">
                  <td className="p-3">
                    <p className="font-medium">
                      {purchase.buyer.username ?? "No username"}
                    </p>
                    <p className="text-muted-foreground">
                      {purchase.buyer.email}
                    </p>
                  </td>

                  <td className="p-3">
                    <p className="font-medium">
                      {purchase.matrimonialProfile.fullName}
                    </p>
                    <p className="text-muted-foreground">
                      Profile: {purchase.matrimonialProfile.status}
                    </p>
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {purchase.amount.toFixed(2)}
                  </td>

                  <td className="p-3">
                    <Status value={purchase.status} />
                  </td>

                  <td className="p-3">
                    {payment ? (
                      <div className="space-y-1">
                        <Status value={payment.status} />
                        <p className="text-muted-foreground">
                          {payment.gateway ?? "Manual"}
                        </p>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">
                        No payment record
                      </span>
                    )}
                  </td>

                  <td className="p-3">
                    <span className="font-mono text-xs">
                      {payment?.transactionId ?? "—"}
                    </span>
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {purchase.createdAt.toLocaleDateString("en-IN")}
                  </td>

                  <td className="p-3">
                    <Link
                      href={`/admin/matrimonial-profiles/${purchase.matrimonialProfile.id}`}
                      className="font-medium text-primary"
                    >
                      View Profile
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {purchases.length === 0 && (
          <p className="p-8 text-center text-muted-foreground">
            No profile purchases found.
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

import Link from "next/link";
