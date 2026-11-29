import type { Role } from "@/generated/prisma/client";

export function getDashboardPath(role: Role): string {
  switch (role) {
    case "SUPER_ADMIN":
      return "/admin";

    case "ADMIN":
      return "/admin";

    case "STAFF":
      return "/staff";

    case "USER":
    default:
      return "/dashboard";
  }
}
