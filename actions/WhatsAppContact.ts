"use server";

import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { WRStatus } from "@/generated/prisma/client";

const VALID_STATUSES: WRStatus[] = [
  "PENDING",
  "CONTACTED",
  "INTERESTED",
  "FOLLOW_UP",
  "CONVERTED",
  "LOST",
];

export async function updateLeadStatus(id: string, status: WRStatus) {
  await requireBannerAdmin();

  if (!VALID_STATUSES.includes(status)) {
    throw new Error("Invalid lead status.");
  }

  await prisma.whatsAppRequest.update({
    where: { id },
    data: {
      status,
      ...(status === "CONTACTED" ? { contactedAt: new Date() } : {}),
    },
  });

  revalidatePath("/admin/leads");
}

export async function updateLead(formData: FormData) {
  await requireBannerAdmin();

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").replace(/\D/g, "");
  const email = String(formData.get("email") ?? "").trim();
  const requestType = String(formData.get("requestType") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const adminNotes = String(formData.get("adminNotes") ?? "").trim();
  const followUpAtValue = String(formData.get("followUpAt") ?? "").trim();

  if (!id || !name || !phone || !requestType) {
    throw new Error("Name, phone, and service are required.");
  }

  await prisma.whatsAppRequest.update({
    where: { id },
    data: {
      name,
      phone,
      email: email || null,
      requestType,
      message: message || null,
      adminNotes: adminNotes || null,
      followUpAt: followUpAtValue ? new Date(followUpAtValue) : null,
    },
  });

  revalidatePath("/admin/leads");
  redirect("/admin/leads");
}

export async function deleteLead(id: string) {
  await requireBannerAdmin();

  await prisma.whatsAppRequest.delete({
    where: { id },
  });

  revalidatePath("/admin/leads");
}
