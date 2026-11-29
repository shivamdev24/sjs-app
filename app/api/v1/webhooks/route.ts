import { NextRequest, NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import "@/services/payments/registerGateways";
import { PaymentService } from "@/services/payments/PaymentService";

export async function GET() {
  return NextResponse.json({ success: true });
}

export async function POST(request: NextRequest) {
  try {
    // 1. Read the original raw body.
    const rawBody = await request.text();

    const signature = request.headers.get("x-razorpay-signature");

    if (!signature) {
      return NextResponse.json(
        { success: false, message: "Missing webhook signature" },
        { status: 401 },
      );
    }

    // Headers are normalized to lowercase.
    const headers = Object.fromEntries(
      Array.from(request.headers.entries()).map(([key, value]) => [
        key.toLowerCase(),
        value,
      ]),
    );

    const webhookInput = {
      rawBody,
      signature,
      headers,
    };

    // 2. Verify the Razorpay signature.
    const isValid = await PaymentService.verifyWebhook(
      "razorpay",
      webhookInput,
    );

    if (!isValid) {
      return NextResponse.json(
        { success: false, message: "Invalid webhook signature" },
        { status: 401 },
      );
    }

    // 3. Parse the verified event.
    const webhook = await PaymentService.parseWebhook("razorpay", webhookInput);

    if (
      webhook.gateway !== "razorpay" ||
      !webhook.gatewayOrderId ||
      !webhook.transactionId
    ) {
      return NextResponse.json(
        { success: false, message: "Incomplete payment event" },
        { status: 400 },
      );
    }

    // 4. Find the corresponding local payment.
    const payment = await prisma.payment.findUnique({
      where: {
        gatewayOrderId: webhook.gatewayOrderId,
      },
      include: {
        matrimonialProfilePurchase: true,
      },
    });

    if (!payment) {
      return NextResponse.json(
        { success: false, message: "Payment record not found" },
        { status: 404 },
      );
    }

    // Only process matrimonial profile purchases here.
    if (
      payment.purpose !== "MATRIMONIAL_PROFILE_PURCHASE" ||
      !payment.matrimonialProfilePurchase
    ) {
      return NextResponse.json({
        success: true,
        message: "Event does not belong to a matrimonial purchase",
      });
    }

    const purchase = payment.matrimonialProfilePurchase;

    // 5. Process successful payment.
    if (webhook.status === "PAID") {
      // Verify amount and currency before granting access.
      if (
        webhook.amount == null ||
        webhook.currency !== payment.currency ||
        Math.round(webhook.amount * 100) !==
          Math.round(payment.amount.toNumber() * 100)
      ) {
        return NextResponse.json(
          { success: false, message: "Payment amount or currency mismatch" },
          { status: 400 },
        );
      }

      await prisma.$transaction(async (tx) => {
        const currentPurchase = await tx.matrimonialProfilePurchase.findUnique({
          where: { id: purchase.id },
        });

        const currentPayment = await tx.payment.findUnique({
          where: { id: payment.id },
        });

        if (!currentPurchase || !currentPayment) {
          throw new Error("PAYMENT_RECORD_NOT_FOUND");
        }

        // Never downgrade or overwrite an already paid purchase.
        if (
          currentPurchase.status === "PAID" ||
          currentPayment.status === "PAID"
        ) {
          return;
        }

        // Do not restore refunded purchases.
        if (
          currentPurchase.status === "REFUNDED" ||
          currentPayment.status === "REFUNDED"
        ) {
          return;
        }

        await tx.matrimonialProfilePurchase.update({
          where: { id: purchase.id },
          data: {
            status: "PAID",
            paymentReference: webhook.transactionId,
            paidAt: new Date(),
          },
        });

        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: "PAID",
            transactionId: webhook.transactionId,
            paidAt: new Date(),
          },
        });
      });

      return NextResponse.json({
        success: true,
        message: "Matrimonial profile purchase confirmed",
      });
    }

    // 6. Process failed payment.
    if (webhook.status === "FAILED") {
      await prisma.payment.updateMany({
        where: {
          id: payment.id,
          status: {
            in: ["PENDING", "PROCESSING"],
          },
        },
        data: {
          status: "FAILED",
        },
      });

      // Purchase stays PENDING so another payment attempt is possible.
      return NextResponse.json({
        success: true,
        message: "Payment failure processed",
      });
    }

    // 7. Process authorized payment.
    if (webhook.status === "PROCESSING") {
      await prisma.payment.updateMany({
        where: {
          id: payment.id,
          status: "PENDING",
        },
        data: {
          status: "PROCESSING",
        },
      });

      return NextResponse.json({
        success: true,
        message: "Payment marked as processing",
      });
    }

    return NextResponse.json({
      success: true,
      message: "Event ignored",
    });
  } catch (error) {
    console.error("Razorpay webhook error:", error);

    return NextResponse.json(
      { success: false, message: "Webhook processing failed" },
      { status: 500 },
    );
  }
}
