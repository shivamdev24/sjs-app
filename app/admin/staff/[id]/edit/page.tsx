// import { notFound, redirect } from "next/navigation";

// import { getCurrentUser } from "@/lib/auth/session";

// import StaffEditForm from "@/components/staff/StaffEditForm";
// import { headers } from "next/headers";

// interface PageProps {
//   params: Promise<{
//     id: string;
//   }>;
// }

// export default async function StaffEditPage({ params }: PageProps) {
//   const { id } = await params;
//   const currentUser = await getCurrentUser();

//   if (!currentUser) {
//     redirect("/login");
//   }

//   const requestHeaders = await headers();
//   const response = await fetch(
//     `${process.env.NEXT_PUBLIC_SITE_URL}/api/v1/staff/${id}`,
//     {
//       headers: { cookie: requestHeaders.get("cookie") ?? "" },
//       cache: "no-store",
//     },
//   );

//   if (response.status === 401 || response.status === 403) {
//     redirect("/login");
//   }
//   if (!response.ok) {
//     notFound();
//   }

//   const result = await response.json();
//   if (!result.success || !result.data) {
//     notFound();
//   }

//   const staff = result.data;

//   console.log("StaffEditPage staff:", staff);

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
//           role: staff.role,
//           isActive: staff.isActive,
//           emailVerified: staff.emailVerified,
//           image: staff.image,
//           mustChangePassword: staff.mustChangePassword,
//           createdAt: staff.createdAt,
//           updatedAt: staff.updatedAt,
//           phone: staff.profile?.phone ?? "",
//         }}
//         currentUserRole={currentUser.role}
//       />
//     </div>
//   );
// }

import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";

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

  if (response.status === 401 || response.status === 403) {
    redirect("/login");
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
    <div className="mx-auto w-full max-w-3xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Edit Staff</h1>
        <p className="text-muted-foreground">
          Update staff account information.
        </p>
      </div>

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
    </div>
  );
}
