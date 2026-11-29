import "@/services/payments/registerGateways";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { PaymentService } from "@/services/payments/PaymentService";

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2).max(150),
  gender: z.string().trim().max(30).optional(),

  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  birthTime: z.string().trim().min(1).max(30),
  birthPlace: z.string().trim().min(2).max(200),

  deliveryMethod: z.enum(["EMAIL", "PHYSICAL", "BOTH"]),

  // Required for guests; logged-in users can fall back to account email.
  deliveryEmail: z.string().trim().email().optional().or(z.literal("")),

  deliveryPhone: z.string().trim().min(10).max(20),

  shippingAddress: z
    .object({
      line1: z.string().trim().min(1),
      line2: z.string().trim().optional(),
      city: z.string().trim().min(1),
      state: z.string().trim().min(1),
      country: z.string().trim().min(1),
      postalCode: z.string().trim().min(1),
    })
    .optional(),
});

const SERVICE_SLUGS = {
  EMAIL: "KUNDALI_EMAIL",
  PHYSICAL: "KUNDALI_PHYSICAL",
  BOTH: "KUNDALI_BOTH",
} as const;

const KUNDALI_TYPES = {
  EMAIL: "PAID_PDF",
  PHYSICAL: "PAID_PHYSICAL",
  BOTH: "PAID_BOTH",
} as const;

export async function POST(request: NextRequest) {
  let orderId: string | undefined;
  let recordId: string | undefined;

  try {
    // Authentication is optional for Kundali purchases.
    const user = await getCurrentUser();

    if (user && !user.isActive) {
      return NextResponse.json(
        { success: false, message: "Your account is inactive." },
        { status: 403 },
      );
    }

    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your Kundali details.",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const data = parsed.data;

    const birthDate = new Date(`${data.birthDate}T00:00:00.000Z`);

    if (
      Number.isNaN(birthDate.getTime()) ||
      birthDate.toISOString().slice(0, 10) !== data.birthDate
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid birth date." },
        { status: 400 },
      );
    }

    const needsEmail =
      data.deliveryMethod === "EMAIL" || data.deliveryMethod === "BOTH";

    const needsShipping =
      data.deliveryMethod === "PHYSICAL" || data.deliveryMethod === "BOTH";

    // Use the submitted email, or the account email for logged-in users.
    const contactEmail = data.deliveryEmail?.trim() || user?.email || "";

    if (!contactEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid email address is required.",
        },
        { status: 400 },
      );
    }

    if (needsShipping && !data.shippingAddress) {
      return NextResponse.json(
        {
          success: false,
          message: "Shipping address is required for physical delivery.",
        },
        { status: 400 },
      );
    }

    const serviceSlug = SERVICE_SLUGS[data.deliveryMethod];

    const service = await prisma.service.findFirst({
      where: {
        slug: serviceSlug,
        isActive: true,
        category: {
          is: {
            slug: "kundali",
            isActive: true,
            type: "SERVICE",
          },
        },
      },
    });

    if (!service) {
      return NextResponse.json(
        {
          success: false,
          message: "This Kundali delivery option is currently unavailable.",
        },
        { status: 400 },
      );
    }

    // Never accept the purchase price from the client.
    const amount = service.price.toNumber();

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Kundali price configuration.",
        },
        { status: 400 },
      );
    }

    const addressSnapshot: Prisma.InputJsonValue =
      needsShipping && data.shippingAddress ? data.shippingAddress : {};

    const orderNumber = `KND-${Date.now()}-${crypto
      .randomUUID()
      .slice(0, 6)
      .toUpperCase()}`;

    // Create the order and Kundali record together.
    const created = await prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          orderNumber,
          userId: user?.id ?? null,

          status: "PENDING",
          paymentStatus: "PENDING",

          currency: "INR",
          subtotal: amount,
          discountAmount: 0,
          shippingAmount: 0,
          taxAmount: 0,
          totalAmount: amount,

          customerName: data.fullName,
          customerEmail: contactEmail,
          customerPhone: data.deliveryPhone,

          shippingAddress: addressSnapshot,
          notes: `Kundali order - ${service.name}`,
        },
      });

      const record = await tx.kundaliRecord.create({
        data: {
          userId: user?.id ?? null,
          orderId: order.id,

          fullName: data.fullName,
          gender: data.gender || null,
          birthDate,
          birthTime: data.birthTime,
          birthPlace: data.birthPlace,

          type: KUNDALI_TYPES[data.deliveryMethod],
          deliveryMethod: data.deliveryMethod,

          deliveryEmail: needsEmail ? contactEmail : null,
          deliveryPhone: data.deliveryPhone,

          shippingAddress: needsShipping ? addressSnapshot : Prisma.JsonNull,

          courierStatus: needsShipping ? "PENDING" : "NOT_REQUIRED",

          emailStatus: needsEmail ? "PENDING" : "NOT_REQUIRED",

          amount,
          status: "PENDING",
          paymentStatus: "PENDING",
        },
      });

      return { order, record };
    });

    orderId = created.order.id;
    recordId = created.record.id;

    // Create Razorpay order using the database price.
    const gatewayOrder = await PaymentService.createPayment("razorpay", {
      orderId: created.order.id,
      orderNumber: created.order.orderNumber,
      amount,
      currency: "INR",

      customer: {
        name: data.fullName,
        email: contactEmail,
        phone: data.deliveryPhone,
      },

      metadata: {
        purpose: "KUNDALI",
        kundaliRecordId: created.record.id,
        deliveryMethod: data.deliveryMethod,
        ...(user?.id ? { customerUserId: user.id } : {}),
      },
    });

    // Ensure gateway order ID is available.
    if (!gatewayOrder.gatewayOrderId) {
      throw new Error("Payment gateway did not return an order ID.");
    }

    await prisma.payment.create({
      data: {
        userId: user?.id ?? null,
        purpose: "KUNDALI",
        orderId: created.order.id,

        amount,
        currency: "INR",
        method: "OTHER",
        status: "PENDING",

        gateway: gatewayOrder.gateway,
        gatewayOrderId: gatewayOrder.gatewayOrderId,

        description: `Kundali - ${service.name}`,

        metadata: {
          kundaliRecordId: created.record.id,
          deliveryMethod: data.deliveryMethod,
        },
      },
    });

    await prisma.payment.create({
      data: {
        userId: user?.id ?? null,
        purpose: "KUNDALI",
        orderId: created.order.id,

        amount,
        currency: "INR",
        method: "OTHER",
        status: "PENDING",

        gateway: gatewayOrder.gateway,
        gatewayOrderId: gatewayOrder.gatewayOrderId,

        description: `Kundali - ${service.name}`,

        metadata: {
          kundaliRecordId: created.record.id,
          deliveryMethod: data.deliveryMethod,
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Kundali checkout created.",

      orderId: created.order.id,
      orderNumber: created.order.orderNumber,
      kundaliRecordId: created.record.id,

      amount: gatewayOrder.amount,
      currency: gatewayOrder.currency,

      gateway: gatewayOrder.gateway,
      gatewayOrderId: gatewayOrder.gatewayOrderId,

      checkoutUrl: gatewayOrder.checkoutUrl ?? null,
      clientData: gatewayOrder.clientData ?? null,

      isGuest: !user,
    });
  } catch (error) {
    console.error("Kundali checkout error:", error);

    // Mark the order and record as failed if gateway setup fails.
    if (orderId && recordId) {
      await prisma
        .$transaction([
          prisma.order.update({
            where: { id: orderId },
            data: {
              status: "CANCELLED",
              paymentStatus: "FAILED",
              cancelledAt: new Date(),
            },
          }),

          prisma.kundaliRecord.update({
            where: { id: recordId },
            data: {
              status: "CANCELLED",
              paymentStatus: "FAILED",
            },
          }),
        ])
        .catch((cleanupError) => {
          console.error("Kundali checkout cleanup error:", cleanupError);
        });
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create Kundali checkout. Please try again.",
      },
      { status: 500 },
    );
  }
}
