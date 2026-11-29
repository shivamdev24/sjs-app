import "@/services/payments/registerGateways";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { PaymentService } from "@/services/payments/PaymentService";

const verifySchema = z.object({
  gatewayOrderId: z.string().min(1),
  paymentId: z.string().min(1),
  signature: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (user && !user.isActive) {
      return NextResponse.json(
        { success: false, message: "Your account is inactive." },
        { status: 403 },
      );
    }

    const parsed = verifySchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid payment verification details.",
        },
        { status: 400 },
      );
    }

    const { gatewayOrderId, paymentId, signature } = parsed.data;

    // Find the payment without requiring authentication.
    const payment = await prisma.payment.findFirst({
      where: {
        gatewayOrderId,
        purpose: "KUNDALI",
      },
      include: {
        order: {
          include: {
            kundaliRecord: true,
          },
        },
      },
    });

    if (!payment || !payment.order || !payment.order.kundaliRecord) {
      return NextResponse.json(
        { success: false, message: "Kundali payment not found." },
        { status: 404 },
      );
    }

    // Authenticated orders must be verified by their owner.
    // Guest orders have userId = null and can be verified without login.
    if (payment.userId && (!user || payment.userId !== user.id)) {
      return NextResponse.json(
        { success: false, message: "Kundali payment not found." },
        { status: 404 },
      );
    }

    // Idempotency: already confirmed payments are not processed again.
    if (payment.status === "PAID") {
      return NextResponse.json({
        success: true,
        alreadyPaid: true,
        message: "Payment has already been confirmed.",
        orderId: payment.order.id,
        orderNumber: payment.order.orderNumber,
        kundaliRecordId: payment.order.kundaliRecord.id,
        transactionId: payment.transactionId,
      });
    }

    const verification = await PaymentService.verifyPayment("razorpay", {
      gatewayOrderId,
      paymentId,
      signature,
    });

    if (!verification.success || verification.status !== "PAID") {
      return NextResponse.json(
        {
          success: false,
          message: verification.message || "Payment verification failed.",
          paymentStatus: verification.status,
        },
        { status: 400 },
      );
    }

    // Verify the amount and currency against the database payment.
    const expectedAmount = Math.round(Number(payment.amount) * 100);
    const verifiedAmount = Math.round(verification.amount * 100);

    if (
      expectedAmount !== verifiedAmount ||
      payment.currency !== verification.currency
    ) {
      console.error("Kundali payment amount/currency mismatch:", {
        paymentId: payment.id,
        expectedAmount,
        verifiedAmount,
        expectedCurrency: payment.currency,
        verifiedCurrency: verification.currency,
      });

      return NextResponse.json(
        {
          success: false,
          message: "Payment amount or currency does not match the order.",
        },
        { status: 400 },
      );
    }

    if (!verification.transactionId) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment transaction ID is missing.",
        },
        { status: 400 },
      );
    }

    const method = verification.method ?? "OTHER";
    const paidAt = new Date();

    const result = await prisma.$transaction(async (tx) => {
      // Conditional update prevents concurrent duplicate processing.
      const paymentUpdate = await tx.payment.updateMany({
        where: {
          id: payment.id,
          status: { not: "PAID" },
        },
        data: {
          status: "PAID",
          transactionId: verification.transactionId,
          method,
          paidAt,
        },
      });

      if (paymentUpdate.count === 0) {
        return false;
      }

      await tx.order.update({
        where: {
          id: payment.order!.id,
        },
        data: {
          status: "CONFIRMED",
          paymentStatus: "PAID",
          paymentMethod: method,
          paymentReference: verification.transactionId,
          paidAt,
        },
      });

      await tx.kundaliRecord.update({
        where: {
          id: payment.order!.kundaliRecord!.id,
        },
        data: {
          status: "CONFIRMED",
          paymentStatus: "PAID",
          paidAt,
        },
      });

      return true;
    });

    return NextResponse.json({
      success: true,
      alreadyPaid: !result,
      message: result
        ? "Kundali payment verified successfully."
        : "Payment has already been confirmed.",
      orderId: payment.order.id,
      orderNumber: payment.order.orderNumber,
      kundaliRecordId: payment.order.kundaliRecord.id,
      transactionId: verification.transactionId,
    });
  } catch (error) {
    console.error("Kundali payment verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to verify payment. Please contact support if money was deducted.",
      },
      { status: 500 },
    );
  }
}
