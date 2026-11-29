// import { NextRequest, NextResponse } from "next/server";
// import { createHmac, timingSafeEqual } from "node:crypto";
// import Razorpay from "razorpay";
// import { z } from "zod";

// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";

// const schema = z.object({
//   razorpay_order_id: z.string().min(1),
//   razorpay_payment_id: z.string().min(1),
//   razorpay_signature: z.string().min(1),
// });

// function jsonError(message: string, status: number) {
//   return NextResponse.json({ success: false, message }, { status });
// }

// function getPaymentMethod(method: string) {
//   switch (method.toLowerCase()) {
//     case "card":
//       return "CARD" as const;

//     case "upi":
//       return "UPI" as const;

//     case "netbanking":
//       return "NET_BANKING" as const;

//     case "wallet":
//       return "WALLET" as const;

//     default:
//       return "OTHER" as const;
//   }
// }

// function verifySignature(
//   orderId: string,
//   paymentId: string,
//   signature: string,
//   secret: string,
// ) {
//   const expected = createHmac("sha256", secret)
//     .update(`${orderId}|${paymentId}`)
//     .digest("hex");

//   const expectedBuffer = Buffer.from(expected, "hex");
//   const receivedBuffer = Buffer.from(signature, "hex");

//   return (
//     expectedBuffer.length === receivedBuffer.length &&
//     timingSafeEqual(expectedBuffer, receivedBuffer)
//   );
// }

// export async function POST(request: NextRequest) {
//   try {
//     const user = await getCurrentUser();

//     if (!user) {
//       return jsonError("Please log in to continue.", 401);
//     }

//     const body: unknown = await request.json();
//     const parsed = schema.safeParse(body);

//     if (!parsed.success) {
//       return jsonError("Invalid payment verification data.", 400);
//     }

//     const {
//       razorpay_order_id: orderId,
//       razorpay_payment_id: paymentId,
//       razorpay_signature: signature,
//     } = parsed.data;

//     const keyId = process.env.RAZORPAY_KEY_ID;
//     const keySecret = process.env.RAZORPAY_KEY_SECRET;

//     if (!keyId || !keySecret) {
//       console.error("[Subscription] Razorpay credentials are missing.");
//       return jsonError("Payment verification is not configured.", 500);
//     }

//     // Find the payment created by the subscription checkout API.
//     const payment = await prisma.payment.findFirst({
//       where: {
//         gatewayOrderId: orderId,
//         userId: user.id,
//         purpose: "MATRIMONIAL_SUBSCRIPTION",
//         gateway: "razorpay",
//       },
//       include: {
//         matrimonialSubscription: true,
//       },
//     });

//     if (!payment) {
//       return jsonError("Payment order not found.", 404);
//     }

//     // Idempotency: do not create another subscription for a verified payment.
//     if (payment.status === "PAID" && payment.matrimonialSubscriptionId) {
//       return NextResponse.json({
//         success: true,
//         message: "Subscription payment already verified.",
//       });
//     }

//     if (payment.status === "REFUNDED") {
//       return jsonError("This payment has been refunded.", 409);
//     }

//     // Verify Razorpay checkout signature.
//     if (!verifySignature(orderId, paymentId, signature, keySecret)) {
//       return jsonError("Invalid payment signature.", 400);
//     }

//     const razorpay = new Razorpay({
//       key_id: keyId,
//       key_secret: keySecret,
//     });

//     // Verify the actual payment status directly with Razorpay.
//     const razorpayPayment = await razorpay.payments.fetch(paymentId);

//     if (razorpayPayment.order_id !== orderId) {
//       return jsonError("Payment does not belong to this order.", 400);
//     }

//     const expectedAmount = Math.round(Number(payment.amount.toString()) * 100);

//     if (
//       razorpayPayment.amount !== expectedAmount ||
//       razorpayPayment.currency !== payment.currency
//     ) {
//       return jsonError("Payment amount or currency mismatch.", 400);
//     }

//     if (razorpayPayment.status !== "captured") {
//       if (razorpayPayment.status === "authorized") {
//         return jsonError(
//           "Payment is authorized but not yet captured. Please wait for confirmation.",
//           409,
//         );
//       }

//       return jsonError(
//         `Payment is not captured. Current status: ${razorpayPayment.status}.`,
//         409,
//       );
//     }

//     // Read the duration saved when the Razorpay order was created.
//     const metadata =
//       payment.metadata &&
//       typeof payment.metadata === "object" &&
//       !Array.isArray(payment.metadata)
//         ? (payment.metadata as Record<string, unknown>)
//         : {};

//     const durationDays = Number(metadata.durationDays);

//     if (!Number.isInteger(durationDays) || durationDays <= 0) {
//       console.error(
//         "[Subscription] Invalid duration in payment metadata:",
//         payment.id,
//         metadata,
//       );

//       return jsonError(
//         "Subscription duration is invalid. Please contact support.",
//         500,
//       );
//     }

//     const now = new Date();

//     // Update payment and create subscription atomically.
//     const result = await prisma.$transaction(async (tx) => {
//       const currentPayment = await tx.payment.findUnique({
//         where: { id: payment.id },
//       });

//       if (!currentPayment) {
//         throw new Error("Payment record no longer exists.");
//       }

//       if (
//         currentPayment.status === "PAID" &&
//         currentPayment.matrimonialSubscriptionId
//       ) {
//         return { alreadyVerified: true };
//       }

//       // Renew from the end of an existing paid membership.
//       const existingSubscription = await tx.matrimonialSubscription.findFirst({
//         where: {
//           userId: user.id,
//           status: "ACTIVE",
//           paymentStatus: "PAID",
//           expiresAt: { gt: now },
//         },
//         orderBy: { expiresAt: "desc" },
//       });

//       const startsAt =
//         existingSubscription && existingSubscription.expiresAt > now
//           ? existingSubscription.expiresAt
//           : now;

//       const expiresAt = new Date(startsAt);
//       expiresAt.setDate(expiresAt.getDate() + durationDays);

//       const subscription = await tx.matrimonialSubscription.create({
//         data: {
//           userId: user.id,
//           planName: "Premium Membership",
//           amount: currentPayment.amount,
//           status: "ACTIVE",
//           paymentStatus: "PAID",
//           startsAt,
//           expiresAt,
//           paymentReference: paymentId,
//           planCode: "PREMIUM",
//         },
//       });

//       await tx.payment.update({
//         where: {
//           id: currentPayment.id,
//         },
//         data: {
//           status: "PAID",
//           method: getPaymentMethod(razorpayPayment.method),
//           transactionId: paymentId,
//           paidAt: now,
//           matrimonialSubscriptionId: subscription.id,
//         },
//       });

//       return { alreadyVerified: false };
//     });

//     return NextResponse.json({
//       success: true,
//       message: result.alreadyVerified
//         ? "Subscription payment already verified."
//         : "Subscription activated successfully.",
//     });
//   } catch (error) {
//     console.error("[Subscription] Verification error:", error);

//     return jsonError(
//       "Unable to verify payment. Please contact support if your account was charged.",
//       500,
//     );
//   }
// }

import "@/services/payments/registerGateways";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { PaymentService } from "@/services/payments/PaymentService";

const schema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return jsonError("Please log in to continue.", 401);
    }

    const body: unknown = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Invalid payment verification data.", 400);
    }

    const {
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature,
    } = parsed.data;

    // Find the payment created by the subscription checkout API.
    const payment = await prisma.payment.findFirst({
      where: {
        gatewayOrderId: orderId,
        userId: user.id,
        purpose: "MATRIMONIAL_SUBSCRIPTION",
        gateway: "razorpay",
      },
    });

    if (!payment) {
      return jsonError("Payment order not found.", 404);
    }

    // Idempotency: don't create another subscription for a verified payment.
    if (payment.status === "PAID" && payment.matrimonialSubscriptionId) {
      return NextResponse.json({
        success: true,
        message: "Subscription payment already verified.",
      });
    }

    if (payment.status === "REFUNDED") {
      return jsonError("This payment has been refunded.", 409);
    }

    // Verify through the centralized payment service.
    let verification;

    try {
      verification = await PaymentService.verifyPayment("razorpay", {
        gatewayOrderId: orderId,
        paymentId,
        signature,
      });
    } catch (error) {
      console.error("[Subscription] Gateway verification failed:", error);
      return jsonError("Payment signature or verification failed.", 400);
    }

    if (verification.gatewayOrderId !== orderId) {
      return jsonError("Payment does not belong to this order.", 400);
    }

    if (verification.transactionId !== paymentId) {
      return jsonError("Payment transaction mismatch.", 400);
    }

    const expectedAmount = Math.round(payment.amount.toNumber() * 100);
    const receivedAmount = Math.round(verification.amount * 100);

    if (
      receivedAmount !== expectedAmount ||
      verification.currency !== payment.currency
    ) {
      return jsonError("Payment amount or currency mismatch.", 400);
    }

    if (verification.status !== "PAID" || !verification.success) {
      if (verification.status === "PROCESSING") {
        return jsonError(
          "Payment is authorized but not yet captured. Please wait for confirmation.",
          409,
        );
      }

      return jsonError(
        `Payment is not completed. Current status: ${verification.status}.`,
        409,
      );
    }

    // Read duration saved when the payment order was created.
    const metadata =
      payment.metadata &&
      typeof payment.metadata === "object" &&
      !Array.isArray(payment.metadata)
        ? (payment.metadata as Record<string, unknown>)
        : {};

    const durationDays = Number(metadata.durationDays);

    if (!Number.isInteger(durationDays) || durationDays <= 0) {
      console.error(
        "[Subscription] Invalid duration in payment metadata:",
        payment.id,
        metadata,
      );

      return jsonError(
        "Subscription duration is invalid. Please contact support.",
        500,
      );
    }

    const now = new Date();

    // Activate subscription and update payment atomically.
    const result = await prisma.$transaction(async (tx) => {
      const currentPayment = await tx.payment.findUnique({
        where: { id: payment.id },
      });

      if (!currentPayment) {
        throw new Error("Payment record no longer exists.");
      }

      if (
        currentPayment.status === "PAID" &&
        currentPayment.matrimonialSubscriptionId
      ) {
        return { alreadyVerified: true };
      }

      if (currentPayment.status === "REFUNDED") {
        throw new Error("This payment has already been refunded.");
      }

      // Extend from the end of an existing paid membership.
      const existingSubscription = await tx.matrimonialSubscription.findFirst({
        where: {
          userId: user.id,
          status: "ACTIVE",
          paymentStatus: "PAID",
          expiresAt: { gt: now },
        },
        orderBy: { expiresAt: "desc" },
      });

      const startsAt =
        existingSubscription && existingSubscription.expiresAt > now
          ? existingSubscription.expiresAt
          : now;

      const expiresAt = new Date(startsAt);
      expiresAt.setDate(expiresAt.getDate() + durationDays);

      const subscription = await tx.matrimonialSubscription.create({
        data: {
          userId: user.id,
          planName: "Premium Membership",
          amount: currentPayment.amount,
          status: "ACTIVE",
          paymentStatus: "PAID",
          startsAt,
          expiresAt,
          paymentReference: paymentId,
          planCode: "PREMIUM",
        },
      });

      await tx.payment.update({
        where: {
          id: currentPayment.id,
        },
        data: {
          status: "PAID",
          method: verification.method ?? "OTHER",
          transactionId: paymentId,
          paidAt: now,
          matrimonialSubscriptionId: subscription.id,
        },
      });

      return { alreadyVerified: false };
    });

    return NextResponse.json({
      success: true,
      message: result.alreadyVerified
        ? "Subscription payment already verified."
        : "Subscription activated successfully.",
    });
  } catch (error) {
    console.error("[Subscription] Verification error:", error);

    return jsonError(
      "Unable to verify payment. Please contact support if your account was charged.",
      500,
    );
  }
}
