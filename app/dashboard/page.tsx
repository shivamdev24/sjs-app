// import { getCurrentUser } from "@/lib/auth/session";
// import { redirect } from "next/navigation";
// import Link from "next/link";
// import { HeartHandshake } from "lucide-react";
// import {
//   UserRound,
//   ShoppingBag,
//   Settings,
//   ArrowUpRight,
//   LayoutDashboard,
//   ShieldCheck,
//   Mail,
//   CreditCard,
//   Stars,
// } from "lucide-react";

// export default async function DashboardPage() {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   const displayName = user.username || "User";
//   const initials = displayName
//     .split(" ")
//     .map((part) => part[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();

//   return (
//     <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl space-y-8">
//         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <p className="text-sm font-medium text-slate-500">
//               My Account / Dashboard
//             </p>
//             <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
//               Welcome, {displayName}!
//             </h1>
//             <p className="mt-2 text-sm text-slate-500">
//               Manage your account and access your services from here.
//             </p>
//           </div>

//           <Link
//             href="/dashboard/profile"
//             className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
//           >
//             <UserRound className="h-4 w-4" />
//             My Profile
//             <ArrowUpRight className="h-4 w-4" />
//           </Link>
//         </div>

//         <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-700 p-6 text-white shadow-sm sm:p-8">
//           <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
//             <div>
//               <span className="text-sm font-medium text-slate-300">
//                 YOUR PERSONAL DASHBOARD
//               </span>
//               <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
//                 Good to see you again!
//               </h2>
//               <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
//                 Everything related to your account is organized in one place.
//                 Explore your profile and manage your account details.
//               </p>
//             </div>

//             <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-bold">
//               {initials}
//             </div>
//           </div>
//         </section>

//         <section>
//           <h2 className="mb-4 text-lg font-bold text-slate-900">
//             Quick Access
//           </h2>

//           <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//             <DashboardCard
//               title="My Profile"
//               description="View and update your personal information."
//               href="/dashboard/profile"
//               icon={<UserRound className="h-6 w-6" />}
//             />

//             <DashboardCard
//               title="My Orders"
//               description="View your orders and track their status."
//               href="/dashboard/orders"
//               icon={<ShoppingBag className="h-6 w-6" />}
//             />

//             <DashboardCard
//               title="My Kundali"
//               description="View your birth chart, planetary positions and Kundali reports."
//               href="/dashboard/kundali"
//               icon={<Stars className="h-6 w-6" />}
//             />

//             <DashboardCard
//               title="Account Settings"
//               description="Manage your account preferences and security."
//               href="/dashboard/settings"
//               icon={<Settings className="h-6 w-6" />}
//             />

//             <DashboardCard
//               title="Payment History"
//               description="View your transactions, payment status, and Razorpay details."
//               href="/dashboard/payments"
//               icon={<CreditCard className="h-6 w-6" />}
//             />

//             <DashboardCard
//               title="Matrimonial"
//               description="Manage your matrimonial profile, discover matches and explore membership options."
//               href="/dashboard/matrimonial"
//               icon={<HeartHandshake className="h-6 w-6" />}
//             />
//           </div>
//         </section>

//         <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//           <div className="mb-6 flex items-center gap-3">
//             <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
//               <LayoutDashboard className="h-5 w-5" />
//             </div>

//             <div>
//               <h2 className="font-bold text-slate-900">Account Overview</h2>
//               <p className="text-sm text-slate-500">
//                 Your registered account information
//               </p>
//             </div>
//           </div>

//           <div className="grid gap-6 sm:grid-cols-2">
//             <div className="flex items-start gap-3">
//               <UserRound className="mt-1 h-5 w-5 text-slate-400" />
//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                   Username
//                 </p>
//                 <p className="mt-1 font-medium text-slate-800">
//                   {user.username || "Not provided"}
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-start gap-3">
//               <Mail className="mt-1 h-5 w-5 text-slate-400" />
//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                   Email Address
//                 </p>
//                 <p className="mt-1 break-all font-medium text-slate-800">
//                   {user.email}
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-start gap-3">
//               <ShieldCheck className="mt-1 h-5 w-5 text-slate-400" />
//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                   Account Role
//                 </p>
//                 <p className="mt-1 font-medium text-slate-800">{user.role}</p>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }

// function DashboardCard({
//   title,
//   description,
//   href,
//   icon,
// }: {
//   title: string;
//   description: string;
//   href: string;
//   icon: React.ReactNode;
// }) {
//   return (
//     <Link
//       href={href}
//       className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
//     >
//       <div className="flex items-center justify-between">
//         <div className="rounded-xl bg-slate-100 p-3 text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white">
//           {icon}
//         </div>

//         <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:text-slate-900" />
//       </div>

//       <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
//       <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
//     </Link>
//   );
// }

import { getCurrentUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  HeartHandshake,
  UserRound,
  ShoppingBag,
  Settings,
  ArrowUpRight,
  LayoutDashboard,
  ShieldCheck,
  Mail,
  CreditCard,
  Stars,
  Sparkles,
  ChevronRight,
  CircleUserRound,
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
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-7 text-[#252b38] sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#a18448]">
              <LayoutDashboard size={14} />
              My Account
              <ChevronRight size={13} />
              <span className="text-[#888477]">Dashboard</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#252b38] sm:text-4xl">
              Welcome back, {displayName}
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#858274]">
              Your personal space to manage orders, services and account
              details.
            </p>
          </div>

          <Link
            href="/dashboard/profile"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3a4354]"
          >
            <UserRound size={17} />
            My Profile
            <ArrowUpRight size={16} />
          </Link>
        </header>

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-[#202737] text-white shadow-[0_18px_50px_rgba(31,39,55,0.12)]">
          <div className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-8 -top-24 h-72 w-72 rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-[#a18448]/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 p-7 sm:flex-row sm:items-center sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c7aa6b]/30 bg-[#c7aa6b]/10 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#dfc58d]">
                <Sparkles size={13} />
                Your personal dashboard
              </span>

              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Everything you need,
                <span className="block text-[#d6bd82]">all in one place.</span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                Manage your personal information, track purchases, explore your
                Kundali and access your services with ease.
              </p>

              <Link
                href="/dashboard/profile"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#d6bd82] px-5 py-3 text-sm font-bold text-[#252b38] transition hover:bg-[#e7d29f]"
              >
                Explore your account
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm sm:flex-col sm:items-center sm:gap-3 sm:px-8 sm:py-7">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6bd82]/40 bg-[#d6bd82]/15 text-2xl font-bold text-[#e6d3a8] sm:h-20 sm:w-20 sm:text-3xl">
                {initials}
              </div>

              <div className="sm:text-center">
                <p className="font-semibold text-white">{displayName}</p>
                <p className="mt-1 text-xs text-slate-400">Your account</p>
              </div>

              <div className="hidden items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#d6bd82] sm:flex">
                <ShieldCheck size={13} />
                Member
              </div>
            </div>
          </div>
        </section>

        {/* Quick access */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#a18448]">
                Navigate
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#252b38]">
                Quick Access
              </h2>
              <p className="mt-1 text-sm text-[#858274]">
                Everything you can do from your account.
              </p>
            </div>

            <span className="text-xs font-medium text-[#999486]">
              06 available sections
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <DashboardCard
              title="My Profile"
              description="View and update your personal information and profile details."
              href="/dashboard/profile"
              icon={<UserRound size={22} />}
              number="01"
            />

            <DashboardCard
              title="My Orders"
              description="View your purchases, order details and delivery status."
              href="/dashboard/orders"
              icon={<ShoppingBag size={22} />}
              number="02"
            />

            <DashboardCard
              title="My Kundali"
              description="Access your birth chart, planetary positions and Kundali reports."
              href="/dashboard/kundali"
              icon={<Stars size={22} />}
              number="03"
              featured
            />

            <DashboardCard
              title="Account Settings"
              description="Manage your account preferences and security settings."
              href="/dashboard/settings"
              icon={<Settings size={22} />}
              number="04"
            />

            <DashboardCard
              title="Payment History"
              description="Review your transactions, payment status and payment records."
              href="/dashboard/payments"
              icon={<CreditCard size={22} />}
              number="05"
            />

            <DashboardCard
              title="Matrimonial"
              description="Manage your matrimonial profile, discover matches and explore memberships."
              href="/dashboard/matrimonial"
              icon={<HeartHandshake size={22} />}
              number="06"
              featured
            />
          </div>
        </section>

        {/* Account information */}
        <section className="overflow-hidden rounded-[26px] border border-[#eae6dc] bg-white shadow-[0_8px_30px_rgba(37,43,56,0.035)]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#efede7] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f0e4] text-[#a18448]">
                <CircleUserRound size={23} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#252b38]">
                  Account Overview
                </h2>
                <p className="mt-1 text-xs text-[#918d81]">
                  Your registered account information
                </p>
              </div>
            </div>

            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#9b7c3e] transition hover:text-[#715725]"
            >
              Edit profile
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
            <AccountInfo
              icon={<UserRound size={18} />}
              label="Username"
              value={user.username || "Not provided"}
            />

            <AccountInfo
              icon={<Mail size={18} />}
              label="Email address"
              value={user.email}
            />

            <AccountInfo
              icon={<ShieldCheck size={18} />}
              label="Account role"
              value={String(user.role)}
            />
          </div>
        </section>

        {/* Footer note */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#eae6dc] bg-[#f1eee5] px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck size={18} className="shrink-0 text-[#a18448]" />
            <p className="text-xs leading-5 text-[#777466]">
              Your account information is managed securely.
            </p>
          </div>

          <Link
            href="/dashboard/settings"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#806733] transition hover:text-[#4c3b1b]"
          >
            Account settings
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </main>
  );
}

function DashboardCard({
  title,
  description,
  href,
  icon,
  number,
  featured = false,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  number: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-[205px] flex-col overflow-hidden rounded-[22px] border border-[#eae6dc] bg-white p-6 shadow-[0_4px_18px_rgba(37,43,56,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#d6c49c] hover:shadow-[0_14px_35px_rgba(37,43,56,0.08)]"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#f5f0e4] opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 ${
            featured
              ? "bg-[#f5f0e4] text-[#a18448] group-hover:bg-[#252b38] group-hover:text-[#dfc58d]"
              : "bg-[#f3f3f0] text-[#687080] group-hover:bg-[#252b38] group-hover:text-white"
          }`}
        >
          {icon}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-semibold tracking-widest text-[#c3bdae]">
            {number}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eeeae1] text-[#a39c8d] transition group-hover:border-[#d6bd82] group-hover:bg-[#d6bd82] group-hover:text-[#252b38]">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>

      <div className="relative mt-6">
        <h3 className="text-base font-bold text-[#252b38] transition group-hover:text-[#94753b]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#858274]">{description}</p>
      </div>
    </Link>
  );
}

function AccountInfo({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-4 border-b border-[#efede7] p-6 last:border-b-0 sm:p-7 lg:border-b-0 lg:border-r lg:last:border-r-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f3ed] text-[#9b8453]">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#a09a8d]">
          {label}
        </p>

        <p className="mt-2 break-words text-sm font-semibold text-[#343a46]">
          {value}
        </p>
      </div>
    </div>
  );
}
