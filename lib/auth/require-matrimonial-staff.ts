import "server-only";

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";

export async function requireMatrimonialStaff() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (
    !user.isActive ||
    !["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role)
  ) {
    redirect("/");
  }

  return user;
}
