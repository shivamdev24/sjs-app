// import "@/services/payments/registerGateways";

// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";

// import prisma from "@/lib/prisma";
// import { PaymentService } from "@/services/payments/PaymentService";

// const verifySchema = z.object({
//   orderId: z.string().min(1),
//   razorpay_payment_id: z.string().min(1),
//   razorpay_order_id: z.string().min(1),
//   razorpay_signature: z.string().min(1),
// });

// function toPaise(amount: number | string) {
//   return Math.round(Number(amount) * 100);
// }

// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();
//     const parsed = verifySchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid payment verification details.",
//         },
//         { status: 400 },
//       );
//     }

//     const {
//       orderId,
//       razorpay_payment_id,
//       razorpay_order_id,
//       razorpay_signature,
//     } = parsed.data;

//     // Find the payment using our own database order ID.
//     const payment = await prisma.payment.findFirst({
//       where: {
//         orderId,
//         gateway: "razorpay",
//         gatewayOrderId: razorpay_order_id,
//       },
//       include: {
//         order: true,
//       },
//     });

//     if (!payment) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Payment record not found.",
//         },
//         { status: 404 },
//       );
//     }

//     // Verify payment using the registered Razorpay gateway.
//     const verification = await PaymentService.verifyPayment("razorpay", {
//       gatewayOrderId: razorpay_order_id,
//       paymentId: razorpay_payment_id,
//       signature: razorpay_signature,
//     });

//     if (!verification.success || verification.status !== "PAID") {
//       return NextResponse.json(
//         {
//           success: false,
//           message: verification.message || "Payment verification failed.",
//           paymentStatus: verification.status,
//         },
//         { status: 400 },
//       );
//     }

//     // Ensure the verified amount and currency match our database.
//     if (
//       toPaise(verification.amount) !== toPaise(payment.amount.toString()) ||
//       verification.currency !== payment.currency
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Payment amount or currency mismatch.",
//         },
//         { status: 400 },
//       );
//     }

//     // Handle repeated verification requests safely.
//     if (payment.status === "PAID") {
//       if (payment.transactionId !== razorpay_payment_id) {
//         return NextResponse.json(
//           {
//             success: false,
//             message: "Payment transaction does not match.",
//           },
//           { status: 409 },
//         );
//       }

//       return NextResponse.json({
//         success: true,
//         message: "Payment already verified.",
//         orderId: payment.orderId,
//         orderNumber: payment.order.orderNumber,
//         paymentStatus: "PAID",
//       });
//     }

//     // Update payment and order together.
//     await prisma.$transaction(async (tx) => {
//       const latestPayment = await tx.payment.findUnique({
//         where: { id: payment.id },
//       });

//       if (!latestPayment) {
//         throw new Error("Payment record no longer exists.");
//       }

//       if (latestPayment.status === "PAID") {
//         if (latestPayment.transactionId !== razorpay_payment_id) {
//           throw new Error("Payment transaction mismatch.");
//         }
//         return;
//       }

//       await tx.payment.update({
//         where: { id: payment.id },
//         data: {
//           status: "PAID",
//           transactionId: razorpay_payment_id,
//           paidAt: new Date(),
//         },
//       });

//       await tx.order.update({
//         where: { id: orderId },
//         data: {
//           paymentStatus: "PAID",
//           status: "CONFIRMED",
//           paymentReference: razorpay_payment_id,
//           paidAt: new Date(),
//         },
//       });
//     });

//     return NextResponse.json({
//       success: true,
//       message: "Payment verified successfully.",
//       orderId,
//       orderNumber: payment.order.orderNumber,
//       paymentStatus: "PAID",
//     });
//   } catch (error) {
//     console.error("Payment verification error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to verify payment.",
//       },
//       { status: 500 },
//     );
//   }
// }

import "@/services/payments/registerGateways";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { PaymentService } from "@/services/payments/PaymentService";

const verifySchema = z.object({
  orderId: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

function toPaise(amount: number | string) {
  return Math.round(Number(amount) * 100);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = verifySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid payment verification details.",
        },
        { status: 400 },
      );
    }

    const {
      orderId,
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
    } = parsed.data;

    // Find payment using our internal database order ID.
    const payment = await prisma.payment.findFirst({
      where: {
        orderId,
        gateway: "razorpay",
        gatewayOrderId: razorpay_order_id,
      },
      include: {
        order: true,
      },
    });

    if (!payment) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment record not found.",
        },
        { status: 404 },
      );
    }

    // Ensure the payment has a valid associated order.
    if (!payment.order) {
      return NextResponse.json(
        {
          success: false,
          message: "Associated order not found for this payment.",
        },
        { status: 404 },
      );
    }

    const orderNumber = payment.order.orderNumber;

    // Verify payment using the registered Razorpay gateway.
    const verification = await PaymentService.verifyPayment("razorpay", {
      gatewayOrderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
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

    // Ensure verified amount and currency match our database.
    if (
      toPaise(verification.amount) !== toPaise(payment.amount.toString()) ||
      verification.currency !== payment.currency
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment amount or currency mismatch.",
        },
        { status: 400 },
      );
    }

    // Handle repeated verification requests safely.
    if (payment.status === "PAID") {
      if (payment.transactionId !== razorpay_payment_id) {
        return NextResponse.json(
          {
            success: false,
            message: "Payment transaction does not match.",
          },
          { status: 409 },
        );
      }

      return NextResponse.json({
        success: true,
        message: "Payment already verified.",
        orderId: payment.orderId,
        orderNumber,
        paymentStatus: "PAID",
      });
    }

    // Update payment and order together.
    await prisma.$transaction(async (tx) => {
      const latestPayment = await tx.payment.findUnique({
        where: { id: payment.id },
      });

      if (!latestPayment) {
        throw new Error("Payment record no longer exists.");
      }

      if (latestPayment.status === "PAID") {
        if (latestPayment.transactionId !== razorpay_payment_id) {
          throw new Error("Payment transaction mismatch.");
        }

        return;
      }

      await tx.payment.update({
        where: { id: payment.id },
        data: {
          status: "PAID",
          transactionId: razorpay_payment_id,
          paidAt: new Date(),
        },
      });

      await tx.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: "PAID",
          status: "CONFIRMED",
          paymentReference: razorpay_payment_id,
          paidAt: new Date(),
        },
      });
    });

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully.",
      orderId,
      orderNumber,
      paymentStatus: "PAID",
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify payment.",
      },
      { status: 500 },
    );
  }
}
