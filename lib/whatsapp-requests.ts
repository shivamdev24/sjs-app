import type { WRStatus } from "@/generated/prisma/client";

export const LEAD_STATUSES: {
  value: WRStatus;
  label: string;
}[] = [
  { value: "PENDING", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "INTERESTED", label: "Interested" },
  { value: "FOLLOW_UP", label: "Follow Up" },
  { value: "CONVERTED", label: "Converted" },
  { value: "LOST", label: "Lost" },
];

export function getStatusLabel(status: WRStatus) {
  return LEAD_STATUSES.find((item) => item.value === status)?.label ?? status;
}

export function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}

export function getWhatsAppUrl(phone: string, message?: string) {
  const normalizedPhone = normalizePhone(phone);

  const url = new URL(`https://wa.me/${normalizedPhone}`);

  if (message) {
    url.searchParams.set("text", message);
  }

  return url.toString();
}
