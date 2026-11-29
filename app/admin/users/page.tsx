import Link from "next/link";
import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

interface Props {
  searchParams: Promise<{
    q?: string;
    role?: string;
    status?: string;
    page?: string;
  }>;
}

const PAGE_SIZE = 20;

export default async function AdminUsersPage({ searchParams }: Props) {
  await requireBannerAdmin();

  const params = await searchParams;

  const q = params.q?.trim() || "";
  const role = params.role || "ALL";
  const status = params.status || "ALL";
  const page = Math.max(1, Number(params.page) || 1);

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
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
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

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-sm text-muted-foreground">
            Manage registered users and their account information.
          </p>
        </div>

        <div className="text-sm text-muted-foreground">
          {totalUsers} matching users
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3 bg-white">
        <StatCard title="Total Users" value={totalUsers} />
        <StatCard title="Active Users" value={activeUsers} />
        <StatCard title="Inactive Users" value={inactiveUsers} />
      </div>

      {/* Filters */}
      <form className="flex flex-wrap gap-3 rounded-lg border p-4 bg-white">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search name, email, username..."
          className="h-10 min-w-[220px] flex-1 rounded-md border px-3 text-sm"
        />

        <select
          name="role"
          defaultValue={role}
          className="h-10 rounded-md border px-3 text-sm"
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
          className="h-10 rounded-md border px-3 text-sm"
        >
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>

        <button
          type="submit"
          className="h-10 rounded-md bg-primary px-5 text-sm text-primary-foreground"
        >
          Search
        </button>

        <Link
          href="/admin/users"
          className="flex h-10 items-center rounded-md border px-4 text-sm"
        >
          Reset
        </Link>
      </form>

      {/* Users table */}
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm bg-white">
          <thead className="bg-muted/50">
            <tr className="text-left">
              <th className="p-4">User</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Email Verified</th>
              <th className="p-4">Orders</th>
              <th className="p-4">Joined</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t">
                <td className="p-4">
                  <div className="font-medium">
                    {user.profile?.name || user.username || "Unnamed User"}
                  </div>

                  <div className="text-muted-foreground">{user.email}</div>

                  {user.profile?.phone && (
                    <div className="text-xs text-muted-foreground">
                      {user.profile.phone}
                    </div>
                  )}
                </td>

                <td className="p-4">
                  <RoleBadge role={user.role} />
                </td>

                <td className="p-4">
                  <StatusBadge active={user.isActive} />
                </td>

                <td className="p-4">
                  {user.emailVerified ? (
                    <span className="text-green-600">Verified</span>
                  ) : (
                    <span className="text-muted-foreground">Not verified</span>
                  )}
                </td>

                <td className="p-4">{user._count.orders}</td>

                <td className="p-4">
                  {user.createdAt.toLocaleDateString("en-IN")}
                </td>

                <td className="p-4">
                  <Link
                    href={`/admin/users/${user.id}`}
                    className="font-medium text-primary hover:underline"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="p-10 text-center text-muted-foreground"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </p>

        <div className="flex gap-2">
          {page > 1 && (
            <Link
              href={buildUrl(params, page - 1)}
              className="rounded-md border px-4 py-2 text-sm"
            >
              Previous
            </Link>
          )}

          {page < totalPages && (
            <Link
              href={buildUrl(params, page + 1)}
              className="rounded-md border px-4 py-2 text-sm"
            >
              Next
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-lg border p-5">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}

function RoleBadge({ role }: { role: string }) {
  return (
    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
      {role.replace("_", " ")}
    </span>
  );
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      }`}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );
}

function buildUrl(
  params: { q?: string; role?: string; status?: string },
  page: number,
) {
  const search = new URLSearchParams();

  if (params.q) search.set("q", params.q);
  if (params.role) search.set("role", params.role);
  if (params.status) search.set("status", params.status);

  search.set("page", String(page));

  return `/admin/users?${search.toString()}`;
}
