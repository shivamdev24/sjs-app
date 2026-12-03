// import Link from "next/link";
// import { notFound } from "next/navigation";
// import prisma from "@/lib/prisma";

// import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

// interface Props {
//   params: Promise<{ id: string }>;
// }

// export default async function AdminUserDetailsPage({ params }: Props) {
//   await requireBannerAdmin();

//   const { id } = await params;

//   const user = await prisma.user.findUnique({
//     where: { id },
//     include: {
//       profile: {
//         include: {
//           address: true,
//         },
//       },

//       orders: {
//         orderBy: { createdAt: "desc" },
//         take: 10,
//         select: {
//           id: true,
//           orderNumber: true,
//           status: true,
//           paymentStatus: true,
//           totalAmount: true,
//           createdAt: true,
//         },
//       },

//       serviceRequests: {
//         orderBy: { createdAt: "desc" },
//         take: 5,
//         select: {
//           id: true,
//           serviceName: true,
//           status: true,
//           createdAt: true,
//         },
//       },

//       // Correct relation name: matrimonialProfiles
//       matrimonialProfiles: {
//         orderBy: { createdAt: "desc" },
//         take: 1,
//         select: {
//           id: true,
//           fullName: true,
//           status: true,
//           gender: true,
//           city: true,
//           createdAt: true,
//         },
//       },

//       // Correct relation name: matrimonialSubscriptions
//       matrimonialSubscriptions: {
//         orderBy: { startsAt: "desc" },
//         take: 1,
//         select: {
//           planName: true,
//           status: true,
//           startsAt: true,
//           expiresAt: true,
//           amount: true,
//         },
//       },

//       _count: {
//         select: {
//           orders: true,
//           serviceRequests: true,
//           matrimonialPurchases: true,
//           whatsappRequests: true,
//         },
//       },
//     },
//   });

//   if (!user) notFound();

//   const matrimonialProfile = user.matrimonialProfiles[0] ?? null;
//   const matrimonialSubscription = user.matrimonialSubscriptions[0] ?? null;

//   return (
//     <div className="space-y-6 p-6">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <Link
//             href="/admin/users"
//             className="text-sm text-muted-foreground hover:underline"
//           >
//             ← Back to Users
//           </Link>

//           <h1 className="mt-2 text-2xl font-bold">
//             {user.profile?.name || user.username || "User Details"}
//           </h1>

//           <p className="text-sm text-muted-foreground">{user.email}</p>
//         </div>

//         <div className="flex gap-2">
//           <span className="rounded-full bg-muted px-3 py-1 text-sm">
//             {user.role.replaceAll("_", " ")}
//           </span>

//           <span
//             className={`rounded-full px-3 py-1 text-sm ${
//               user.isActive
//                 ? "bg-green-100 text-green-700"
//                 : "bg-red-100 text-red-700"
//             }`}
//           >
//             {user.isActive ? "Active" : "Inactive"}
//           </span>
//         </div>
//       </div>

//       {/* Account Information */}
//       <section className="rounded-lg border p-6 bg-white">
//         <h2 className="mb-4 text-lg font-semibold">Account Information</h2>

//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           <Info label="User ID" value={user.id} />
//           <Info label="Username" value={user.username} />
//           <Info label="Email" value={user.email} />
//           <Info label="Phone" value={user.profile?.phone} />
//           <Info label="Role" value={user.role.replaceAll("_", " ")} />

//           <Info
//             label="Account Status"
//             value={user.isActive ? "Active" : "Inactive"}
//           />

//           <Info
//             label="Email Verification"
//             value={
//               user.emailVerified
//                 ? user.emailVerified.toLocaleDateString("en-IN")
//                 : "Not verified"
//             }
//           />

//           <Info
//             label="Registered"
//             value={user.createdAt.toLocaleDateString("en-IN")}
//           />

//           <Info
//             label="Last Updated"
//             value={user.updatedAt.toLocaleDateString("en-IN")}
//           />
//         </div>
//       </section>

//       {/* Profile Information */}
//       <section className="rounded-lg border bg-white p-6">
//         <h2 className="mb-4 text-lg font-semibold">Profile Information</h2>

//         {user.profile ? (
//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Info label="Name" value={user.profile.name} />
//             <Info label="Profile Email" value={user.profile.email} />
//             <Info label="Phone" value={user.profile.phone} />
//             <Info label="City" value={user.profile.city} />
//             <Info label="State" value={user.profile.state} />
//             <Info label="Country" value={user.profile.country} />
//             <Info label="Postal Code" value={user.profile.postalCode} />
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No profile information available.
//           </p>
//         )}
//       </section>

//       {/* Addresses */}
//       {user.profile?.address.length ? (
//         <section className="rounded-lg border bg-white p-6">
//           <h2 className="mb-4 text-lg font-semibold">Addresses</h2>

//           <div className="grid gap-4 md:grid-cols-2">
//             {user.profile.address.map((address) => (
//               <div key={address.id} className="rounded-md border p-4">
//                 <p className="mb-2 font-medium">{address.type}</p>

//                 <p>{address.line1}</p>

//                 {address.line2 && <p>{address.line2}</p>}

//                 <p>
//                   {address.city}, {address.state}
//                 </p>

//                 <p>
//                   {address.country} - {address.postalCode}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </section>
//       ) : null}

//       {/* Activity Overview */}
//       <section className="">
//         <h2 className="mb-4 text-lg font-semibold">Activity Overview</h2>

//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           <Stat title="Orders" value={user._count.orders} />

//           <Stat title="Service Requests" value={user._count.serviceRequests} />

//           <Stat
//             title="Matrimonial Purchases"
//             value={user._count.matrimonialPurchases}
//           />

//           <Stat
//             title="WhatsApp Requests"
//             value={user._count.whatsappRequests}
//           />
//         </div>
//       </section>

//       {/* Matrimonial Profile */}
//       <section className="rounded-lg border bg-white p-6">
//         <h2 className="mb-4 text-lg font-semibold">Matrimonial Profile</h2>

//         {matrimonialProfile ? (
//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Info label="Profile Name" value={matrimonialProfile.fullName} />

//             <Info label="Gender" value={matrimonialProfile.gender} />

//             <Info label="Status" value={matrimonialProfile.status} />

//             <Info label="City" value={matrimonialProfile.city} />

//             <Info
//               label="Created"
//               value={matrimonialProfile.createdAt.toLocaleDateString("en-IN")}
//             />

//             <div>
//               <Link
//                 href={`/admin/matrimonial/profiles/${matrimonialProfile.id}`}
//                 className="text-primary hover:underline"
//               >
//                 View Matrimonial Profile →
//               </Link>
//             </div>
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             This user has not created a matrimonial profile.
//           </p>
//         )}
//       </section>

//       {/* Matrimonial Subscription */}
//       <section className="rounded-lg bg-white border p-6">
//         <h2 className="mb-4 text-lg font-semibold">Matrimonial Subscription</h2>

//         {matrimonialSubscription ? (
//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Info label="Plan" value={matrimonialSubscription.planName} />

//             <Info label="Status" value={matrimonialSubscription.status} />

//             <Info
//               label="Amount"
//               value={`₹${matrimonialSubscription.amount.toString()}`}
//             />

//             <Info
//               label="Start Date"
//               value={matrimonialSubscription.startsAt.toLocaleDateString(
//                 "en-IN",
//               )}
//             />

//             <Info
//               label="Expiry Date"
//               value={matrimonialSubscription.expiresAt.toLocaleDateString(
//                 "en-IN",
//               )}
//             />
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No matrimonial subscription.
//           </p>
//         )}
//       </section>

//       {/* Recent Orders */}
//       <section className="rounded-lg bg-white border">
//         <div className="border-b p-5">
//           <h2 className="text-lg font-semibold">Recent Orders</h2>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-muted/50">
//               <tr className="text-left">
//                 <th className="p-4">Order</th>
//                 <th className="p-4">Status</th>
//                 <th className="p-4">Payment</th>
//                 <th className="p-4">Amount</th>
//                 <th className="p-4">Date</th>
//               </tr>
//             </thead>

//             <tbody>
//               {user.orders.map((order) => (
//                 <tr key={order.id} className="border-t">
//                   <td className="p-4 font-medium">{order.orderNumber}</td>

//                   <td className="p-4">{order.status}</td>

//                   <td className="p-4">{order.paymentStatus}</td>

//                   <td className="p-4">₹{order.totalAmount.toString()}</td>

//                   <td className="p-4">
//                     {order.createdAt.toLocaleDateString("en-IN")}
//                   </td>
//                 </tr>
//               ))}

//               {user.orders.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={5}
//                     className="p-6 text-center text-muted-foreground"
//                   >
//                     No orders found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </section>

//       {/* Recent Service Requests */}
//       <section className="rounded-lg bg-white border">
//         <div className="border-b p-5">
//           <h2 className="text-lg font-semibold">Recent Service Requests</h2>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-muted/50">
//               <tr className="text-left">
//                 <th className="p-4">Service</th>
//                 <th className="p-4">Status</th>
//                 <th className="p-4">Date</th>
//               </tr>
//             </thead>

//             <tbody>
//               {user.serviceRequests.map((request) => (
//                 <tr key={request.id} className="border-t">
//                   <td className="p-4">{request.serviceName}</td>

//                   <td className="p-4">{request.status}</td>

//                   <td className="p-4">
//                     {request.createdAt.toLocaleDateString("en-IN")}
//                   </td>
//                 </tr>
//               ))}

//               {user.serviceRequests.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={3}
//                     className="p-6 text-center text-muted-foreground"
//                   >
//                     No service requests found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </section>
//     </div>
//   );
// }

// function Info({
//   label,
//   value,
// }: {
//   label: string;
//   value: string | null | undefined;
// }) {
//   return (
//     <div>
//       <p className="text-sm text-muted-foreground">{label}</p>
//       <p className="mt-1 break-words font-medium">{value || "—"}</p>
//     </div>
//   );
// }

// function Stat({ title, value }: { title: string; value: number }) {
//   return (
//     <div className="rounded-lg border p-5 bg-white">
//       <p className="text-sm text-muted-foreground">{title}</p>
//       <p className="mt-2 text-2xl font-bold">{value}</p>
//     </div>
//   );
// }

import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Crown,
  FileText,
  Globe2,
  Heart,
  Mail,
  MapPin,
  MapPinned,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  Users,
  Wallet,
  XCircle,
  MessageCircle,
  BriefcaseBusiness,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

interface Props {
  params: Promise<{ id: string }>;
}

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

function formatDate(date: Date | null | undefined) {
  return date ? dateFormatter.format(date) : "—";
}

function formatDateTime(date: Date | null | undefined) {
  return date ? dateTimeFormatter.format(date) : "—";
}

function formatMoney(amount: number | { toString(): string }) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
}

function getStatusStyle(status: string) {
  const value = status.toUpperCase();

  if (
    ["ACTIVE", "PAID", "DELIVERED", "COMPLETED", "CONFIRMED"].includes(value)
  ) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300";
  }

  if (["PENDING", "PROCESSING", "IN_PROGRESS"].includes(value)) {
    return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300";
  }

  if (["FAILED", "CANCELLED", "REJECTED", "INACTIVE"].includes(value)) {
    return "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300";
  }

  if (["SHIPPED", "REFUNDED"].includes(value)) {
    return "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300";
  }

  return "border-border bg-muted text-muted-foreground";
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(status)}`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}

function Section({
  title,
  description,
  icon: Icon,
  accent = "maroon",
  children,
}: {
  title: string;
  description?: string;
  icon: React.ElementType;
  accent?: "maroon" | "gold" | "blue" | "green" | "purple" | "orange";
  children: React.ReactNode;
}) {
  const accents = {
    maroon: "bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300",
    gold: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    green:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    purple:
      "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300",
    orange:
      "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#eadbd2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="flex items-center gap-3 border-b border-[#f0e6df] px-5 py-4 dark:border-[#57302b] sm:px-6">
        <div
          className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${accents[accent]}`}
        >
          <Icon className="size-5" />
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold text-[#5c201d] dark:text-[#f8e9d2]">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-xs text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function Info({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number | null | undefined;
  icon?: React.ElementType;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-[#f0e6df] bg-[#fcfaf7] p-3.5 dark:border-[#57302b] dark:bg-[#351816]">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        {Icon && <Icon className="size-3.5 shrink-0" />}
        {label}
      </div>
      <p className="mt-2 break-words text-sm font-semibold text-[#49201c] dark:text-[#f8e9d2]">
        {value === null || value === undefined || value === "" ? "—" : value}
      </p>
    </div>
  );
}

function Stat({
  title,
  value,
  icon: Icon,
  color,
  description,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#eadbd2] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className={`absolute inset-x-0 top-0 h-1 ${color}`} />
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f8e9d2]">
            {value.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
        <div
          className={`flex size-12 items-center justify-center rounded-2xl ${color} bg-opacity-10`}
        >
          <Icon className="size-6 text-[#a80707] dark:text-[#f2b84b]" />
        </div>
      </div>
    </div>
  );
}

function EmptyState({
  message,
  icon: Icon,
}: {
  message: string;
  icon: React.ElementType;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f7eee7] text-[#a80707] dark:bg-[#421b18] dark:text-[#f2b84b]">
        <Icon className="size-6" />
      </div>
      <p className="mt-3 text-sm font-medium text-foreground">{message}</p>
    </div>
  );
}

export default async function AdminUserDetailsPage({ params }: Props) {
  await requireBannerAdmin();

  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id, role: "USER" },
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

  const displayName = user.profile?.name || user.username || "User Details";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f2e8] p-4 dark:bg-[#1b0909] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c201d] via-[#861d1a] to-[#a80707] p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 size-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 size-64 rounded-full border-[25px] border-amber-300/10" />

        <div className="relative">
          <Link
            href="/admin/users"
            className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to Users
          </Link>

          <div className="mt-7 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-xl font-bold shadow-inner sm:size-20">
                {initials || <UserRound className="size-8" />}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {displayName}
                  </h1>
                  <span className="rounded-full border border-amber-200/30 bg-amber-300/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    Customer
                  </span>
                </div>
                <p className="mt-1 break-all text-sm text-white/70">
                  {user.email}
                </p>
                <p className="mt-2 text-xs text-white/60">
                  Customer ID: {user.id}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold">
                <ShieldCheck className="size-4 text-amber-300" />
                {user.role.replaceAll("_", " ")}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold">
                {user.isActive ? (
                  <CheckCircle2 className="size-4 text-emerald-300" />
                ) : (
                  <XCircle className="size-4 text-red-300" />
                )}
                {user.isActive ? "Active Account" : "Inactive Account"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Overview */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Total Orders"
          value={user._count.orders}
          icon={ShoppingBag}
          color="bg-red-500"
          description="Orders placed"
        />
        <Stat
          title="Service Requests"
          value={user._count.serviceRequests}
          icon={BriefcaseBusiness}
          color="bg-blue-500"
          description="Service enquiries"
        />
        <Stat
          title="Matrimonial Purchases"
          value={user._count.matrimonialPurchases}
          icon={Heart}
          color="bg-pink-500"
          description="Profile purchases"
        />
        <Stat
          title="WhatsApp Requests"
          value={user._count.whatsappRequests}
          icon={MessageCircle}
          color="bg-emerald-500"
          description="WhatsApp enquiries"
        />
      </div>

      {/* Account Information */}
      <Section
        title="Account Information"
        description="Login, verification and account details"
        icon={ShieldCheck}
        accent="maroon"
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <Info label="User ID" value={user.id} icon={UserRound} />
          <Info label="Username" value={user.username} icon={Users} />
          <Info label="Email" value={user.email} icon={Mail} />
          <Info label="Phone" value={user.profile?.phone} icon={Phone} />
          <Info
            label="Role"
            value={user.role.replaceAll("_", " ")}
            icon={ShieldCheck}
          />
          <Info
            label="Account Status"
            value={user.isActive ? "Active" : "Inactive"}
            icon={BadgeCheck}
          />
          <Info
            label="Email Verification"
            value={
              user.emailVerified
                ? formatDate(user.emailVerified)
                : "Not verified"
            }
            icon={user.emailVerified ? CheckCircle2 : Clock3}
          />
          <Info
            label="Registered"
            value={formatDateTime(user.createdAt)}
            icon={CalendarDays}
          />
          <Info
            label="Last Updated"
            value={formatDateTime(user.updatedAt)}
            icon={Clock3}
          />
        </div>
      </Section>

      {/* Profile Information */}
      <Section
        title="Profile Information"
        description="Personal information associated with this account"
        icon={UserRound}
        accent="blue"
      >
        {user.profile ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <Info label="Name" value={user.profile.name} icon={UserRound} />
            <Info
              label="Profile Email"
              value={user.profile.email}
              icon={Mail}
            />
            <Info label="Phone" value={user.profile.phone} icon={Phone} />
            <Info label="City" value={user.profile.city} icon={MapPin} />
            <Info label="State" value={user.profile.state} icon={MapPinned} />
            <Info label="Country" value={user.profile.country} icon={Globe2} />
            <Info
              label="Postal Code"
              value={user.profile.postalCode}
              icon={MapPin}
            />
          </div>
        ) : (
          <EmptyState
            message="No profile information available."
            icon={UserRound}
          />
        )}
      </Section>

      {/* Addresses */}
      <Section
        title="Saved Addresses"
        description={`${user.profile?.address.length ?? 0} saved address(es)`}
        icon={MapPinned}
        accent="orange"
      >
        {user.profile?.address.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {user.profile.address.map((address, index) => (
              <div
                key={address.id}
                className="rounded-2xl border border-[#f0e0d4] bg-[#fcfaf7] p-5 dark:border-[#57302b] dark:bg-[#351816]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                      <MapPin className="size-4" />
                    </div>
                    <p className="font-semibold text-[#5c201d] dark:text-[#f8e9d2]">
                      {address.type || `Address ${index + 1}`}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    #{index + 1}
                  </span>
                </div>
                <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">{address.line1}</p>
                  {address.line2 && <p>{address.line2}</p>}
                  <p>
                    {[address.city, address.state].filter(Boolean).join(", ")}
                  </p>
                  <p>
                    {[address.country, address.postalCode]
                      .filter(Boolean)
                      .join(" - ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No saved addresses found." icon={MapPin} />
        )}
      </Section>

      {/* Matrimonial Profile */}
      <Section
        title="Matrimonial Profile"
        description="Latest matrimonial profile created by this user"
        icon={Heart}
        accent="purple"
      >
        {matrimonialProfile ? (
          <div className="space-y-4">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-100 bg-purple-50/70 p-4 dark:border-purple-900 dark:bg-purple-950/20 sm:flex-row sm:items-center">
              <div>
                <p className="text-lg font-bold text-purple-950 dark:text-purple-200">
                  {matrimonialProfile.fullName}
                </p>
                <p className="mt-1 text-sm text-purple-800/70 dark:text-purple-300/70">
                  {matrimonialProfile.gender || "Gender not specified"}
                  {matrimonialProfile.city
                    ? ` · ${matrimonialProfile.city}`
                    : ""}
                </p>
              </div>
              <StatusBadge status={matrimonialProfile.status} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <Info
                label="Profile Name"
                value={matrimonialProfile.fullName}
                icon={UserRound}
              />
              <Info
                label="Gender"
                value={matrimonialProfile.gender}
                icon={Users}
              />
              <Info
                label="Status"
                value={matrimonialProfile.status}
                icon={ShieldCheck}
              />
              <Info
                label="City"
                value={matrimonialProfile.city}
                icon={MapPin}
              />
              <Info
                label="Created"
                value={formatDateTime(matrimonialProfile.createdAt)}
                icon={CalendarDays}
              />
            </div>

            <Link
              href={`/admin/matrimonial/profiles/${matrimonialProfile.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              View Matrimonial Profile
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        ) : (
          <EmptyState
            message="This user has not created a matrimonial profile."
            icon={Heart}
          />
        )}
      </Section>

      {/* Matrimonial Subscription */}
      <Section
        title="Matrimonial Subscription"
        description="Latest subscription plan and billing information"
        icon={Crown}
        accent="gold"
      >
        {matrimonialSubscription ? (
          <div className="space-y-4">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900 dark:bg-amber-950/20 sm:flex-row sm:items-center">
              <div>
                <p className="text-lg font-bold text-amber-950 dark:text-amber-200">
                  {matrimonialSubscription.planName}
                </p>
                <p className="mt-1 text-sm text-amber-800/70 dark:text-amber-300/70">
                  Subscription plan
                </p>
              </div>
              <StatusBadge status={matrimonialSubscription.status} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <Info
                label="Plan"
                value={matrimonialSubscription.planName}
                icon={Crown}
              />
              <Info
                label="Status"
                value={matrimonialSubscription.status}
                icon={ShieldCheck}
              />
              <Info
                label="Amount"
                value={formatMoney(matrimonialSubscription.amount)}
                icon={Wallet}
              />
              <Info
                label="Start Date"
                value={formatDate(matrimonialSubscription.startsAt)}
                icon={CalendarDays}
              />
              <Info
                label="Expiry Date"
                value={formatDate(matrimonialSubscription.expiresAt)}
                icon={Clock3}
              />
            </div>
          </div>
        ) : (
          <EmptyState
            message="No matrimonial subscription found."
            icon={CreditCard}
          />
        )}
      </Section>

      {/* Recent Orders */}
      <Section
        title="Recent Orders"
        description={`Showing latest ${user.orders.length} of ${user._count.orders} orders`}
        icon={ShoppingBag}
        accent="green"
      >
        {user.orders.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b border-[#eadbd2] text-left dark:border-[#57302b]">
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Order
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Order Status
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Payment
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Amount
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {user.orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-[#f0e6df] last:border-0 dark:border-[#57302b]"
                  >
                    <td className="px-4 py-4">
                      <p className="font-semibold text-[#5c201d] dark:text-[#f8e9d2]">
                        {order.orderNumber}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {order.id}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={order.paymentStatus} />
                    </td>
                    <td className="px-4 py-4 font-semibold">
                      {formatMoney(order.totalAmount)}
                    </td>
                    <td className="px-4 py-4 text-muted-foreground">
                      {formatDateTime(order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            message="No orders found for this user."
            icon={ShoppingBag}
          />
        )}
      </Section>

      {/* Recent Service Requests */}
      <Section
        title="Recent Service Requests"
        description={`Showing latest ${user.serviceRequests.length} service requests`}
        icon={BriefcaseBusiness}
        accent="blue"
      >
        {user.serviceRequests.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-sm">
              <thead>
                <tr className="border-b border-[#eadbd2] text-left dark:border-[#57302b]">
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Service
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {user.serviceRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-[#f0e6df] last:border-0 dark:border-[#57302b]"
                  >
                    <td className="px-4 py-4 font-semibold">
                      {request.serviceName}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={request.status} />
                    </td>
                    <td className="px-4 py-4 text-muted-foreground">
                      {formatDateTime(request.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState message="No service requests found." icon={FileText} />
        )}
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eadbd2] pt-5 text-xs text-muted-foreground dark:border-[#57302b]">
        <p>Refinix Solutions · User Administration</p>
        <p className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5" />
          Customer account details
        </p>
      </div>
    </div>
  );
}
