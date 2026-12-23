// lib/auth/client-ip.ts
import "server-only";
import { headers } from "next/headers";

export async function getClientIp(): Promise<string> {
  const h = await headers();

  // Set this to the header your host overwrites, e.g. "cf-connecting-ip".
  const trustedHeader = process.env.CLIENT_IP_HEADER;
  if (trustedHeader) {
    const value = h.get(trustedHeader)?.trim();
    if (value) return value;
  }

  // Rightmost entry is added by the closest proxy. The leftmost is client-controlled.
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const last = parts[parts.length - 1];
    if (last) return last;
  }

  return "unknown";
}
