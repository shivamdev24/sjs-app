// src/lib/auth/checkout-auth.ts

import { getCurrentUser } from "./session";

export async function getCheckoutUserId(): Promise<string | null> {
  const user = await getCurrentUser();
  return user?.isActive ? user.id : null;
}
