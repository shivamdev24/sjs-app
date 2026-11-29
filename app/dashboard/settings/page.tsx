import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  CreditCard,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import { settingsLogoutAction } from "@/actions/settings/actions";
import PasswordForm from "./PasswordForm";

export default async function SettingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const displayName = user.username || "User";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div>
          <Link
            href="/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>

          <p className="text-sm font-medium text-slate-500">
            My Account / Settings
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Account Settings
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Manage your account security and preferences.
          </p>
        </div>

        {/* Account information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
              <UserRound className="h-5 w-5" />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">Account Information</h2>
              <p className="text-sm text-slate-500">
                Your registered account details.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Username
              </p>
              <p className="mt-2 font-medium text-slate-800">{displayName}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Email address
              </p>
              <p className="mt-2 break-all font-medium text-slate-800">
                {user.email}
              </p>

              <div className="mt-2 flex items-center gap-1.5">
                {user.emailVerified ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs font-medium text-emerald-700">
                      Email verified
                    </span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4 text-amber-600" />
                    <span className="text-xs font-medium text-amber-700">
                      Email not verified
                    </span>
                  </>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Account role
              </p>
              <p className="mt-2 font-medium text-slate-800">{user.role}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Account status
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-sm font-medium text-emerald-700">
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <Link
              href="/dashboard/profile/edit"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-slate-950"
            >
              Edit profile
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Security */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">Security</h2>
              <p className="text-sm text-slate-500">
                Keep your account protected with a strong password.
              </p>
            </div>
          </div>

          <div className="mb-6 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              Change your password
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use at least 8 characters. You must enter your current password to
              make this change.
            </p>
          </div>

          <PasswordForm />
        </section>

        {/* Other settings */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-6">
            <h2 className="font-bold text-slate-900">More Settings</h2>
            <p className="mt-1 text-sm text-slate-500">
              Access other account features.
            </p>
          </div>

          <Link
            href="/dashboard/payments"
            className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-5 transition hover:bg-slate-50"
          >
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Payment History
                </p>
                <p className="text-xs text-slate-500">
                  View your transactions and payment records.
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-400" />
          </Link>

          <Link
            href="/help"
            className="flex items-center justify-between gap-3 px-6 py-5 transition hover:bg-slate-50"
          >
            <div className="flex items-center gap-3">
              <CircleHelp className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Help & Support
                </p>
                <p className="text-xs text-slate-500">
                  Get assistance with your account.
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-400" />
          </Link>
        </section>

        {/* Logout */}
        <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <LogOut className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">Sign out</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Sign out of your current account on this device.
                </p>
              </div>
            </div>

            <form action={settingsLogoutAction}>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
