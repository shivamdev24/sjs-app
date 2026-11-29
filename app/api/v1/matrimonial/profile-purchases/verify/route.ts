// import "@/services/payments/registerGateways";

// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";
// import { Prisma } from "@/generated/prisma/client";

// import prisma from "@/lib/prisma";
// import { getCheckoutUserId } from "@/lib/auth/checkout-auth";
// import { PaymentService } from "@/services/payments/PaymentService";

// const schema = z.object({
//   purchaseId: z.string().min(1),
//   paymentId: z.string().min(1),
//   gatewayOrderId: z.string().min(1),
//   signature: z.string().min(1),
// });

// class VerificationError extends Error {
//   constructor(
//     message: string,
//     public statusCode = 409,
//   ) {
//     super(message);
//     this.name = "VerificationError";
//   }
// }

// function jsonError(message: string, status: number) {
//   return NextResponse.json({ success: false, message }, { status });
// }

// export async function POST(request: NextRequest) {
//   let verifiedPurchaseId: string | null = null;

//   try {
//     const userId = await getCheckoutUserId();

//     if (!userId) {
//       return jsonError("Please log in to continue.", 401);
//     }

//     const body: unknown = await request.json();
//     const parsed = schema.safeParse(body);

//     if (!parsed.success) {
//       return jsonError("Invalid payment verification information.", 400);
//     }

//     const { purchaseId, paymentId, gatewayOrderId, signature } = parsed.data;

//     verifiedPurchaseId = purchaseId;

//     const purchase = await prisma.matrimonialProfilePurchase.findUnique({
//       where: { id: purchaseId },
//       select: {
//         id: true,
//         buyerId: true,
//         amount: true,
//         status: true,
//       },
//     });

//     if (!purchase) {
//       return jsonError("Profile purchase not found.", 404);
//     }

//     if (purchase.buyerId !== userId) {
//       return jsonError("You cannot access this purchase.", 403);
//     }

//     if (purchase.status === "PAID") {
//       return NextResponse.json({
//         success: true,
//         message: "Profile purchase already verified.",
//         purchaseId,
//         paymentStatus: "PAID",
//       });
//     }

//     if (purchase.status === "REFUNDED") {
//       return jsonError("This purchase has been refunded.", 409);
//     }

//     const payment = await prisma.payment.findUnique({
//       where: { gatewayOrderId },
//     });

//     if (!payment) {
//       return jsonError("Payment record not found.", 404);
//     }

//     if (
//       payment.userId !== userId ||
//       payment.matrimonialProfilePurchaseId !== purchase.id
//     ) {
//       return jsonError("Payment does not belong to this purchase.", 403);
//     }

//     if (
//       payment.gatewayOrderId !== gatewayOrderId ||
//       payment.gateway !== "razorpay" ||
//       payment.purpose !== "MATRIMONIAL_PROFILE_PURCHASE"
//     ) {
//       return jsonError("Invalid payment details.", 400);
//     }

//     // The payment and purchase amounts must agree.
//     if (!payment.amount.equals(purchase.amount)) {
//       return jsonError("Payment amount does not match the purchase.", 409);
//     }

//     if (payment.status === "REFUNDED") {
//       return jsonError("This payment has been refunded.", 409);
//     }

//     // Verify directly with Razorpay.
//     const verified = await PaymentService.verifyPayment("razorpay", {
//       gatewayOrderId,
//       paymentId,
//       signature,
//     });

//     if (
//       verified.gatewayOrderId !== gatewayOrderId ||
//       verified.transactionId !== paymentId
//     ) {
//       return jsonError("Payment details do not match.", 400);
//     }

//     if (verified.currency !== payment.currency) {
//       return jsonError("Payment currency does not match.", 400);
//     }

//     const verifiedAmount = new Prisma.Decimal(verified.amount.toFixed(2));

//     if (
//       !verifiedAmount.equals(payment.amount) ||
//       !verifiedAmount.equals(purchase.amount)
//     ) {
//       return jsonError("Payment amount does not match the purchase.", 400);
//     }

//     if (!verified.success || verified.status !== "PAID") {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Payment has not been captured yet.",
//           paymentStatus: verified.status,
//         },
//         { status: 409 },
//       );
//     }

//     const paidAt = new Date();

//     const result = await prisma.$transaction(async (tx) => {
//       const currentPurchase = await tx.matrimonialProfilePurchase.findUnique({
//         where: { id: purchaseId },
//       });

//       const currentPayment = await tx.payment.findUnique({
//         where: { id: payment.id },
//       });

//       if (!currentPurchase || !currentPayment) {
//         throw new VerificationError("Payment record not found.", 404);
//       }

//       if (currentPurchase.buyerId !== userId) {
//         throw new VerificationError("Purchase ownership changed.", 403);
//       }

//       if (currentPurchase.status === "PAID") {
//         return "ALREADY_PAID";
//       }

//       if (currentPurchase.status === "REFUNDED") {
//         throw new VerificationError("This purchase has been refunded.");
//       }

//       if (currentPayment.status === "REFUNDED") {
//         throw new VerificationError("This payment has been refunded.");
//       }

//       if (currentPayment.status === "PAID") {
//         if (currentPayment.transactionId !== verified.transactionId) {
//           throw new VerificationError("Payment transaction does not match.");
//         }
//       } else {
//         // Razorpay has independently confirmed this payment as PAID.
//         // This also recovers records previously marked FAILED or PROCESSING.
//         const paymentUpdated = await tx.payment.updateMany({
//           where: {
//             id: currentPayment.id,
//             status: {
//               in: ["PENDING", "PROCESSING", "FAILED"],
//             },
//           },
//           data: {
//             status: "PAID",
//             transactionId: verified.transactionId,
//             paidAt,
//           },
//         });

//         if (paymentUpdated.count !== 1) {
//           throw new VerificationError("Payment state changed. Please retry.");
//         }
//       }

//       const purchaseUpdated = await tx.matrimonialProfilePurchase.updateMany({
//         where: {
//           id: currentPurchase.id,
//           buyerId: userId,
//           status: "PENDING",
//         },
//         data: {
//           status: "PAID",
//           paymentReference: verified.transactionId,
//           paidAt,
//         },
//       });

//       if (purchaseUpdated.count !== 1) {
//         throw new VerificationError("Purchase state changed. Please retry.");
//       }

//       return "PAID";
//     });

//     return NextResponse.json({
//       success: true,
//       message:
//         result === "ALREADY_PAID"
//           ? "Profile purchase already verified."
//           : "Payment verified. Full profile access unlocked.",
//       purchaseId,
//       paymentStatus: "PAID",
//     });
//   } catch (error) {
//     if (error instanceof VerificationError) {
//       // If a concurrent webhook or verification request completed
//       // the purchase, return the committed result.
//       if (verifiedPurchaseId) {
//         const latestPurchase =
//           await prisma.matrimonialProfilePurchase.findUnique({
//             where: { id: verifiedPurchaseId },
//             select: {
//               status: true,
//               buyerId: true,
//             },
//           });

//         if (latestPurchase?.status === "PAID") {
//           return NextResponse.json({
//             success: true,
//             message: "Profile purchase already verified.",
//             purchaseId: verifiedPurchaseId,
//             paymentStatus: "PAID",
//           });
//         }
//       }

//       return jsonError(error.message, error.statusCode);
//     }

//     console.error("Matrimonial payment verification error:", error);

//     return jsonError(
//       "Unable to verify payment. If money was deducted, contact support.",
//       500,
//     );
//   }
// }

import "@/services/payments/registerGateways";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";

import prisma from "@/lib/prisma";
import { getCheckoutUserId } from "@/lib/auth/checkout-auth";
import { PaymentService } from "@/services/payments/PaymentService";

const schema = z.object({
  purchaseId: z.string().min(1),
  paymentId: z.string().min(1),
  gatewayOrderId: z.string().min(1),
  signature: z.string().min(1),
});

class VerificationError extends Error {
  constructor(
    message: string,
    public statusCode = 409,
  ) {
    super(message);
    this.name = "VerificationError";
  }
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

export async function POST(request: NextRequest) {
  let verifiedPurchaseId: string | null = null;

  try {
    const userId = await getCheckoutUserId();

    if (!userId) {
      return jsonError("Please log in to continue.", 401);
    }

    const body: unknown = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Invalid payment verification information.", 400);
    }

    const { purchaseId, paymentId, gatewayOrderId, signature } = parsed.data;

    verifiedPurchaseId = purchaseId;

    const purchase = await prisma.matrimonialProfilePurchase.findUnique({
      where: { id: purchaseId },
      select: {
        id: true,
        buyerId: true,
        amount: true,
        status: true,
      },
    });

    if (!purchase) {
      return jsonError("Profile purchase not found.", 404);
    }

    if (purchase.buyerId !== userId) {
      return jsonError("You cannot access this purchase.", 403);
    }

    if (purchase.status === "PAID") {
      return NextResponse.json({
        success: true,
        message: "Profile purchase already verified.",
        purchaseId,
        paymentStatus: "PAID",
      });
    }

    if (purchase.status === "REFUNDED") {
      return jsonError("This purchase has been refunded.", 409);
    }

    const payment = await prisma.payment.findUnique({
      where: { gatewayOrderId },
    });

    if (!payment) {
      return jsonError("Payment record not found.", 404);
    }

    if (
      payment.userId !== userId ||
      payment.matrimonialProfilePurchaseId !== purchase.id
    ) {
      return jsonError("Payment does not belong to this purchase.", 403);
    }

    if (
      payment.gateway !== "razorpay" ||
      payment.purpose !== "MATRIMONIAL_PROFILE_PURCHASE"
    ) {
      return jsonError("Invalid payment details.", 400);
    }

    if (!payment.amount.equals(purchase.amount)) {
      return jsonError("Payment amount does not match the purchase.", 409);
    }

    if (payment.status === "REFUNDED") {
      return jsonError("This payment has been refunded.", 409);
    }

    // Verify signature and fetch the actual gateway payment using PaymentService.
    const verified = await PaymentService.verifyPayment("razorpay", {
      gatewayOrderId,
      paymentId,
      signature,
    });

    if (
      verified.gatewayOrderId !== gatewayOrderId ||
      verified.transactionId !== paymentId
    ) {
      return jsonError("Payment details do not match.", 400);
    }

    if (verified.currency !== payment.currency) {
      return jsonError("Payment currency does not match.", 400);
    }

    const verifiedAmount = new Prisma.Decimal(verified.amount.toFixed(2));

    if (
      !verifiedAmount.equals(payment.amount) ||
      !verifiedAmount.equals(purchase.amount)
    ) {
      return jsonError("Payment amount does not match the purchase.", 400);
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

    const paidAt = new Date();

    const result = await prisma.$transaction(async (tx) => {
      const currentPurchase = await tx.matrimonialProfilePurchase.findUnique({
        where: { id: purchaseId },
      });

      const currentPayment = await tx.payment.findUnique({
        where: { id: payment.id },
      });

      if (!currentPurchase || !currentPayment) {
        throw new VerificationError("Payment record not found.", 404);
      }

      if (currentPurchase.buyerId !== userId) {
        throw new VerificationError("Purchase ownership changed.", 403);
      }

      if (currentPurchase.status === "PAID") {
        return "ALREADY_PAID";
      }

      if (currentPurchase.status === "REFUNDED") {
        throw new VerificationError("This purchase has been refunded.");
      }

      if (currentPayment.status === "REFUNDED") {
        throw new VerificationError("This payment has been refunded.");
      }

      if (currentPayment.status === "PAID") {
        if (currentPayment.transactionId !== verified.transactionId) {
          throw new VerificationError("Payment transaction does not match.");
        }

        // Recover the payment method if it was not recorded previously.
        await tx.payment.update({
          where: { id: currentPayment.id },
          data: {
            method: verified.method ?? currentPayment.method,
          },
        });
      } else {
        const paymentUpdated = await tx.payment.updateMany({
          where: {
            id: currentPayment.id,
            status: {
              in: ["PENDING", "PROCESSING", "FAILED"],
            },
          },
          data: {
            status: "PAID",
            method: verified.method ?? "OTHER",
            transactionId: verified.transactionId,
            paidAt,
          },
        });

        if (paymentUpdated.count !== 1) {
          throw new VerificationError("Payment state changed. Please retry.");
        }
      }

      const purchaseUpdated = await tx.matrimonialProfilePurchase.updateMany({
        where: {
          id: currentPurchase.id,
          buyerId: userId,
          status: "PENDING",
        },
        data: {
          status: "PAID",
          paymentReference: verified.transactionId,
          paidAt,
        },
      });

      if (purchaseUpdated.count !== 1) {
        throw new VerificationError("Purchase state changed. Please retry.");
      }

      return "PAID";
    });

    return NextResponse.json({
      success: true,
      message:
        result === "ALREADY_PAID"
          ? "Profile purchase already verified."
          : "Payment verified. Full profile access unlocked.",
      purchaseId,
      paymentStatus: "PAID",
    });
  } catch (error) {
    if (error instanceof VerificationError) {
      if (verifiedPurchaseId) {
        const latestPurchase =
          await prisma.matrimonialProfilePurchase.findUnique({
            where: { id: verifiedPurchaseId },
            select: {
              status: true,
              buyerId: true,
            },
          });

        if (
          latestPurchase?.status === "PAID" &&
          latestPurchase.buyerId === (await getCheckoutUserId())
        ) {
          return NextResponse.json({
            success: true,
            message: "Profile purchase already verified.",
            purchaseId: verifiedPurchaseId,
            paymentStatus: "PAID",
          });
        }
      }

      return jsonError(error.message, error.statusCode);
    }

    console.error("Matrimonial payment verification error:", error);

    return jsonError(
      "Unable to verify payment. If money was deducted, contact support.",
      500,
    );
  }
}
