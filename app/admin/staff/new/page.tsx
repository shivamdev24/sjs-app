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
//     <div className="mx-auto max-w-2xl space-y-6 p-6">
//       <div>
//         <h1 className="text-2xl font-bold tracking-tight">Add Staff Member</h1>

//         <p className="text-muted-foreground">Create a new SJS staff account.</p>
//       </div>

//       <StaffForm currentUserRole={user.role} />
//     </div>
//   );
// }

import { redirect } from "next/navigation";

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

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 p-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Add Staff Member</h1>

        <p className="text-sm text-muted-foreground">
          Create and configure a new SJS staff account.
        </p>
      </div>

      <StaffForm currentUserRole={user.role} />
    </div>
  );
}
