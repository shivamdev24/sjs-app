// import { redirect } from "next/navigation";

// import { getCurrentUser } from "@/lib/auth/session";
// import { Role } from "@/generated/prisma/client";

// import { StaffForm } from "@/components/staff/staff-form";

// export default async function NewStaffPage() {
//   const user = await getCurrentUser();

//   if (!user || !user.isActive) {
//     redirect("/login");
//   }

//   if (user.role !== Role.ADMIN && user.role !== Role.SUPER_ADMIN) {
//     redirect("/admin");
//   }

//   return (
//     <div className="mx-auto w-full max-w-3xl space-y-6 p-6">
//       <div className="space-y-1">
//         <h1 className="text-2xl font-bold tracking-tight">Add Staff Member</h1>

//         <p className="text-sm text-muted-foreground">
//           Create and configure a new SJS staff account.
//         </p>
//       </div>

//       <StaffForm currentUserRole={user.role} />
//     </div>
//   );
// }

import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import { Role } from "@/generated/prisma/client";

import { StaffForm } from "@/components/staff/staff-form";

export default async function NewStaffPage() {
  const user = await getCurrentUser();

  if (!user || !user.isActive) {
    redirect("/login");
  }

  if (user.role !== Role.ADMIN && user.role !== Role.SUPER_ADMIN) {
    redirect("/admin");
  }

  const canCreateAdmin = user.role === Role.SUPER_ADMIN;

  return (
    <main className="min-h-screen bg-[#f7f2e8] px-4 py-6 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e8d0] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-7">
        <Link
          href="/admin/staff"
          className="inline-flex items-center gap-2 rounded-full border border-[#d9c5a4] bg-white/80 px-4 py-2 text-sm font-semibold text-[#7b3028] shadow-sm transition hover:border-[#a80707] hover:bg-[#fff8ec] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f2b84b] dark:hover:bg-[#391715]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Staff Management
        </Link>

        <section className="relative overflow-hidden rounded-3xl border border-[#e4d2b5] bg-gradient-to-br from-white via-[#fff8ec] to-[#f3e3c7] p-6 shadow-sm dark:border-[#57302b] dark:from-[#351513] dark:via-[#2b1110] dark:to-[#1f0c0b] sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-[#d9a441]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#a80707]/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d7b66f]/60 bg-[#f7e9c9] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#8a5a12] dark:border-[#8d6328] dark:bg-[#4a3015] dark:text-[#f2c56c]">
                <UserPlus className="h-3.5 w-3.5" />
                Staff Administration
              </div>

              <div>
                <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                  Add Staff Member
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#87645a] dark:text-[#c9a99a] sm:text-base">
                  Create a staff account, configure permissions, and securely
                  provide the new team member with their login credentials.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#765047] dark:bg-white/5 dark:text-[#e5c7b4]">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Secure account creation
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#765047] dark:bg-white/5 dark:text-[#e5c7b4]">
                  <Users className="h-3.5 w-3.5 text-[#a80707] dark:text-[#f2b84b]" />
                  Role-based access
                </span>
              </div>
            </div>

            <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-[#dfc58e] bg-gradient-to-br from-[#a80707] to-[#641b18] text-white shadow-xl shadow-[#7a201a]/20 dark:border-[#80552a] sm:flex">
              <UserPlus className="h-12 w-12" />
            </div>
          </div>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-[#ead9bd] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fce8e4] text-[#a80707] dark:bg-[#4a201c] dark:text-[#ff9b88]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold">Staff account</p>
              <p className="text-xs text-[#96766a] dark:text-[#c4a296]">
                Create a new team member profile
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#ead9bd] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fbf0d8] text-[#a56d12] dark:bg-[#493315] dark:text-[#f2b84b]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold">Permission level</p>
              <p className="text-xs text-[#96766a] dark:text-[#c4a296]">
                {canCreateAdmin
                  ? "You can create Staff and Admin accounts"
                  : "You can create Staff accounts"}
              </p>
            </div>
          </div>
        </div>

        <section className="overflow-hidden rounded-3xl border border-[#e4d2b5] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="flex items-center justify-between gap-4 border-b border-[#eee1cd] px-5 py-5 dark:border-[#57302b] sm:px-7">
            <div>
              <h2 className="text-lg font-bold">Account Information</h2>
              <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
                Enter the personal details and access settings.
              </p>
            </div>
            <div className="hidden items-center gap-1 text-xs font-semibold text-[#a56d12] sm:flex">
              <span>Staff Setup</span>
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>

          <div className="p-4 sm:p-7">
            <StaffForm currentUserRole={user.role} />
          </div>
        </section>
      </div>
    </main>
  );
}
