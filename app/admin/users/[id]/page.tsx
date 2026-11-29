import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";

import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AdminUserDetailsPage({ params }: Props) {
  await requireBannerAdmin();

  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      profile: {
        include: {
          address: true,
        },
      },

      orders: {
        orderBy: { createdAt: "desc" },
        take: 10,
        select: {
          id: true,
          orderNumber: true,
          status: true,
          paymentStatus: true,
          totalAmount: true,
          createdAt: true,
        },
      },

      serviceRequests: {
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          serviceName: true,
          status: true,
          createdAt: true,
        },
      },

      // Correct relation name: matrimonialProfiles
      matrimonialProfiles: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: {
          id: true,
          fullName: true,
          status: true,
          gender: true,
          city: true,
          createdAt: true,
        },
      },

      // Correct relation name: matrimonialSubscriptions
      matrimonialSubscriptions: {
        orderBy: { startsAt: "desc" },
        take: 1,
        select: {
          planName: true,
          status: true,
          startsAt: true,
          expiresAt: true,
          amount: true,
        },
      },

      _count: {
        select: {
          orders: true,
          serviceRequests: true,
          matrimonialPurchases: true,
          whatsappRequests: true,
        },
      },
    },
  });

  if (!user) notFound();

  const matrimonialProfile = user.matrimonialProfiles[0] ?? null;
  const matrimonialSubscription = user.matrimonialSubscriptions[0] ?? null;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/users"
            className="text-sm text-muted-foreground hover:underline"
          >
            ← Back to Users
          </Link>

          <h1 className="mt-2 text-2xl font-bold">
            {user.profile?.name || user.username || "User Details"}
          </h1>

          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>

        <div className="flex gap-2">
          <span className="rounded-full bg-muted px-3 py-1 text-sm">
            {user.role.replaceAll("_", " ")}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-sm ${
              user.isActive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {user.isActive ? "Active" : "Inactive"}
          </span>
        </div>
      </div>

      {/* Account Information */}
      <section className="rounded-lg border p-6 bg-white">
        <h2 className="mb-4 text-lg font-semibold">Account Information</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Info label="User ID" value={user.id} />
          <Info label="Username" value={user.username} />
          <Info label="Email" value={user.email} />
          <Info label="Phone" value={user.profile?.phone} />
          <Info label="Role" value={user.role.replaceAll("_", " ")} />

          <Info
            label="Account Status"
            value={user.isActive ? "Active" : "Inactive"}
          />

          <Info
            label="Email Verification"
            value={
              user.emailVerified
                ? user.emailVerified.toLocaleDateString("en-IN")
                : "Not verified"
            }
          />

          <Info
            label="Registered"
            value={user.createdAt.toLocaleDateString("en-IN")}
          />

          <Info
            label="Last Updated"
            value={user.updatedAt.toLocaleDateString("en-IN")}
          />
        </div>
      </section>

      {/* Profile Information */}
      <section className="rounded-lg border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Profile Information</h2>

        {user.profile ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Info label="Name" value={user.profile.name} />
            <Info label="Profile Email" value={user.profile.email} />
            <Info label="Phone" value={user.profile.phone} />
            <Info label="City" value={user.profile.city} />
            <Info label="State" value={user.profile.state} />
            <Info label="Country" value={user.profile.country} />
            <Info label="Postal Code" value={user.profile.postalCode} />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No profile information available.
          </p>
        )}
      </section>

      {/* Addresses */}
      {user.profile?.address.length ? (
        <section className="rounded-lg border bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold">Addresses</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {user.profile.address.map((address) => (
              <div key={address.id} className="rounded-md border p-4">
                <p className="mb-2 font-medium">{address.type}</p>

                <p>{address.line1}</p>

                {address.line2 && <p>{address.line2}</p>}

                <p>
                  {address.city}, {address.state}
                </p>

                <p>
                  {address.country} - {address.postalCode}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Activity Overview */}
      <section className="">
        <h2 className="mb-4 text-lg font-semibold">Activity Overview</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat title="Orders" value={user._count.orders} />

          <Stat title="Service Requests" value={user._count.serviceRequests} />

          <Stat
            title="Matrimonial Purchases"
            value={user._count.matrimonialPurchases}
          />

          <Stat
            title="WhatsApp Requests"
            value={user._count.whatsappRequests}
          />
        </div>
      </section>

      {/* Matrimonial Profile */}
      <section className="rounded-lg border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Matrimonial Profile</h2>

        {matrimonialProfile ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Info label="Profile Name" value={matrimonialProfile.fullName} />

            <Info label="Gender" value={matrimonialProfile.gender} />

            <Info label="Status" value={matrimonialProfile.status} />

            <Info label="City" value={matrimonialProfile.city} />

            <Info
              label="Created"
              value={matrimonialProfile.createdAt.toLocaleDateString("en-IN")}
            />

            <div>
              <Link
                href={`/admin/matrimonial/profiles/${matrimonialProfile.id}`}
                className="text-primary hover:underline"
              >
                View Matrimonial Profile →
              </Link>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            This user has not created a matrimonial profile.
          </p>
        )}
      </section>

      {/* Matrimonial Subscription */}
      <section className="rounded-lg bg-white border p-6">
        <h2 className="mb-4 text-lg font-semibold">Matrimonial Subscription</h2>

        {matrimonialSubscription ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Info label="Plan" value={matrimonialSubscription.planName} />

            <Info label="Status" value={matrimonialSubscription.status} />

            <Info
              label="Amount"
              value={`₹${matrimonialSubscription.amount.toString()}`}
            />

            <Info
              label="Start Date"
              value={matrimonialSubscription.startsAt.toLocaleDateString(
                "en-IN",
              )}
            />

            <Info
              label="Expiry Date"
              value={matrimonialSubscription.expiresAt.toLocaleDateString(
                "en-IN",
              )}
            />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No matrimonial subscription.
          </p>
        )}
      </section>

      {/* Recent Orders */}
      <section className="rounded-lg bg-white border">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left">
                <th className="p-4">Order</th>
                <th className="p-4">Status</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {user.orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="p-4 font-medium">{order.orderNumber}</td>

                  <td className="p-4">{order.status}</td>

                  <td className="p-4">{order.paymentStatus}</td>

                  <td className="p-4">₹{order.totalAmount.toString()}</td>

                  <td className="p-4">
                    {order.createdAt.toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}

              {user.orders.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-6 text-center text-muted-foreground"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Service Requests */}
      <section className="rounded-lg bg-white border">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold">Recent Service Requests</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left">
                <th className="p-4">Service</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {user.serviceRequests.map((request) => (
                <tr key={request.id} className="border-t">
                  <td className="p-4">{request.serviceName}</td>

                  <td className="p-4">{request.status}</td>

                  <td className="p-4">
                    {request.createdAt.toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}

              {user.serviceRequests.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="p-6 text-center text-muted-foreground"
                  >
                    No service requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 break-words font-medium">{value || "—"}</p>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-lg border p-5 bg-white">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}
