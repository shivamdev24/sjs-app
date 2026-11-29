import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  getProfile,
  updatePersonalInformation,
  updateProfileAddress,
} from "@/actions/profile";

export const instant = false;

const roleDescriptions: Record<string, string> = {
  USER: "Standard customer account with access to shopping and customer services.",
  STAFF: "Staff account for authorized operational activities.",
  ADMIN: "Administrator account for managing platform operations.",
  SUPER_ADMIN: "Full administrative account with the highest assigned role.",
};

function formatDate(date: Date | null | undefined) {
  if (!date) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function money(value: { toString(): string } | number | null | undefined) {
  if (value == null) return "—";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(value));
}

function Status({ value }: { value: string }) {
  const positive = [
    "ACTIVE",
    "PAID",
    "DELIVERED",
    "COMPLETED",
    "CONFIRMED",
  ].includes(value);

  const negative = [
    "SUSPENDED",
    "DELETED",
    "FAILED",
    "CANCELLED",
    "REVOKED",
  ].includes(value);

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        positive
          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          : negative
            ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
      }`}
    >
      {value.replaceAll("_", " ")}
    </span>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <div className="break-words text-sm font-medium">{value || "—"}</div>
    </div>
  );
}

export default async function ProfilePage() {
  const currentUser = await getProfile();

  console.log("Current User:", currentUser);

  if (!currentUser) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: currentUser.id },
    select: {
      id: true,
      username: true,
      email: true,
      image: true,
      role: true,
      isActive: true,
      emailVerified: true,
      createdAt: true,
      updatedAt: true,

      profile: {
        select: {
          id: true,
          name: true,
          phone: true,
          city: true,
          state: true,
          country: true,
          postalCode: true,
          createdAt: true,
          updatedAt: true,

          address: {
            orderBy: { createdAt: "desc" },
          },
        },
      },

      sessions: {
        where: {
          revokedAt: null,
          expiresAt: { gt: new Date() },
        },
        select: {
          id: true,
          createdAt: true,
          expiresAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      orders: {
        select: {
          id: true,
          orderNumber: true,
          status: true,
          paymentStatus: true,
          paymentMethod: true,
          totalAmount: true,
          currency: true,
          createdAt: true,
          items: {
            select: {
              id: true,
              productName: true,
              productImage: true,
              quantity: true,
              totalAmount: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      serviceRequests: {
        select: {
          id: true,
          serviceName: true,
          status: true,
          preferredDate: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      kundaliRecords: {
        select: {
          id: true,
          fullName: true,
          type: true,
          birthDate: true,
          birthPlace: true,
          pdfUrl: true,
          amount: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      matrimonialProfiles: {
        select: {
          id: true,
          fullName: true,
          status: true,
          city: true,
          state: true,
          createdAt: true,
          updatedAt: true,
          purchases: {
            select: {
              id: true,
              amount: true,
              status: true,
              createdAt: true,
            },
            orderBy: { createdAt: "desc" },
            take: 5,
          },
        },
        orderBy: { createdAt: "desc" },
        take: 1,
      },

      matrimonialSubscriptions: {
        select: {
          planName: true,
          amount: true,
          status: true,
          startsAt: true,
          expiresAt: true,
        },
        orderBy: { startsAt: "desc" },
        take: 1,
      },

      returnRequests: {
        select: {
          id: true,
          reason: true,
          status: true,
          refundAmount: true,
          createdAt: true,
          order: {
            select: {
              orderNumber: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      whatsappRequests: {
        select: {
          id: true,
          requestType: true,
          status: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!user) {
    redirect("/login");
  }
  const matrimonialProfile = user.matrimonialProfiles[0] ?? null;

  const matrimonialSubscription = user.matrimonialSubscriptions[0] ?? null;

  const profile = user.profile;

  const displayName = profile?.name || user.username || "User";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const stats = [
    { label: "Total Orders", value: user.orders.length },
    { label: "Service Requests", value: user.serviceRequests.length },
    { label: "Kundali Records", value: user.kundaliRecords.length },
    { label: "Active Sessions", value: user.sessions.length },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Account</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your profile, account information, security and activities.
        </p>
      </div>

      {/* USER HEADER */}
      <div className="rounded-xl border bg-card p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {user.image ? (
            <img
              src={user.image}
              alt={displayName}
              className="h-20 w-20 rounded-full border object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
              {initials}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold">{displayName}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Status value={user.role} />
              <Status value={user.isActive ? "ACTIVE" : "INACTIVE"} />
              <Status value={user.emailVerified ? "VERIFIED" : "UNVERIFIED"} />
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            Member since
            <p className="font-medium text-foreground">
              {formatDate(user.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* ACCOUNT STATISTICS */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* PERSONAL INFORMATION */}
      <Section
        title="Personal Information"
        description="Update your personal and contact information."
      >
        <form action={updatePersonalInformation} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                defaultValue={profile?.name ?? ""}
                required
                maxLength={100}
                className="w-full rounded-md border bg-background px-3 py-2"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="username" className="text-sm font-medium">
                Username
              </label>
              <input
                id="username"
                value={user.username ?? ""}
                disabled
                className="w-full rounded-md border bg-muted px-3 py-2"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={user.email}
                disabled
                className="w-full rounded-md border bg-muted px-3 py-2"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                defaultValue={profile?.phone ?? ""}
                maxLength={20}
                className="w-full rounded-md border bg-background px-3 py-2"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
          >
            Save Personal Information
          </button>
        </form>
      </Section>

      {/* DEFAULT ADDRESS */}
      <Section
        title="Profile Address"
        description="Your general contact address stored in your profile."
      >
        <form action={updateProfileAddress} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {(
              [
                ["city", "City", profile?.city],
                ["state", "State", profile?.state],
                ["country", "Country", profile?.country],
                ["postalCode", "Postal Code", profile?.postalCode],
              ] as const
            ).map(([name, label, value]) => (
              <div key={name} className="space-y-2">
                <label htmlFor={name} className="text-sm font-medium">
                  {label}
                </label>

                <input
                  id={name}
                  name={name}
                  defaultValue={value ?? ""}
                  className="w-full rounded-md border bg-background px-3 py-2"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
          >
            Save Address
          </button>
        </form>
      </Section>

      {/* SAVED ADDRESSES */}
      <Section
        title="Saved Addresses"
        description="Shipping and billing addresses saved to your account."
      >
        {profile?.address.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {profile.address.map((address) => (
              <div key={address.id} className="rounded-lg border p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-semibold">{address.type} Address</span>
                  <Status value={address.type} />
                </div>
                <p className="text-sm leading-6">
                  {address.line1}
                  {address.line2 && (
                    <>
                      <br />
                      {address.line2}
                    </>
                  )}
                  <br />
                  {address.city}, {address.state}
                  <br />
                  {address.country} - {address.postalCode}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  Updated {formatDate(address.updatedAt)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No saved shipping or billing addresses.
          </p>
        )}
      </Section>

      {/* ACCOUNT DETAILS */}
      <Section
        title="Account Information"
        description="Your registered account details and status."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Info label="User ID" value={user.id} />
          <Info label="Account Role" value={user.role} />
          <Info
            label="Account Status"
            value={<Status value={user.isActive ? "ACTIVE" : "INACTIVE"} />}
          />
          <Info
            label="Email Verification"
            value={user.emailVerified ? "Verified" : "Not verified"}
          />
          <Info label="Registered On" value={formatDate(user.createdAt)} />
          <Info label="Last Updated" value={formatDate(user.updatedAt)} />
          <Info
            label="Profile Created"
            value={profile ? formatDate(profile.createdAt) : "Not created"}
          />
          <Info
            label="Profile Updated"
            value={profile ? formatDate(profile.updatedAt) : "Not updated"}
          />
        </div>
      </Section>

      {/* ROLE INFORMATION */}
      <Section
        title="Role & Access Information"
        description="Your assigned account role."
      >
        <div className="rounded-lg border p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Assigned Role
              </p>
              <h3 className="mt-1 text-xl font-bold">{user.role}</h3>
            </div>
            <Status value={user.role} />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {roleDescriptions[user.role] ?? "Assigned account role."}
          </p>
          <p className="mt-4 border-t pt-4 text-xs text-muted-foreground">
            Role changes and administrative permissions are managed by
            authorized administrators.
          </p>
        </div>
      </Section>

      {/* SECURITY */}
      <Section
        title="Security & Sessions"
        description="Currently valid login sessions associated with your account."
      >
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-medium">Active Sessions</p>
          <Status value={`${user.sessions.length} ACTIVE`} />
        </div>

        {user.sessions.length ? (
          <div className="space-y-3">
            {user.sessions.map((session, index) => (
              <div
                key={session.id}
                className="flex flex-col justify-between gap-2 rounded-lg border p-4 sm:flex-row"
              >
                <div>
                  <p className="text-sm font-medium">Session {index + 1}</p>
                  <p className="text-xs text-muted-foreground">
                    Created: {formatDate(session.createdAt)}
                  </p>
                </div>
                <div className="text-sm">
                  <p className="text-xs text-muted-foreground">Expires</p>
                  {formatDate(session.expiresAt)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No active sessions found.
          </p>
        )}

        <p className="mt-4 text-xs text-muted-foreground">
          Session tokens are never displayed. Password changes and session
          revocation should be handled through secure account actions.
        </p>
      </Section>

      {/* ORDERS */}
      <Section
        title="Order History"
        description="Your latest 10 registered customer orders."
      >
        {user.orders.length ? (
          <div className="space-y-4">
            {user.orders.map((order) => (
              <div key={order.id} className="rounded-lg border p-4">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <p className="font-semibold">#{order.orderNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{money(order.totalAmount)}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.currency}
                    </p>
                  </div>
                </div>

                <div className="my-3 flex flex-wrap gap-2">
                  <Status value={order.status} />
                  <Status value={order.paymentStatus} />
                </div>

                <div className="space-y-2 border-t pt-3">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span>
                        {item.productName} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        {money(item.totalAmount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No orders found.</p>
        )}
      </Section>

      {/* SERVICE REQUESTS */}
      <Section
        title="Service Requests"
        description="Services requested through your account."
      >
        {user.serviceRequests.length ? (
          <div className="space-y-3">
            {user.serviceRequests.map((request) => (
              <div
                key={request.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium">{request.serviceName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(request.createdAt)}
                  </p>
                </div>
                <Status value={request.status} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No service requests found.
          </p>
        )}
      </Section>

      {/* KUNDALI */}
      <Section
        title="Kundali Records"
        description="Your saved Kundali and birth-chart records."
      >
        {user.kundaliRecords.length ? (
          <div className="space-y-3">
            {user.kundaliRecords.map((record) => (
              <div
                key={record.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium">{record.fullName}</p>
                  <p className="text-xs text-muted-foreground">
                    {record.birthPlace} · {formatDate(record.createdAt)}
                  </p>
                  <p className="mt-1 text-xs">
                    Birth date: {formatDate(record.birthDate)}
                  </p>
                </div>
                <div className="space-y-2 text-right">
                  <Status value={record.type} />
                  <p className="text-sm font-medium">{money(record.amount)}</p>
                  {record.pdfUrl && (
                    <a
                      href={record.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-xs text-primary underline"
                    >
                      View PDF
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No Kundali records found.
          </p>
        )}
      </Section>

      {/* MATRIMONIAL */}
      <Section
        title="Matrimonial Account"
        description="Your matrimonial profile, purchases and subscription."
      >
        {matrimonialProfile ? (
          <div className="space-y-4">
            <div className="rounded-lg border p-4">
              <div className="flex flex-wrap justify-between gap-3">
                <h3 className="font-semibold">{matrimonialProfile.fullName}</h3>
                <Status value={matrimonialProfile.status} />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Info
                  label="Location"
                  value={
                    [matrimonialProfile.city, matrimonialProfile.state]
                      .filter(Boolean)
                      .join(", ") || "—"
                  }
                />
                <Info
                  label="Created"
                  value={formatDate(matrimonialProfile.createdAt)}
                />
                <Info
                  label="Last Updated"
                  value={formatDate(matrimonialProfile.updatedAt)}
                />
                <Info label="Profile ID" value={matrimonialProfile.id} />
              </div>
            </div>

            <h3 className="font-medium">Recent Purchases</h3>
            {matrimonialProfile.purchases.length ? (
              matrimonialProfile.purchases.map((purchase) => (
                <div
                  key={purchase.id}
                  className="flex flex-wrap justify-between gap-3 rounded-lg border p-3"
                >
                  <span className="text-sm">
                    {formatDate(purchase.createdAt)}
                  </span>
                  <span className="text-sm font-medium">
                    {money(purchase.amount)}
                  </span>
                  <Status value={purchase.status} />
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No purchases found.
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No matrimonial profile created.
          </p>
        )}

        <div className="mt-5 border-t pt-5">
          <h3 className="mb-3 font-medium">Subscription</h3>
          {matrimonialSubscription ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Info label="Plan" value={matrimonialSubscription.planName} />
              <Info
                label="Amount"
                value={money(matrimonialSubscription.amount)}
              />
              <Info
                label="Status"
                value={<Status value={matrimonialSubscription.status} />}
              />
              <Info
                label="Start Date"
                value={formatDate(matrimonialSubscription.startsAt)}
              />
              <Info
                label="Expiry Date"
                value={formatDate(matrimonialSubscription.expiresAt)}
              />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No subscription found.
            </p>
          )}
        </div>
      </Section>

      {/* RETURNS */}
      <Section
        title="Return Requests"
        description="Your product return and refund requests."
      >
        {user.returnRequests.length ? (
          <div className="space-y-3">
            {user.returnRequests.map((request) => (
              <div
                key={request.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium">
                    Order #{request.order.orderNumber}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {request.reason}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(request.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <Status value={request.status} />
                  {request.refundAmount != null && (
                    <p className="mt-2 text-sm font-medium">
                      Refund: {money(request.refundAmount)}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No return requests found.
          </p>
        )}
      </Section>

      {/* WHATSAPP SUPPORT */}
      <Section
        title="WhatsApp Support Requests"
        description="Support requests associated with your account."
      >
        {user.whatsappRequests.length ? (
          <div className="space-y-3">
            {user.whatsappRequests.map((request) => (
              <div
                key={request.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium">{request.requestType}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(request.createdAt)}
                  </p>
                </div>
                <Status value={request.status} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No support requests found.
          </p>
        )}
      </Section>

      {/* ACCOUNT FOOTER */}
      <div className="rounded-xl border bg-muted/30 p-5">
        <h2 className="font-semibold">Account Information</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your account information is protected. Contact an administrator for
          role changes, account suspension, or account deletion.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Account ID: {user.id}
        </p>
      </div>
    </div>
  );
}
