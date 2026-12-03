// import Link from "next/link";
// import prisma from "@/lib/prisma";
// import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

// interface Props {
//   searchParams: Promise<{
//     q?: string;
//     role?: string;
//     status?: string;
//     page?: string;
//   }>;
// }

// const PAGE_SIZE = 20;

// export default async function AdminUsersPage({ searchParams }: Props) {
//   await requireBannerAdmin();

//   const params = await searchParams;

//   const q = params.q?.trim() || "";
//   const role = params.role || "ALL";
//   const status = params.status || "ALL";
//   const page = Math.max(1, Number(params.page) || 1);

//   const where = {
//     ...(q
//       ? {
//           OR: [
//             { email: { contains: q, mode: "insensitive" as const } },
//             { username: { contains: q, mode: "insensitive" as const } },
//             {
//               profile: {
//                 is: {
//                   name: { contains: q, mode: "insensitive" as const },
//                 },
//               },
//             },
//           ],
//         }
//       : {}),
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     ...(role !== "ALL" ? { role: role as any } : {}),
//     ...(status === "ACTIVE"
//       ? { isActive: true }
//       : status === "INACTIVE"
//         ? { isActive: false }
//         : {}),
//   };

//   const [users, totalUsers, activeUsers, inactiveUsers] = await Promise.all([
//     prisma.user.findMany({
//       where,
//       orderBy: { createdAt: "desc" },
//       skip: (page - 1) * PAGE_SIZE,
//       take: PAGE_SIZE,
//       select: {
//         id: true,
//         username: true,
//         email: true,
//         image: true,
//         role: true,
//         isActive: true,
//         emailVerified: true,
//         createdAt: true,
//         profile: {
//           select: {
//             name: true,
//             phone: true,
//             city: true,
//           },
//         },
//         _count: {
//           select: {
//             orders: true,
//             matrimonialPurchases: true,
//             serviceRequests: true,
//           },
//         },
//       },
//     }),

//     prisma.user.count({ where }),
//     prisma.user.count({ where: { isActive: true } }),
//     prisma.user.count({ where: { isActive: false } }),
//   ]);

//   const totalPages = Math.max(1, Math.ceil(totalUsers / PAGE_SIZE));

//   return (
//     <div className="space-y-6 p-6">
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold">Users</h1>
//           <p className="text-sm text-muted-foreground">
//             Manage registered users and their account information.
//           </p>
//         </div>

//         <div className="text-sm text-muted-foreground">
//           {totalUsers} matching users
//         </div>
//       </div>

//       {/* Statistics */}
//       <div className="grid gap-4 sm:grid-cols-3 bg-white">
//         <StatCard title="Total Users" value={totalUsers} />
//         <StatCard title="Active Users" value={activeUsers} />
//         <StatCard title="Inactive Users" value={inactiveUsers} />
//       </div>

//       {/* Filters */}
//       <form className="flex flex-wrap gap-3 rounded-lg border p-4 bg-white">
//         <input
//           name="q"
//           defaultValue={q}
//           placeholder="Search name, email, username..."
//           className="h-10 min-w-[220px] flex-1 rounded-md border px-3 text-sm"
//         />

//         <select
//           name="role"
//           defaultValue={role}
//           className="h-10 rounded-md border px-3 text-sm"
//         >
//           <option value="ALL">All Roles</option>
//           <option value="USER">User</option>
//           <option value="STAFF">Staff</option>
//           <option value="ADMIN">Admin</option>
//           <option value="SUPER_ADMIN">Super Admin</option>
//         </select>

//         <select
//           name="status"
//           defaultValue={status}
//           className="h-10 rounded-md border px-3 text-sm"
//         >
//           <option value="ALL">All Statuses</option>
//           <option value="ACTIVE">Active</option>
//           <option value="INACTIVE">Inactive</option>
//         </select>

//         <button
//           type="submit"
//           className="h-10 rounded-md bg-primary px-5 text-sm text-primary-foreground"
//         >
//           Search
//         </button>

//         <Link
//           href="/admin/users"
//           className="flex h-10 items-center rounded-md border px-4 text-sm"
//         >
//           Reset
//         </Link>
//       </form>

//       {/* Users table */}
//       <div className="overflow-x-auto rounded-lg border">
//         <table className="w-full text-sm bg-white">
//           <thead className="bg-muted/50">
//             <tr className="text-left">
//               <th className="p-4">User</th>
//               <th className="p-4">Role</th>
//               <th className="p-4">Status</th>
//               <th className="p-4">Email Verified</th>
//               <th className="p-4">Orders</th>
//               <th className="p-4">Joined</th>
//               <th className="p-4">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {users.map((user) => (
//               <tr key={user.id} className="border-t">
//                 <td className="p-4">
//                   <div className="font-medium">
//                     {user.profile?.name || user.username || "Unnamed User"}
//                   </div>

//                   <div className="text-muted-foreground">{user.email}</div>

//                   {user.profile?.phone && (
//                     <div className="text-xs text-muted-foreground">
//                       {user.profile.phone}
//                     </div>
//                   )}
//                 </td>

//                 <td className="p-4">
//                   <RoleBadge role={user.role} />
//                 </td>

//                 <td className="p-4">
//                   <StatusBadge active={user.isActive} />
//                 </td>

//                 <td className="p-4">
//                   {user.emailVerified ? (
//                     <span className="text-green-600">Verified</span>
//                   ) : (
//                     <span className="text-muted-foreground">Not verified</span>
//                   )}
//                 </td>

//                 <td className="p-4">{user._count.orders}</td>

//                 <td className="p-4">
//                   {user.createdAt.toLocaleDateString("en-IN")}
//                 </td>

//                 <td className="p-4">
//                   <Link
//                     href={`/admin/users/${user.id}`}
//                     className="font-medium text-primary hover:underline"
//                   >
//                     View Details
//                   </Link>
//                 </td>
//               </tr>
//             ))}

//             {users.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="p-10 text-center text-muted-foreground"
//                 >
//                   No users found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between">
//         <p className="text-sm text-muted-foreground">
//           Page {page} of {totalPages}
//         </p>

//         <div className="flex gap-2">
//           {page > 1 && (
//             <Link
//               href={buildUrl(params, page - 1)}
//               className="rounded-md border px-4 py-2 text-sm"
//             >
//               Previous
//             </Link>
//           )}

//           {page < totalPages && (
//             <Link
//               href={buildUrl(params, page + 1)}
//               className="rounded-md border px-4 py-2 text-sm"
//             >
//               Next
//             </Link>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// function StatCard({ title, value }: { title: string; value: number }) {
//   return (
//     <div className="rounded-lg border p-5">
//       <p className="text-sm text-muted-foreground">{title}</p>
//       <p className="mt-2 text-2xl font-bold">{value}</p>
//     </div>
//   );
// }

// function RoleBadge({ role }: { role: string }) {
//   return (
//     <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
//       {role.replace("_", " ")}
//     </span>
//   );
// }

// function StatusBadge({ active }: { active: boolean }) {
//   return (
//     <span
//       className={`rounded-full px-3 py-1 text-xs font-medium ${
//         active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
//       }`}
//     >
//       {active ? "Active" : "Inactive"}
//     </span>
//   );
// }

// function buildUrl(
//   params: { q?: string; role?: string; status?: string },
//   page: number,
// ) {
//   const search = new URLSearchParams();

//   if (params.q) search.set("q", params.q);
//   if (params.role) search.set("role", params.role);
//   if (params.status) search.set("status", params.status);

//   search.set("page", String(page));

//   return `/admin/users?${search.toString()}`;
// }

import Link from "next/link";
import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Filter,
  Mail,
  MapPin,
  Search,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Users,
  UserRound,
  UserX,
  X,
} from "lucide-react";

interface Props {
  searchParams: Promise<{
    q?: string;
    role?: string;
    status?: string;
    page?: string;
  }>;
}

const PAGE_SIZE = 20;

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatRole(role: string) {
  return role.replaceAll("_", " ");
}

const roleStyles: Record<string, string> = {
  USER: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-400",
  STAFF:
    "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-400",
  ADMIN:
    "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-400",
  SUPER_ADMIN:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-400",
};

function RoleBadge({ role }: { role: string }) {
  const style =
    roleStyles[role] ??
    "border-gray-200 bg-gray-100 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${style}`}
    >
      <Shield size={12} />
      {formatRole(role)}
    </span>
  );
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${
        active
          ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400"
          : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-green-500" : "bg-red-500"
        }`}
      />
      {active ? "Active" : "Inactive"}
    </span>
  );
}

function VerificationBadge({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 dark:text-green-400">
      <CheckCircle2 size={15} />
      Verified
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
      <Clock3 size={15} />
      Not verified
    </span>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  accent,
}: {
  title: string;
  value: number;
  description: string;
  icon: typeof Users;
  accent: "maroon" | "green" | "orange";
}) {
  const styles = {
    maroon: {
      icon: "bg-[#a80707]/10 text-[#a80707] dark:bg-red-950/50 dark:text-red-400",
      line: "bg-[#a80707]",
    },
    green: {
      icon: "bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400",
      line: "bg-green-500",
    },
    orange: {
      icon: "bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400",
      line: "bg-orange-500",
    },
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#967b70] dark:text-[#b99c8e]">
            {title}
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#5c201d] dark:text-[#f8e8d0]">
            {value.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-[#a28b7c]">{description}</p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles[accent].icon}`}
        >
          <Icon size={21} />
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 h-1 w-full ${styles[accent].line}`}
      />
    </div>
  );
}

function buildUrl(
  params: { q?: string; role?: string; status?: string },
  page: number,
) {
  const search = new URLSearchParams();

  if (params.q) search.set("q", params.q);
  if (params.role && params.role !== "ALL") {
    search.set("role", params.role);
  }
  if (params.status && params.status !== "ALL") {
    search.set("status", params.status);
  }

  search.set("page", String(page));

  return `/admin/users?${search.toString()}`;
}

export default async function AdminUsersPage({ searchParams }: Props) {
  await requireBannerAdmin();

  const params = await searchParams;

  const q = params.q?.trim() || "";
  const role = params.role || "ALL";
  const status = params.status || "ALL";
  const requestedPage = Math.max(1, Number(params.page) || 1);

  const where = {
    ...(q
      ? {
          OR: [
            { email: { contains: q, mode: "insensitive" as const } },
            { username: { contains: q, mode: "insensitive" as const } },
            {
              profile: {
                is: {
                  name: { contains: q, mode: "insensitive" as const },
                },
              },
            },
          ],
        }
      : {}),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...(role !== "ALL" ? { role: role as any } : {}),
    ...(status === "ACTIVE"
      ? { isActive: true }
      : status === "INACTIVE"
        ? { isActive: false }
        : {}),
  };

  const [users, totalUsers, activeUsers, inactiveUsers] = await Promise.all([
    prisma.user.findMany({
      where: {
        ...where,
        role: "USER",
      },
      orderBy: { createdAt: "desc" },
      skip: (requestedPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        username: true,
        email: true,
        image: true,
        role: true,
        isActive: true,
        emailVerified: true,
        createdAt: true,
        profile: {
          select: {
            name: true,
            phone: true,
            city: true,
          },
        },
        _count: {
          select: {
            orders: true,
            matrimonialPurchases: true,
            serviceRequests: true,
          },
        },
      },
    }),

    prisma.user.count({ where }),
    prisma.user.count({ where: { isActive: true } }),
    prisma.user.count({ where: { isActive: false } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalUsers / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);

  const firstResult = totalUsers === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastResult = Math.min(page * PAGE_SIZE, totalUsers);

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f2e8] p-4 dark:bg-[#1b0909] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c201d] via-[#861d1a] to-[#a80707] p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-4 -top-16 h-52 w-52 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-32 w-32 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative">
          <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            <ShieldCheck size={15} />
            User Administration
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Users Management
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
                Manage registered users, account permissions, verification
                status, and customer activity.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold">
              <Users size={18} className="text-amber-300" />
              {totalUsers.toLocaleString("en-IN")} matching users
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Users"
          value={totalUsers}
          description="Users matching current filters"
          icon={Users}
          accent="maroon"
        />
        <StatCard
          title="Active Users"
          value={activeUsers}
          description="Currently active accounts"
          icon={UserRound}
          accent="green"
        />
        <StatCard
          title="Inactive Users"
          value={inactiveUsers}
          description="Currently inactive accounts"
          icon={UserX}
          accent="orange"
        />
      </div>

      {/* Filters */}
      <section className="overflow-hidden rounded-2xl border border-[#eadfd2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="flex items-center gap-3 border-b border-[#f0e7dd] px-5 py-4 dark:border-[#57302b]">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#a80707]/10 text-[#a80707] dark:bg-red-950/50 dark:text-red-400">
            <Filter size={17} />
          </div>
          <div>
            <h2 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
              Search & Filters
            </h2>
            <p className="text-xs text-[#967b70]">
              Find users by name, email, username, role or account status
            </p>
          </div>
        </div>

        <form className="flex flex-col gap-3 p-5 lg:flex-row">
          <div className="relative min-w-0 flex-1">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a28b7c]"
            />
            <input
              name="q"
              defaultValue={q}
              placeholder="Search name, email, username..."
              className="h-11 w-full rounded-xl border border-[#e5d7c9] bg-[#fdfaf6] pl-10 pr-4 text-sm text-[#5c201d] outline-none transition placeholder:text-[#b9a394] focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#57302b] dark:bg-[#351716] dark:text-[#f8e8d0]"
            />
          </div>

          <select
            name="role"
            defaultValue={role}
            className="h-11 rounded-xl border border-[#e5d7c9] bg-[#fdfaf6] px-4 text-sm font-medium text-[#5c201d] outline-none focus:border-[#a80707] dark:border-[#57302b] dark:bg-[#351716] dark:text-[#f8e8d0]"
          >
            <option value="ALL">All Roles</option>
            <option value="USER">User</option>
            <option value="STAFF">Staff</option>
            <option value="ADMIN">Admin</option>
            <option value="SUPER_ADMIN">Super Admin</option>
          </select>

          <select
            name="status"
            defaultValue={status}
            className="h-11 rounded-xl border border-[#e5d7c9] bg-[#fdfaf6] px-4 text-sm font-medium text-[#5c201d] outline-none focus:border-[#a80707] dark:border-[#57302b] dark:bg-[#351716] dark:text-[#f8e8d0]"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8d0808] to-[#b30d0d] px-6 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Search size={16} />
            Search
          </button>

          <Link
            href="/admin/users"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#eadfd2] px-4 text-sm font-semibold text-[#765e52] transition hover:bg-[#f7f2e8] dark:border-[#57302b] dark:text-[#d1b9a8] dark:hover:bg-[#351716]"
          >
            <X size={15} />
            Reset
          </Link>
        </form>

        {(q || role !== "ALL" || status !== "ALL") && (
          <div className="flex flex-wrap items-center gap-2 border-t border-[#f0e7dd] px-5 py-3 dark:border-[#57302b]">
            <span className="text-xs font-semibold text-[#967b70]">
              Active filters:
            </span>

            {q && (
              <span className="rounded-full bg-[#a80707]/10 px-3 py-1 text-xs font-semibold text-[#a80707] dark:bg-red-950/50 dark:text-red-400">
                Search: {q}
              </span>
            )}

            {role !== "ALL" && (
              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-950/50 dark:text-purple-400">
                Role: {formatRole(role)}
              </span>
            )}

            {status !== "ALL" && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">
                Status: {status}
              </span>
            )}
          </div>
        )}
      </section>

      {/* Users Table */}
      <section className="overflow-hidden rounded-2xl border border-[#eadfd2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0e7dd] px-5 py-4 dark:border-[#57302b]">
          <div>
            <h2 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
              Registered Users
            </h2>
            <p className="mt-1 text-xs text-[#967b70]">
              Account details and customer information
            </p>
          </div>

          <span className="rounded-lg bg-[#f7f2e8] px-3 py-2 text-xs font-bold text-[#765e52] dark:bg-[#351716] dark:text-[#d1b9a8]">
            {users.length} records on this page
          </span>
        </div>

        {users.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f7f2e8] text-[#a28b7c] dark:bg-[#351716]">
              <Users size={29} />
            </div>
            <h3 className="mt-4 font-bold text-[#5c201d] dark:text-[#f8e8d0]">
              No users found
            </h3>
            <p className="mt-1 text-sm text-[#967b70]">
              Try changing your search terms or filters.
            </p>
            <Link
              href="/admin/users"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#a80707] hover:underline dark:text-amber-400"
            >
              Clear all filters
              <ArrowUpRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-[#f7f2e8] text-[10px] font-bold uppercase tracking-wider text-[#967b70] dark:bg-[#351716] dark:text-[#c5a99a]">
                <tr>
                  <th className="px-5 py-4">User</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Account Status</th>
                  <th className="px-5 py-4">Email Verification</th>
                  <th className="px-5 py-4">Orders</th>
                  <th className="px-5 py-4">Joined</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f0e7dd] dark:divide-[#57302b]">
                {users.map((user) => {
                  const displayName =
                    user.profile?.name || user.username || "Unnamed User";

                  return (
                    <tr
                      key={user.id}
                      className="transition hover:bg-[#fdfaf6] dark:hover:bg-[#351716]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#eadfd2] bg-gradient-to-br from-[#f7e8d6] to-[#f1d3bd] text-sm font-extrabold text-[#8d2922] dark:border-[#57302b] dark:from-[#49201b] dark:to-[#6c2920] dark:text-amber-300">
                            {user.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={user.image}
                                alt={displayName}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              displayName.charAt(0).toUpperCase()
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
                              {displayName}
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#967b70]">
                              <Mail size={12} />
                              {user.email}
                            </p>

                            {user.profile?.phone && (
                              <p className="mt-1 text-[11px] text-[#a28b7c]">
                                {user.profile.phone}
                              </p>
                            )}

                            {user.profile?.city && (
                              <p className="mt-1 flex items-center gap-1 text-[11px] text-[#a28b7c]">
                                <MapPin size={11} />
                                {user.profile.city}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <RoleBadge role={user.role} />
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge active={user.isActive} />
                      </td>

                      <td className="px-5 py-4">
                        <VerificationBadge
                          verified={Boolean(user.emailVerified)}
                        />
                      </td>

                      <td className="px-5 py-4">
                        <div className="inline-flex min-w-10 items-center justify-center rounded-lg bg-blue-50 px-3 py-2 font-bold text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
                          {user._count.orders}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#765e52] dark:text-[#d1b9a8]">
                          <CalendarDays
                            size={14}
                            className="text-[#a80707] dark:text-amber-400"
                          />
                          {formatDate(user.createdAt)}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/admin/users/${user.id}`}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#eadfd2] bg-white px-3 py-2 text-xs font-bold text-[#8d2922] transition hover:border-[#a80707] hover:bg-[#a80707] hover:text-white dark:border-[#57302b] dark:bg-[#351716] dark:text-amber-400 dark:hover:border-amber-500 dark:hover:bg-amber-500 dark:hover:text-[#1b0909]"
                        >
                          View Details
                          <ArrowUpRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Table footer */}
        {users.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f0e7dd] px-5 py-4 dark:border-[#57302b]">
            <p className="text-xs text-[#967b70]">
              Showing{" "}
              <span className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
                {firstResult}–{lastResult}
              </span>{" "}
              of{" "}
              <span className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
                {totalUsers}
              </span>{" "}
              users
            </p>

            <div className="text-xs text-[#967b70]">
              Sorted by newest registrations
            </div>
          </div>
        )}
      </section>

      {/* Pagination */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#eadfd2] bg-white p-4 dark:border-[#57302b] dark:bg-[#2b1110] sm:flex-row sm:items-center sm:px-5">
        <div>
          <p className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
            Page {page} of {totalPages}
          </p>
          <p className="mt-1 text-xs text-[#967b70]">
            {PAGE_SIZE} users per page
          </p>
        </div>

        <div className="flex items-center gap-2">
          {page > 1 ? (
            <Link
              href={buildUrl(params, page - 1)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#eadfd2] px-4 text-sm font-semibold text-[#765e52] transition hover:bg-[#f7f2e8] dark:border-[#57302b] dark:text-[#d1b9a8] dark:hover:bg-[#351716]"
            >
              <ChevronLeft size={16} />
              Previous
            </Link>
          ) : (
            <span className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl border border-[#eadfd2] px-4 text-sm font-semibold text-[#c4b6a9] dark:border-[#57302b] dark:text-[#765e52]">
              <ChevronLeft size={16} />
              Previous
            </span>
          )}

          {page < totalPages ? (
            <Link
              href={buildUrl(params, page + 1)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#8d0808] to-[#b30d0d] px-4 text-sm font-bold text-white shadow-sm transition hover:shadow-md"
            >
              Next
              <ChevronRight size={16} />
            </Link>
          ) : (
            <span className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl border border-[#eadfd2] px-4 text-sm font-semibold text-[#c4b6a9] dark:border-[#57302b] dark:text-[#765e52]">
              Next
              <ChevronRight size={16} />
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eadfd2] pt-4 text-xs text-[#a28b7c] dark:border-[#57302b]">
        <span>Refinix Solutions · User Administration</span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck size={13} />
          Restricted Admin Area
        </span>
      </div>
    </div>
  );
}
