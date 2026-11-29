"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

const schema = z.object({
  id: z.string().min(1),
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "IN_PROGRESS",
    "COMPLETED",
    "CANCELLED",
  ]),
});

export async function updateServiceRequestStatus(id: string, status: string) {
  const user = await getCurrentUser();

  if (!user || !user.isActive) {
    return { success: false, message: "Please log in again." };
  }

  if (!["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role)) {
    return { success: false, message: "You are not authorized." };
  }

  const parsed = schema.safeParse({ id, status });

  if (!parsed.success) {
    return { success: false, message: "Invalid status." };
  }

  try {
    await prisma.serviceRequest.update({
      where: { id: parsed.data.id },
      data: { status: parsed.data.status },
    });

    revalidatePath("/admin/service-orders");

    return { success: true, message: "Status updated successfully." };
  } catch (error) {
    console.error("Service request status update failed:", error);

    return {
      success: false,
      message: "Unable to update status. Please try again.",
    };
  }
}
