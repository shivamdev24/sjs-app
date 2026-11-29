"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

const CONTACT_STATUSES = [
  "NEW",
  "READ",
  "REPLIED",
  "RESOLVED",
  "SPAM",
] as const;

const WHATSAPP_STATUSES = [
  "PENDING",
  "CONTACTED",
  "INTERESTED",
  "FOLLOW_UP",
  "CONVERTED",
  "LOST",
] as const;

const SERVICE_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
] as const;

type EnquiryType = "contact" | "whatsapp" | "service";

async function requireAdmin() {
  const user = await getCurrentUser();

  if (
    !user ||
    !user.isActive ||
    !["ADMIN", "SUPER_ADMIN"].includes(user.role)
  ) {
    throw new Error("Unauthorized");
  }

  return user;
}

function getFormValue(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function getEnquiryType(value: string): EnquiryType {
  if (value === "contact" || value === "whatsapp" || value === "service") {
    return value;
  }

  throw new Error("Invalid enquiry type");
}

function revalidateEnquiryPages(type: EnquiryType, id: string) {
  revalidatePath("/admin/enquiries");
  revalidatePath(`/admin/enquiries/${type}/${id}`);
}

export async function updateEnquiryStatusAction(formData: FormData) {
  await requireAdmin();

  const type = getEnquiryType(getFormValue(formData, "type"));
  const id = getFormValue(formData, "id");
  const status = getFormValue(formData, "status");

  if (!id || !status) {
    throw new Error("Missing enquiry information");
  }

  if (type === "contact") {
    if (!(CONTACT_STATUSES as readonly string[]).includes(status)) {
      throw new Error("Invalid contact message status");
    }

    await prisma.contactMessage.update({
      where: { id },
      data: {
        status: status as (typeof CONTACT_STATUSES)[number],
        ...(status === "REPLIED" ? { repliedAt: new Date() } : {}),
        ...(status === "RESOLVED" ? { resolvedAt: new Date() } : {}),
      },
    });
  }

  if (type === "whatsapp") {
    if (!(WHATSAPP_STATUSES as readonly string[]).includes(status)) {
      throw new Error("Invalid WhatsApp enquiry status");
    }

    await prisma.whatsAppRequest.update({
      where: { id },
      data: {
        status: status as (typeof WHATSAPP_STATUSES)[number],
        ...(status === "CONTACTED" ? { contactedAt: new Date() } : {}),
      },
    });
  }

  if (type === "service") {
    if (!(SERVICE_STATUSES as readonly string[]).includes(status)) {
      throw new Error("Invalid service enquiry status");
    }

    await prisma.serviceRequest.update({
      where: { id },
      data: {
        status: status as (typeof SERVICE_STATUSES)[number],
      },
    });
  }

  revalidateEnquiryPages(type, id);
}

export async function updateEnquiryNotesAction(formData: FormData) {
  await requireAdmin();

  const type = getEnquiryType(getFormValue(formData, "type"));
  const id = getFormValue(formData, "id");
  const adminNotes = getFormValue(formData, "adminNotes");

  if (!id) {
    throw new Error("Missing enquiry ID");
  }

  if (type === "contact") {
    await prisma.contactMessage.update({
      where: { id },
      data: { adminNotes: adminNotes || null },
    });
  }

  if (type === "whatsapp") {
    await prisma.whatsAppRequest.update({
      where: { id },
      data: { adminNotes: adminNotes || null },
    });
  }

  if (type === "service") {
    await prisma.serviceRequest.update({
      where: { id },
      data: { adminNotes: adminNotes || null },
    });
  }

  revalidateEnquiryPages(type, id);
}

export async function updateWhatsAppFollowUpAction(formData: FormData) {
  await requireAdmin();

  const id = getFormValue(formData, "id");
  const followUpValue = getFormValue(formData, "followUpAt");

  if (!id) {
    throw new Error("Missing enquiry ID");
  }

  const followUpAt = followUpValue ? new Date(followUpValue) : null;

  if (followUpAt && Number.isNaN(followUpAt.getTime())) {
    throw new Error("Invalid follow-up date");
  }

  await prisma.whatsAppRequest.update({
    where: { id },
    data: {
      followUpAt,
      ...(followUpAt ? { status: "FOLLOW_UP" } : {}),
    },
  });

  revalidateEnquiryPages("whatsapp", id);
}
