// import Link from "next/link";
// import { headers } from "next/headers";
// import { redirect } from "next/navigation";
// import { Suspense } from "react";

// import { getCurrentUser } from "@/lib/auth/session";
// import { Role } from "@/generated/prisma/client";
// import { StaffTable } from "@/components/staff/staff-table";

// import type { StaffMember } from "@/components/staff/staff-table";
// import { decryptStaffPassword } from "@/lib/security/staff-password";

// type ApiStaff = {
//   id: string;
//   username: string | null;
//   email: string;
//   passwordEncrypted: string | null;
//   role: Role;
//   isActive: boolean;
//   emailVerified: string | null;
//   image: string | null;
//   mustChangePassword: boolean;
//   createdAt: string;
//   updatedAt: string;
//   profile: { phone: string | null } | null;
// };

// type StaffListResponse = {
//   success: boolean;
//   message?: string;
//   data?: ApiStaff[];
// };

// export default function StaffPage() {
//   return (
//     <div className="space-y-6 p-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight">
//             Staff Management
//           </h1>
//           <p className="text-muted-foreground">
//             Manage staff accounts and permissions.
//           </p>
//         </div>

//         <Link
//           href="/admin/staff/new"
//           className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
//         >
//           Add Staff
//         </Link>
//       </div>

//       <Suspense fallback={<div>Loading staff...</div>}>
//         <StaffList />
//       </Suspense>
//     </div>
//   );
// }

// async function StaffList() {
//   const currentUser = await getCurrentUser();
//   if (!currentUser || !currentUser.isActive) {
//     redirect("/login");
//   }

//   const requestHeaders = await headers();
//   const response = await fetch(
//     `${process.env.NEXT_PUBLIC_SITE_URL}/api/v1/staff`,
//     {
//       headers: { cookie: requestHeaders.get("cookie") ?? "" },
//       cache: "no-store",
//     },
//   );
//   console.log("Staff API response status:", response);

//   if (response.status === 401) {
//     redirect("/login");
//   }
//   if (!response.ok) {
//     throw new Error(`Failed to load staff (${response.status}).`);
//   }

//   const result: StaffListResponse = await response.json();
//   if (!result.success || !result.data) {
//     throw new Error(result.message || "Failed to load staff.");
//   }

//   // Map to the table's type. Any field not listed here is dropped.
//   // const staff: StaffMember[] = result.data.map((item) => ({
//   //   id: item.id,
//   //   username: item.username,
//   //   email: item.email,
//   //   passwordEncrypted: item.passwordEncrypted,
//   //   role: item.role,
//   //   isActive: item.isActive,
//   //   emailVerified: item.emailVerified,
//   //   image: item.image,
//   //   mustChangePassword: item.mustChangePassword,
//   //   password: item.passwordEncrypted,
//   //   createdAt: item.createdAt,
//   //   updatedAt: item.updatedAt,
//   //   profile: item.profile ? { phone: item.profile.phone } : null,
//   // }));

//   const staff: StaffMember[] = result.data.map((item) => {
//     let decryptedPassword: string | null = null;

//     console.log(
//       `Decrypting password for staff ${item.id} ${decryptedPassword ? "success" : "not decrypted"}`,
//     );

//     if (item.passwordEncrypted) {
//       try {
//         decryptedPassword = decryptStaffPassword(item.passwordEncrypted);
//       } catch (error) {
//         console.error(`Decryption failed for staff ${item.id}`, error);
//       }
//     }

//     return {
//       ...item,
//       passwordEncrypted: decryptedPassword,
//     };
//   });

//   console.log("Staff data fetched:", staff);

//   return <StaffTable staff={staff} currentUserRole={currentUser.role} />;
// }

import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import { Role } from "@/generated/prisma/client";
import { StaffTable } from "@/components/staff/staff-table";

import type { StaffMember } from "@/components/staff/staff-table";
import { decryptStaffPassword } from "@/lib/security/staff-password";

type ApiStaff = {
  id: string;
  username: string | null;
  email: string;
  passwordEncrypted: string | null;
  role: Role;
  isActive: boolean;
  emailVerified: string | null;
  image: string | null;
  mustChangePassword: boolean;
  createdAt: string;
  updatedAt: string;
  profile: { phone: string | null } | null;
};

type StaffListResponse = {
  success: boolean;
  message?: string;
  data?: ApiStaff[];
};

export default function StaffPage() {
  return (
    <main className="min-h-screen bg-[#f7f2e8] px-4 py-6 text-[#5c201d] sm:px-6 lg:px-8 dark:bg-[#1b0909] dark:text-[#f8e9d0]">
      <div className="mx-auto max-w-full space-y-7">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="space-y-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-full border border-[#dfcdb5] bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#8a5140] transition hover:border-[#a80707] hover:text-[#a80707] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#e6b99a] dark:hover:text-[#f2b84b]"
            >
              <ArrowLeft className="size-3.5" />
              Back to Dashboard
            </Link>

            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#b17a27] dark:text-[#f2b84b]">
                <Sparkles className="size-4" />
                Team Administration
              </div>

              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Staff Management
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#8a6b60] dark:text-[#c9a99b]">
                Manage your team accounts, monitor access, and maintain staff
                permissions from one place.
              </p>
            </div>
          </div>

          <Link
            href="/admin/staff/new"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#a80707] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#a80707]/15 transition hover:-translate-y-0.5 hover:bg-[#870505] dark:bg-[#f2b84b] dark:text-[#32130e] dark:hover:bg-[#ffca69]"
          >
            <Users className="size-4" />
            Add Staff Member
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {/* Overview */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6f1718] via-[#941d1a] to-[#bd5525] p-6 text-white shadow-xl shadow-[#641c18]/15 sm:p-8 dark:from-[#42100f] dark:via-[#651714] dark:to-[#8c351d]">
          <div className="pointer-events-none absolute -right-12 -top-20 size-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-48 size-64 rounded-full bg-[#f2b84b]/10 blur-3xl" />

          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#ffe1a4]">
                <ShieldCheck className="size-4" />
                Staff & Access Control
              </div>

              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                Your team, organized.
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/75">
                View staff accounts, review their access status, and manage your
                organization&&apos;s team from the staff directory below.
              </p>
            </div>

            <div className="hidden size-24 items-center justify-center rounded-3xl border border-white/15 bg-white/10 md:flex">
              <BriefcaseBusiness className="size-12 text-[#ffd477]" />
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap gap-3 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2 text-xs font-medium text-white/80">
              <BadgeCheck className="size-4 text-[#ffd477]" />
              Account management
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-white/80">
              <ShieldCheck className="size-4 text-[#ffd477]" />
              Role-based permissions
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-white/80">
              <Users className="size-4 text-[#ffd477]" />
              Team directory
            </div>
          </div>
        </section>

        {/* Staff Table */}
        <section className="overflow-hidden rounded-3xl border border-[#e8d9c5] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="flex flex-col justify-between gap-3 border-b border-[#eee2d3] px-5 py-5 sm:flex-row sm:items-center sm:px-6 dark:border-[#57302b]">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#fff0d5] text-[#a66a16] dark:bg-[#4b2b19] dark:text-[#f2b84b]">
                  <Users className="size-4" />
                </div>
                <h2 className="text-lg font-bold">Staff Directory</h2>
              </div>
              <p className="mt-1 text-xs text-[#9b8175] dark:text-[#c9a99b]">
                View and manage your registered staff members.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ead8b8] bg-[#fff8e9] px-3 py-1.5 text-xs font-semibold text-[#93621e] dark:border-[#65451f] dark:bg-[#3b2816] dark:text-[#f2c879]">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Staff accounts
            </span>
          </div>

          <div className="p-3 sm:p-5">
            <Suspense
              fallback={
                <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#e8d9c5] bg-[#fdfaf5] dark:border-[#57302b] dark:bg-[#21100f]">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[#fff0d5] text-[#a66a16] dark:bg-[#4b2b19] dark:text-[#f2b84b]">
                    <Users className="size-6 animate-pulse" />
                  </div>
                  <p className="text-sm font-semibold text-[#8a5140] dark:text-[#e6b99a]">
                    Loading staff members...
                  </p>
                  <p className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
                    Please wait while we retrieve your staff directory.
                  </p>
                </div>
              }
            >
              <StaffList />
            </Suspense>
          </div>
        </section>
      </div>
    </main>
  );
}

async function StaffList() {
  const currentUser = await getCurrentUser();

  if (!currentUser || !currentUser.isActive) {
    redirect("/login");
  }

  const requestHeaders = await headers();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SITE_URL}/api/v1/staff`,
    {
      headers: {
        cookie: requestHeaders.get("cookie") ?? "",
      },
      cache: "no-store",
    },
  );

  if (response.status === 401) {
    redirect("/login");
  }

  if (!response.ok) {
    throw new Error(`Failed to load staff (${response.status}).`);
  }

  const result: StaffListResponse = await response.json();

  if (!result.success || !result.data) {
    throw new Error(result.message || "Failed to load staff.");
  }

  const staff: StaffMember[] = result.data.map((item) => {
    let decryptedPassword: string | null = null;

    if (item.passwordEncrypted) {
      try {
        decryptedPassword = decryptStaffPassword(item.passwordEncrypted);
      } catch (error) {
        console.error(`Staff password decryption failed for ${item.id}`, error);
      }
    }

    return {
      ...item,
      passwordEncrypted: decryptedPassword,
    };
  });

  return <StaffTable staff={staff} currentUserRole={currentUser.role} />;
}
