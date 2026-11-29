import "@/services/payments/registerGateways";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";

import prisma from "@/lib/prisma";
import { getCheckoutUserId } from "@/lib/auth/checkout-auth";
import { PaymentService } from "@/services/payments/PaymentService";
import type { PaymentGatewayName } from "@/services/payments/types";
import { randomBytes } from "crypto";

const verifySchema = z.object({
  checkoutSessionId: z.string().min(1),
  paymentId: z.string().min(1).optional(),
  signature: z.string().min(1).optional(),
  razorpay_payment_id: z.string().min(1).optional(),
  razorpay_signature: z.string().min(1).optional(),
});

type CheckoutSnapshot = {
  version: number;
  products: Array<{
    productId: string;
    productName: string;
    productSku: string | null;
    productImage: string | null;
    quantity: number;
    unitPriceCents: number;
    lineTotalCents: number;
  }>;
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  taxCents: number;
  discountId: string | null;
};

class VerificationError extends Error {
  constructor(
    message: string,
    public statusCode = 400,
  ) {
    super(message);
    this.name = "VerificationError";
  }
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

function fromCents(value: number) {
  return new Prisma.Decimal((value / 100).toFixed(2));
}

function isCheckoutSnapshot(value: unknown): value is CheckoutSnapshot {
  if (!value || typeof value !== "object") return false;

  const data = value as Record<string, unknown>;

  return (
    data.version === 1 &&
    Array.isArray(data.products) &&
    typeof data.subtotalCents === "number" &&
    typeof data.discountCents === "number" &&
    typeof data.shippingCents === "number" &&
    typeof data.taxCents === "number" &&
    (typeof data.discountId === "string" || data.discountId === null) &&
    data.products.every((item: unknown) => {
      if (!item || typeof item !== "object") return false;

      const product = item as Record<string, unknown>;

      return (
        typeof product.productId === "string" &&
        typeof product.productName === "string" &&
        typeof product.quantity === "number" &&
        Number.isInteger(product.quantity) &&
        typeof product.unitPriceCents === "number" &&
        typeof product.lineTotalCents === "number"
      );
    })
  );
}

function buildOrderItems(snapshot: CheckoutSnapshot) {
  let remainingDiscountCents = snapshot.discountCents;

  return snapshot.products.map((item, index) => {
    const itemDiscountCents =
      index === snapshot.products.length - 1
        ? remainingDiscountCents
        : Math.min(
            remainingDiscountCents,
            Math.floor(
              (snapshot.discountCents * item.lineTotalCents) /
                snapshot.subtotalCents,
            ),
          );

    remainingDiscountCents -= itemDiscountCents;

    return {
      productId: item.productId,
      productName: item.productName,
      productSku: item.productSku,
      productImage: item.productImage,
      quantity: item.quantity,
      unitPrice: fromCents(item.unitPriceCents),
      discountAmount: fromCents(itemDiscountCents),
      taxAmount: fromCents(0),
      totalAmount: fromCents(item.lineTotalCents - itemDiscountCents),
    };
  });
}

async function reserveCouponUsage(
  tx: Prisma.TransactionClient,
  snapshot: CheckoutSnapshot,
  couponCode: string | null,
  userId: string | null,
  orderId: string,
) {
  if (!snapshot.discountId) {
    if (couponCode) {
      throw new VerificationError("Checkout coupon data does not match.", 409);
    }

    return;
  }

  if (!couponCode) {
    throw new VerificationError("Checkout coupon data is missing.", 409);
  }

  const discount = await tx.discount.findUnique({
    where: { id: snapshot.discountId },
  });

  if (!discount || !discount.isActive || discount.code !== couponCode) {
    throw new VerificationError(
      "The coupon is no longer valid. Payment was captured; contact support.",
      409,
    );
  }

  const now = new Date();

  if (now < discount.startDate || now > discount.endDate) {
    throw new VerificationError(
      "The coupon has expired. Payment was captured; contact support.",
      409,
    );
  }

  if (
    discount.minOrderAmount !== null &&
    snapshot.subtotalCents < Math.round(discount.minOrderAmount * 100)
  ) {
    throw new VerificationError(
      "The coupon minimum is no longer satisfied. Contact support.",
      409,
    );
  }

  let expectedDiscountCents =
    discount.discountType === "PERCENTAGE"
      ? Math.round((snapshot.subtotalCents * discount.value) / 100)
      : Math.round(discount.value * 100);

  if (discount.maxDiscount !== null) {
    expectedDiscountCents = Math.min(
      expectedDiscountCents,
      Math.round(discount.maxDiscount * 100),
    );
  }

  expectedDiscountCents = Math.min(
    expectedDiscountCents,
    snapshot.subtotalCents,
  );

  if (expectedDiscountCents !== snapshot.discountCents) {
    throw new VerificationError(
      "Coupon pricing changed after payment was started. Contact support.",
      409,
    );
  }

  const updated = await tx.discount.updateMany({
    where: {
      id: discount.id,
      isActive: true,
      ...(discount.usageLimit !== null
        ? { usageCount: { lt: discount.usageLimit } }
        : {}),
    },
    data: {
      usageCount: { increment: 1 },
    },
  });

  if (updated.count !== 1) {
    throw new VerificationError(
      "The coupon usage limit was reached. Payment was captured; contact support.",
      409,
    );
  }

  await tx.discountUsage.create({
    data: {
      discountId: discount.id,
      userId,
      orderId,
      discountAmount: fromCents(snapshot.discountCents),
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = verifySchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Invalid payment verification data.", 400);
    }

    const {
      checkoutSessionId,
      paymentId: genericPaymentId,
      signature: genericSignature,
      razorpay_payment_id,
      razorpay_signature,
    } = parsed.data;

    const paymentId = genericPaymentId ?? razorpay_payment_id;
    const signature = genericSignature ?? razorpay_signature;

    if (!paymentId || !signature) {
      return jsonError("Payment ID and signature are required.", 400);
    }

    const userId = await getCheckoutUserId();

    const session = await prisma.checkoutSession.findUnique({
      where: { id: checkoutSessionId },
      include: { order: true },
    });

    if (!session) {
      return jsonError("Checkout session not found.", 404);
    }

    if (session.userId && session.userId !== userId) {
      return jsonError("You cannot access this checkout session.", 403);
    }

    // Idempotency: a previously completed session already has its order.
    if (session.orderId && session.order) {
      return NextResponse.json({
        success: true,
        message: "Payment already verified.",
        orderNumber: session.order.orderNumber,
        paymentStatus: "PAID",
      });
    }

    if (session.status === "FAILED" || session.status === "EXPIRED") {
      return jsonError("This checkout session is no longer active.", 409);
    }

    if (!session.gatewayOrderId) {
      return jsonError("Gateway order was not created for this session.", 409);
    }

    if (session.gateway !== "razorpay") {
      return jsonError("Unsupported payment gateway.", 400);
    }

    const gatewayName = session.gateway as PaymentGatewayName;

    const verified = await PaymentService.verifyPayment(gatewayName, {
      gatewayOrderId: session.gatewayOrderId,
      paymentId,
      signature,
    });

    if (
      verified.gatewayOrderId !== session.gatewayOrderId ||
      verified.transactionId !== paymentId
    ) {
      return jsonError("Payment details do not match.", 400);
    }

    if (verified.currency !== session.currency) {
      return jsonError("Payment currency does not match checkout.", 400);
    }

    const verifiedAmount = new Prisma.Decimal(verified.amount.toFixed(2));

    if (!verifiedAmount.equals(session.amount)) {
      return jsonError("Payment amount does not match checkout.", 400);
    }

    if (!verified.success || verified.status !== "PAID") {
      return NextResponse.json(
        {
          success: false,
          message: "Payment has not been captured yet.",
          paymentStatus: verified.status,
        },
        { status: 409 },
      );
    }

    if (!isCheckoutSnapshot(session.items)) {
      console.error("Invalid checkout snapshot:", session.id);
      return jsonError("Checkout data is invalid. Contact support.", 500);
    }

    const snapshot = session.items;

    const calculatedTotal =
      snapshot.subtotalCents -
      snapshot.discountCents +
      snapshot.shippingCents +
      snapshot.taxCents;

    if (
      calculatedTotal <= 0 ||
      !fromCents(calculatedTotal).equals(session.amount)
    ) {
      return jsonError("Stored checkout total is invalid.", 409);
    }

    // Create the real order only after successful gateway verification.
    const result = await prisma.$transaction(
      async (tx) => {
        // Only one request can claim a pending session.
        const claimed = await tx.checkoutSession.updateMany({
          where: {
            id: session.id,
            status: "PENDING",
            orderId: null,
          },
          data: {
            status: "PROCESSING",
            gatewayPaymentId: paymentId,
          },
        });

        if (claimed.count !== 1) {
          throw new VerificationError(
            "This checkout session is already being processed. Retry shortly.",
            409,
          );
        }

        // Recheck and decrement stock atomically after payment capture.
        for (const item of snapshot.products) {
          const stockUpdate = await tx.product.updateMany({
            where: {
              id: item.productId,
              isActive: true,
              stock: { gte: item.quantity },
            },
            data: {
              stock: { decrement: item.quantity },
            },
          });

          if (stockUpdate.count !== 1) {
            throw new VerificationError(
              `Payment was captured, but stock is unavailable for ${item.productName}. Contact support for a refund.`,
              409,
            );
          }
        }

        const orderNumber = `RFX-${randomBytes(16)
          .toString("hex")
          .toUpperCase()}`;

        const order = await tx.order.create({
          data: {
            orderNumber,
            userId: session.userId,
            status: "CONFIRMED",
            paymentStatus: "PAID",
            paymentMethod: verified.method ?? "OTHER",
            currency: session.currency,
            subtotal: fromCents(snapshot.subtotalCents),
            discountAmount: fromCents(snapshot.discountCents),
            shippingAmount: fromCents(snapshot.shippingCents),
            taxAmount: fromCents(snapshot.taxCents),
            totalAmount: session.amount,
            couponCode: session.couponCode,
            customerName: (session.shippingAddress as { fullName: string })
              .fullName,
            customerEmail: (session.shippingAddress as { email: string }).email,
            customerPhone: (session.shippingAddress as { phone: string }).phone,
            shippingAddress: session.shippingAddress as Prisma.InputJsonValue,
            billingAddress: (session.billingAddress ??
              session.shippingAddress) as Prisma.InputJsonValue,
            paymentReference: verified.transactionId,
            paidAt: new Date(),
            items: {
              create: buildOrderItems(snapshot),
            },
            payments: {
              create: {
                userId: session.userId,
                purpose: "ORDER",

                amount: session.amount,
                currency: session.currency,

                method: "OTHER",
                status: "PAID",

                gateway: gatewayName,
                gatewayOrderId: session.gatewayOrderId,
                transactionId: verified.transactionId,

                description: `Order payment - ${orderNumber}`,

                paidAt: new Date(),
              },
            },
            statusHistory: {
              create: {
                status: "CONFIRMED",
                note: "Razorpay payment successfully verified.",
              },
            },
          },
        });

        await reserveCouponUsage(
          tx,
          snapshot,
          session.couponCode,
          session.userId,
          order.id,
        );

        await tx.checkoutSession.update({
          where: { id: session.id },
          data: {
            status: "PAID",
            gatewayPaymentId: paymentId,
            paidAt: new Date(),
            orderId: order.id,
          },
        });

        return {
          orderNumber: order.orderNumber,
          paymentStatus: "PAID" as const,
        };
      },
      {
        maxWait: 10000,
        timeout: 20000,
      },
    );

    return NextResponse.json({
      success: true,
      message: "Payment verified and order created successfully.",
      ...result,
    });
  } catch (error) {
    if (error instanceof VerificationError) {
      return jsonError(error.message, error.statusCode);
    }

    console.error("Payment verification error:", error);

    return jsonError(
      "Unable to verify payment. If money was deducted, contact support.",
      500,
    );
  }
}
