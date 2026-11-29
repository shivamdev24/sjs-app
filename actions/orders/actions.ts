"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import type { OrderStatus } from "@/generated/prisma/client";

const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
  REFUNDED: [],
};

export async function updateOrderStatus(formData: FormData) {
  const user = await getCurrentUser();

  if (
    !user ||
    !user.isActive ||
    !["ADMIN", "SUPER_ADMIN", "STAFF"].includes(user.role)
  ) {
    redirect("/login");
  }

  const orderId = String(formData.get("orderId") || "");
  const newStatus = String(formData.get("status") || "");
  const note = String(formData.get("note") || "").trim();

  const validStatuses = Object.keys(allowedTransitions);

  if (!orderId || !validStatuses.includes(newStatus)) {
    return { success: false, message: "Invalid order update." };
  }

  if (note.length > 1000) {
    return { success: false, message: "Note cannot exceed 1000 characters." };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        select: {
          id: true,
          orderNumber: true,
          status: true,
        },
      });

      if (!order) {
        throw new Error("Order not found.");
      }

      console.log(order);

      if (
        !allowedTransitions[order.status].includes(newStatus as OrderStatus)
      ) {
        throw new Error(
          `Cannot change order from ${order.status} to ${newStatus}.`,
        );
      }

      // Prevent overwriting a concurrent status update.
      const updated = await tx.order.updateMany({
        where: {
          id: order.id,
          status: order.status,
        },
        data: {
          status: newStatus as OrderStatus,
          ...(newStatus === "CANCELLED" ? { cancelledAt: new Date() } : {}),
          ...(newStatus === "SHIPPED" ? { shippedAt: new Date() } : {}),
          ...(newStatus === "DELIVERED" ? { deliveredAt: new Date() } : {}),
        },
      });

      if (updated.count !== 1) {
        throw new Error(
          "Order was updated by someone else. Refresh and try again.",
        );
      }

      await tx.orderStatusHistory.create({
        data: {
          orderId: order.id,
          status: newStatus as OrderStatus,
          note: note || null,
          updatedById: user.id,
        },
      });
    });

    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${formData.get("orderNumber")}`);
    revalidatePath("/staff/orders");
    revalidatePath(`/staff/orders/${formData.get("orderNumber")}`);

    return {
      success: true,
      message: "Order status updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update order.",
    };
  }
}
