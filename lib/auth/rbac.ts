import { Role } from "@/generated/prisma/client";
import { NextResponse } from "next/server";
import { getCurrentUser } from "./session";

export async function requireRole(allowedRoles: readonly Role[]) {
  const user = await getCurrentUser();
  if (!user) {
    return {
      user: null,
      response: NextResponse.json(
        { error: "Unauthenticated" },
        { status: 401 },
      ),
    };
  }
  if (!allowedRoles.includes(user.role)) {
    return {
      user: null,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return { user, response: null };
}

// Default-deny policy helper: callers must explicitly list allowed roles.
export async function requireAuthenticated() {
  return requireRole(["USER", "STAFF", "ADMIN", "SUPER_ADMIN"] as const);
}
