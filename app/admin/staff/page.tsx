import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";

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
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Staff Management
          </h1>
          <p className="text-muted-foreground">
            Manage staff accounts and permissions.
          </p>
        </div>

        <Link
          href="/admin/staff/new"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Add Staff
        </Link>
      </div>

      <Suspense fallback={<div>Loading staff...</div>}>
        <StaffList />
      </Suspense>
    </div>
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
      headers: { cookie: requestHeaders.get("cookie") ?? "" },
      cache: "no-store",
    },
  );
  console.log("Staff API response status:", response);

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

  // Map to the table's type. Any field not listed here is dropped.
  // const staff: StaffMember[] = result.data.map((item) => ({
  //   id: item.id,
  //   username: item.username,
  //   email: item.email,
  //   passwordEncrypted: item.passwordEncrypted,
  //   role: item.role,
  //   isActive: item.isActive,
  //   emailVerified: item.emailVerified,
  //   image: item.image,
  //   mustChangePassword: item.mustChangePassword,
  //   password: item.passwordEncrypted,
  //   createdAt: item.createdAt,
  //   updatedAt: item.updatedAt,
  //   profile: item.profile ? { phone: item.profile.phone } : null,
  // }));

  const staff: StaffMember[] = result.data.map((item) => {
    let decryptedPassword: string | null = null;

    console.log(
      `Decrypting password for staff ${item.id} ${decryptedPassword ? "success" : "not decrypted"}`,
    );

    if (item.passwordEncrypted) {
      try {
        decryptedPassword = decryptStaffPassword(item.passwordEncrypted);
      } catch (error) {
        console.error(`Decryption failed for staff ${item.id}`, error);
      }
    }

    return {
      ...item,
      passwordEncrypted: decryptedPassword,
    };
  });

  console.log("Staff data fetched:", staff);

  return <StaffTable staff={staff} currentUserRole={currentUser.role} />;
}
