import { getCurrentUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import {
  UserRound,
  ShoppingBag,
  Settings,
  ArrowUpRight,
  LayoutDashboard,
  ShieldCheck,
  Mail,
  CreditCard,
  Stars,
} from "lucide-react";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const displayName = user.username || "User";
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-500">
              My Account / Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Welcome, {displayName}!
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your account and access your services from here.
            </p>
          </div>

          <Link
            href="/dashboard/profile"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            <UserRound className="h-4 w-4" />
            My Profile
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-700 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="text-sm font-medium text-slate-300">
                YOUR PERSONAL DASHBOARD
              </span>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                Good to see you again!
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                Everything related to your account is organized in one place.
                Explore your profile and manage your account details.
              </p>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-bold">
              {initials}
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">
            Quick Access
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <DashboardCard
              title="My Profile"
              description="View and update your personal information."
              href="/dashboard/profile"
              icon={<UserRound className="h-6 w-6" />}
            />

            <DashboardCard
              title="My Orders"
              description="View your orders and track their status."
              href="/dashboard/orders"
              icon={<ShoppingBag className="h-6 w-6" />}
            />

            <DashboardCard
              title="My Kundali"
              description="View your birth chart, planetary positions and Kundali reports."
              href="/dashboard/kundali"
              icon={<Stars className="h-6 w-6" />}
            />

            <DashboardCard
              title="Account Settings"
              description="Manage your account preferences and security."
              href="/dashboard/settings"
              icon={<Settings className="h-6 w-6" />}
            />

            <DashboardCard
              title="Payment History"
              description="View your transactions, payment status, and Razorpay details."
              href="/dashboard/payments"
              icon={<CreditCard className="h-6 w-6" />}
            />

            <DashboardCard
              title="Matrimonial"
              description="Manage your matrimonial profile, discover matches and explore membership options."
              href="/dashboard/matrimonial"
              icon={<HeartHandshake className="h-6 w-6" />}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <LayoutDashboard className="h-5 w-5" />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">Account Overview</h2>
              <p className="text-sm text-slate-500">
                Your registered account information
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <UserRound className="mt-1 h-5 w-5 text-slate-400" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Username
                </p>
                <p className="mt-1 font-medium text-slate-800">
                  {user.username || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 text-slate-400" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Email Address
                </p>
                <p className="mt-1 break-all font-medium text-slate-800">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 text-slate-400" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Account Role
                </p>
                <p className="mt-1 font-medium text-slate-800">{user.role}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function DashboardCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-slate-100 p-3 text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white">
          {icon}
        </div>

        <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:text-slate-900" />
      </div>

      <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </Link>
  );
}
