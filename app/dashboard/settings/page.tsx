// import { redirect } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   ArrowUpRight,
//   Bell,
//   CheckCircle2,
//   ChevronRight,
//   CircleHelp,
//   CreditCard,
//   LogOut,
//   Mail,
//   ShieldCheck,
//   UserRound,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import { settingsLogoutAction } from "@/actions/settings/actions";
// import PasswordForm from "./PasswordForm";

// export default async function SettingsPage() {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   const displayName = user.username || "User";

//   return (
//     <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-5xl space-y-8">
//         {/* Header */}
//         <div>
//           <Link
//             href="/dashboard"
//             className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to dashboard
//           </Link>

//           <p className="text-sm font-medium text-slate-500">
//             My Account / Settings
//           </p>

//           <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
//             Account Settings
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-slate-500">
//             Manage your account security and preferences.
//           </p>
//         </div>

//         {/* Account information */}
//         <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
//               <UserRound className="h-5 w-5" />
//             </div>

//             <div>
//               <h2 className="font-bold text-slate-900">Account Information</h2>
//               <p className="text-sm text-slate-500">
//                 Your registered account details.
//               </p>
//             </div>
//           </div>

//           <div className="mt-6 grid gap-6 sm:grid-cols-2">
//             <div>
//               <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
//                 Username
//               </p>
//               <p className="mt-2 font-medium text-slate-800">{displayName}</p>
//             </div>

//             <div>
//               <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
//                 Email address
//               </p>
//               <p className="mt-2 break-all font-medium text-slate-800">
//                 {user.email}
//               </p>

//               <div className="mt-2 flex items-center gap-1.5">
//                 {user.emailVerified ? (
//                   <>
//                     <CheckCircle2 className="h-4 w-4 text-emerald-600" />
//                     <span className="text-xs font-medium text-emerald-700">
//                       Email verified
//                     </span>
//                   </>
//                 ) : (
//                   <>
//                     <Mail className="h-4 w-4 text-amber-600" />
//                     <span className="text-xs font-medium text-amber-700">
//                       Email not verified
//                     </span>
//                   </>
//                 )}
//               </div>
//             </div>

//             <div>
//               <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
//                 Account role
//               </p>
//               <p className="mt-2 font-medium text-slate-800">{user.role}</p>
//             </div>

//             <div>
//               <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
//                 Account status
//               </p>
//               <div className="mt-2 flex items-center gap-2">
//                 <span className="h-2 w-2 rounded-full bg-emerald-500" />
//                 <span className="text-sm font-medium text-emerald-700">
//                   Active
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="mt-6 border-t border-slate-100 pt-5">
//             <Link
//               href="/dashboard/profile/edit"
//               className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-slate-950"
//             >
//               Edit profile
//               <ArrowUpRight className="h-4 w-4" />
//             </Link>
//           </div>
//         </section>

//         {/* Security */}
//         <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//           <div className="mb-6 flex items-center gap-3">
//             <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
//               <ShieldCheck className="h-5 w-5" />
//             </div>

//             <div>
//               <h2 className="font-bold text-slate-900">Security</h2>
//               <p className="text-sm text-slate-500">
//                 Keep your account protected with a strong password.
//               </p>
//             </div>
//           </div>

//           <div className="mb-6 rounded-xl bg-slate-50 p-4">
//             <p className="text-sm font-semibold text-slate-800">
//               Change your password
//             </p>
//             <p className="mt-1 text-xs leading-5 text-slate-500">
//               Use at least 8 characters. You must enter your current password to
//               make this change.
//             </p>
//           </div>

//           <PasswordForm />
//         </section>

//         {/* Other settings */}
//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           <div className="border-b border-slate-100 p-6">
//             <h2 className="font-bold text-slate-900">More Settings</h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Access other account features.
//             </p>
//           </div>

//           <Link
//             href="/dashboard/payments"
//             className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-5 transition hover:bg-slate-50"
//           >
//             <div className="flex items-center gap-3">
//               <CreditCard className="h-5 w-5 text-slate-500" />
//               <div>
//                 <p className="text-sm font-semibold text-slate-800">
//                   Payment History
//                 </p>
//                 <p className="text-xs text-slate-500">
//                   View your transactions and payment records.
//                 </p>
//               </div>
//             </div>
//             <ChevronRight className="h-5 w-5 text-slate-400" />
//           </Link>

//           <Link
//             href="/help"
//             className="flex items-center justify-between gap-3 px-6 py-5 transition hover:bg-slate-50"
//           >
//             <div className="flex items-center gap-3">
//               <CircleHelp className="h-5 w-5 text-slate-500" />
//               <div>
//                 <p className="text-sm font-semibold text-slate-800">
//                   Help & Support
//                 </p>
//                 <p className="text-xs text-slate-500">
//                   Get assistance with your account.
//                 </p>
//               </div>
//             </div>
//             <ChevronRight className="h-5 w-5 text-slate-400" />
//           </Link>
//         </section>

//         {/* Logout */}
//         <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
//           <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//             <div className="flex items-start gap-3">
//               <div className="rounded-xl bg-red-50 p-3 text-red-600">
//                 <LogOut className="h-5 w-5" />
//               </div>

//               <div>
//                 <h2 className="font-bold text-slate-900">Sign out</h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Sign out of your current account on this device.
//                 </p>
//               </div>
//             </div>

//             <form action={settingsLogoutAction}>
//               <button
//                 type="submit"
//                 className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
//               >
//                 <LogOut className="h-4 w-4" />
//                 Sign out
//               </button>
//             </form>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }

import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  CreditCard,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
  Settings2,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import { settingsLogoutAction } from "@/actions/settings/actions";
import PasswordForm from "./PasswordForm";

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#741010]/[0.07] text-[#741010]">
        <Icon className="h-5 w-5" />
      </div>

      <div>
        <h2 className="text-base font-bold text-[#252b38]">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-gray-500">{description}</p>
      </div>
    </div>
  );
}

function AccountDetail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#eeeae3] bg-[#faf9f6] p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400">
        {label}
      </p>
      <div className="mt-2 text-sm font-semibold text-[#252b38]">
        {children}
      </div>
    </div>
  );
}

const cardClass =
  "rounded-3xl border border-[#eae6de] bg-white p-5 shadow-[0_4px_24px_rgba(37,43,56,0.035)] sm:p-7";

export default async function SettingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const displayName = user.username || "User";

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-7">
        {/* Header */}
        <header>
          <Link
            href="/dashboard"
            className="group inline-flex items-center gap-2 rounded-full border border-[#e9e5dc] bg-white px-3.5 py-2 text-xs font-semibold text-gray-600 shadow-sm transition hover:border-[#741010]/30 hover:text-[#741010]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Dashboard
          </Link>

          <div className="mt-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9b865c]">
              <Settings2 className="h-4 w-4" />
              My Account / Settings
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#252b38] sm:text-3xl">
              Account Settings
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Manage your account information, security and preferences.
            </p>
          </div>
        </header>

        {/* Account information */}
        <section className={cardClass}>
          <SectionHeading
            icon={UserRound}
            title="Account Information"
            description="Your registered account details."
          />

          <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-[#eeeae3] bg-[#faf9f6] p-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#741010] text-xl font-bold text-white shadow-lg shadow-[#741010]/10">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-lg font-bold text-[#252b38]">
                {displayName}
              </h3>

              <p className="mt-1 break-all text-sm text-gray-500">
                {user.email}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Active Account
                </span>

                {user.emailVerified ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified Email
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-700">
                    <Mail className="h-3 w-3" />
                    Email Not Verified
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <AccountDetail label="Username">{displayName}</AccountDetail>

            <AccountDetail label="Email Address">
              <span className="break-all">{user.email}</span>
            </AccountDetail>

            <AccountDetail label="Account Role">{user.role}</AccountDetail>

            <AccountDetail label="Account Status">
              <span className="inline-flex items-center gap-2 text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Active
              </span>
            </AccountDetail>
          </div>

          <div className="mt-6 border-t border-[#eeeae3] pt-5">
            <Link
              href="/dashboard/profile/edit"
              className="group inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#e9e5dc] bg-white px-4 py-2.5 text-sm font-bold text-[#252b38] transition hover:border-[#741010]/30 hover:text-[#741010]"
            >
              <UserRound className="h-4 w-4" />
              Edit Profile
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>

        {/* Security */}
        <section className={cardClass}>
          <SectionHeading
            icon={ShieldCheck}
            title="Security"
            description="Keep your account protected with a strong password."
          />

          <div className="mt-6 rounded-2xl border border-[#eeeae3] bg-[#faf9f6] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#741010] shadow-sm">
                <LockKeyhole className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm font-bold text-[#252b38]">
                  Change Your Password
                </p>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Use at least 8 characters. You must enter your current
                  password to make this change.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <PasswordForm />
          </div>
        </section>

        {/* Other settings */}
        <section className="overflow-hidden rounded-3xl border border-[#eae6de] bg-white shadow-[0_4px_24px_rgba(37,43,56,0.035)]">
          <div className="border-b border-[#eeeae3] p-5 sm:p-7">
            <SectionHeading
              icon={Settings2}
              title="More Settings"
              description="Access other account features and services."
            />
          </div>

          <Link
            href="/dashboard/payments"
            className="group flex items-center justify-between gap-3 border-b border-[#eeeae3] px-5 py-5 transition hover:bg-[#faf9f6] sm:px-7"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#741010]/[0.07] text-[#741010] transition group-hover:bg-[#741010] group-hover:text-white">
                <CreditCard className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-bold text-[#252b38]">
                  Payment History
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  View your transactions and payment records.
                </p>
              </div>
            </div>

            <ChevronRight className="h-5 w-5 shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#741010]" />
          </Link>

          <Link
            href="/help"
            className="group flex items-center justify-between gap-3 px-5 py-5 transition hover:bg-[#faf9f6] sm:px-7"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#741010]/[0.07] text-[#741010] transition group-hover:bg-[#741010] group-hover:text-white">
                <CircleHelp className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-bold text-[#252b38]">
                  Help & Support
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Get assistance with your account.
                </p>
              </div>
            </div>

            <ChevronRight className="h-5 w-5 shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#741010]" />
          </Link>
        </section>

        {/* Logout */}
        <section className="rounded-3xl border border-red-200/70 bg-white p-5 shadow-[0_4px_24px_rgba(37,43,56,0.025)] sm:p-7">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <LogOut className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-bold text-[#252b38]">Sign Out</h2>
                <p className="mt-1 text-sm leading-5 text-gray-500">
                  Sign out of your current account on this device.
                </p>
              </div>
            </div>

            <form action={settingsLogoutAction}>
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition hover:border-red-300 hover:bg-red-50 sm:w-auto"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </form>
          </div>
        </section>

        <div className="flex items-center justify-center gap-2 pb-2 text-center text-xs text-gray-400">
          <Sparkles className="h-3.5 w-3.5 text-[#9b865c]" />
          Your account security matters to us.
        </div>
      </div>
    </main>
  );
}
