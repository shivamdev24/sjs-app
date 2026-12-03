import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import type { AuthUser } from "@/lib/auth/session";

export async function requireBannerAdmin(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (
    !user.isActive ||
    !["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role)
  ) {
    redirect("/admin");
  }

  return user;
}
