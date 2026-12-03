// import { notFound, redirect } from "next/navigation";
// import { headers } from "next/headers";

// import { getCurrentUser } from "@/lib/auth/session";
// import StaffEditForm from "@/components/staff/StaffEditForm";

// import type { Role } from "@/generated/prisma/client";

// interface PageProps {
//   params: Promise<{
//     id: string;
//   }>;
// }

// export default async function StaffEditPage({ params }: PageProps) {
//   const { id } = await params;

//   const currentUser = await getCurrentUser();

//   if (!currentUser || !currentUser.isActive) {
//     redirect("/login");
//   }

//   if (currentUser.role !== "ADMIN" && currentUser.role !== "SUPER_ADMIN") {
//     redirect("/admin");
//   }

//   const requestHeaders = await headers();

//   const response = await fetch(
//     `${process.env.NEXT_PUBLIC_SITE_URL}/api/v1/staff/${id}`,
//     {
//       headers: {
//         cookie: requestHeaders.get("cookie") ?? "",
//       },
//       cache: "no-store",
//     },
//   );

//   if (response.status === 401 || response.status === 403) {
//     redirect("/login");
//   }

//   if (response.status === 404) {
//     notFound();
//   }

//   if (!response.ok) {
//     throw new Error("Failed to fetch staff details.");
//   }

//   const result = await response.json();

//   if (!result.success || !result.data) {
//     notFound();
//   }

//   const staff = result.data;

//   return (
//     <div className="mx-auto w-full max-w-3xl space-y-6 p-6">
//       <div>
//         <h1 className="text-2xl font-bold tracking-tight">Edit Staff</h1>
//         <p className="text-muted-foreground">
//           Update staff account information.
//         </p>
//       </div>

//       <StaffEditForm
//         staff={{
//           id: staff.id,
//           username: staff.username,
//           email: staff.email,
//           role: staff.role as Role,
//           isActive: staff.isActive,
//           emailVerified: staff.emailVerified,
//           image: staff.image,
//           mustChangePassword: staff.mustChangePassword,
//           createdAt: staff.createdAt,
//           updatedAt: staff.updatedAt,
//           phone: staff.profile?.phone ?? null,
//         }}
//         currentUserRole={currentUser.role}
//       />
//     </div>
//   );
// }

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  UserRoundCog,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import StaffEditForm from "@/components/staff/StaffEditForm";

import type { Role } from "@/generated/prisma/client";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function StaffEditPage({ params }: PageProps) {
  const { id } = await params;

  const currentUser = await getCurrentUser();

  if (!currentUser || !currentUser.isActive) {
    redirect("/login");
  }

  if (currentUser.role !== "ADMIN" && currentUser.role !== "SUPER_ADMIN") {
    redirect("/admin");
  }

  const requestHeaders = await headers();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SITE_URL}/api/v1/staff/${id}`,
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

  if (response.status === 403) {
    redirect("/admin");
  }

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch staff details.");
  }

  const result = await response.json();

  if (!result.success || !result.data) {
    notFound();
  }

  const staff = result.data;

  return (
    <main className="min-h-screen bg-[#f7f2e8] px-4 py-6 text-[#5c201d] sm:px-6 lg:px-8 dark:bg-[#1b0909] dark:text-[#f8e9d0]">
      <div className="mx-auto max-w-5xl space-y-7">
        {/* Navigation */}
        <Link
          href="/admin/staff"
          className="inline-flex items-center gap-2 rounded-full border border-[#dfcdb5] bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#8a5140] transition hover:border-[#a80707] hover:text-[#a80707] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#e6b99a] dark:hover:text-[#f2b84b]"
        >
          <ArrowLeft className="size-3.5" />
          Back to Staff
        </Link>

        {/* Page Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6f1718] via-[#941d1a] to-[#bd5525] p-6 text-white shadow-xl shadow-[#641c18]/15 sm:p-8 dark:from-[#42100f] dark:via-[#651714] dark:to-[#8c351d]">
          <div className="pointer-events-none absolute -right-12 -top-20 size-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-48 size-64 rounded-full bg-[#f2b84b]/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#ffe1a4]">
                <Sparkles className="size-4" />
                Team Administration
              </div>

              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Edit Staff Member
              </h1>

              <p className="mt-3 text-sm leading-6 text-white/75">
                Update staff account information, manage permissions, and
                configure account security.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
                  <UserRoundCog className="size-3.5 text-[#ffd477]" />
                  {staff.username || staff.email}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
                  <ShieldCheck className="size-3.5 text-[#ffd477]" />
                  {staff.role}
                </span>
              </div>
            </div>

            <div className="hidden size-24 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/10 sm:flex">
              <UserRoundCog className="size-12 text-[#ffd477]" />
            </div>
          </div>
        </section>

        {/* Form */}
        <StaffEditForm
          staff={{
            id: staff.id,
            username: staff.username,
            email: staff.email,
            role: staff.role as Role,
            isActive: staff.isActive,
            emailVerified: staff.emailVerified,
            image: staff.image,
            mustChangePassword: staff.mustChangePassword,
            createdAt: staff.createdAt,
            updatedAt: staff.updatedAt,
            phone: staff.profile?.phone ?? null,
          }}
          currentUserRole={currentUser.role}
        />

        {/* Footer */}
        <div className="flex items-center justify-center gap-2 pb-4 text-xs text-[#a58c7c] dark:text-[#a98a7c]">
          <ShieldCheck className="size-3.5" />
          Staff account settings are protected by role-based access control.
          <ArrowUpRight className="size-3.5" />
        </div>
      </div>
    </main>
  );
}
