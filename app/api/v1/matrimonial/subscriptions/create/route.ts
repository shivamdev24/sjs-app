// import { NextResponse } from "next/server";
// import Razorpay from "razorpay";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// export async function POST() {
//   const user = await getCurrentUser();
//   if (!user) {
//     return NextResponse.json(
//       { message: "Please log in to subscribe." },
//       { status: 401 },
//     );
//   }

//   const settings = await prisma.matrimonialSettings.findUnique({
//     where: { id: "default" },
//   });

//   if (!settings || !settings.subscriptionsEnabled) {
//     return NextResponse.json(
//       { message: "Subscriptions are not available right now." },
//       { status: 400 },
//     );
//   }

//   if (settings.currency !== "INR") {
//     return NextResponse.json(
//       { message: "The configured currency is not supported." },
//       { status: 400 },
//     );
//   }

//   const amountInPaise = Math.round(settings.subscriptionPrice.toNumber() * 100);
//   if (amountInPaise <= 0) {
//     return NextResponse.json(
//       { message: "Subscription price is not set." },
//       { status: 400 },
//     );
//   }

//   // Record the attempt before calling Razorpay, so every order has a row.
//   // The duration is saved now, so later admin changes don't affect this purchase.
//   const payment = await prisma.payment.create({
//     data: {
//       userId: user.id,
//       purpose: "MATRIMONIAL_SUBSCRIPTION",
//       amount: settings.subscriptionPrice,
//       currency: "INR",
//       method: "OTHER",
//       status: "PENDING",
//       gateway: "razorpay",
//       description: "Matrimonial membership",
//       metadata: { durationDays: settings.subscriptionDurationDays },
//     },
//     select: { id: true },
//   });

//   const razorpay = new Razorpay({
//     key_id: process.env.RAZORPAY_KEY_ID!,
//     key_secret: process.env.RAZORPAY_KEY_SECRET!,
//   });

//   try {
//     const order = await razorpay.orders.create({
//       amount: amountInPaise,
//       currency: "INR",
//       receipt: payment.id,
//       notes: { paymentId: payment.id, purpose: "MATRIMONIAL_SUBSCRIPTION" },
//     });

//     await prisma.payment.update({
//       where: { id: payment.id },
//       data: { gatewayOrderId: order.id },
//     });

//     return NextResponse.json({
//       orderId: order.id,
//       amount: amountInPaise,
//       currency: "INR",
//       keyId: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (error) {
//     await prisma.payment.update({
//       where: { id: payment.id },
//       data: { status: "FAILED" },
//     });

//     console.error("[Subscription] Razorpay order failed:", error);

//     return NextResponse.json(
//       { message: "Unable to start payment. Please try again." },
//       { status: 502 },
//     );
//   }
// }

import "@/services/payments/registerGateways";

import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { PaymentService } from "@/services/payments/PaymentService";

export async function POST() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { message: "Please log in to subscribe." },
      { status: 401 },
    );
  }

  const settings = await prisma.matrimonialSettings.findUnique({
    where: { id: "default" },
  });

  if (!settings || !settings.subscriptionsEnabled) {
    return NextResponse.json(
      { message: "Subscriptions are not available right now." },
      { status: 400 },
    );
  }

  if (settings.currency !== "INR") {
    return NextResponse.json(
      { message: "The configured currency is not supported." },
      { status: 400 },
    );
  }

  const amount = settings.subscriptionPrice.toNumber();

  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json(
      { message: "Subscription price is not set." },
      { status: 400 },
    );
  }

  // Save the payment attempt before creating the gateway order.
  // Preserve the subscription duration used at checkout.
  const payment = await prisma.payment.create({
    data: {
      userId: user.id,
      purpose: "MATRIMONIAL_SUBSCRIPTION",
      amount: settings.subscriptionPrice,
      currency: settings.currency,
      method: "OTHER",
      status: "PENDING",
      gateway: "razorpay",
      description: "Matrimonial membership",
      metadata: {
        durationDays: String(settings.subscriptionDurationDays),
      },
    },
    select: {
      id: true,
    },
  });

  try {
    const result = await PaymentService.createPayment("razorpay", {
      orderId: payment.id,
      orderNumber: payment.id,
      amount,
      currency: settings.currency,
      customer: {
        name: user.username || user.email,
        email: user.email,
        phone: "",
      },
      metadata: {
        paymentId: payment.id,
        purpose: "MATRIMONIAL_SUBSCRIPTION",
      },
    });

    const clientData = result.clientData;

    if (
      !clientData ||
      typeof clientData.key !== "string" ||
      typeof clientData.amount !== "number" ||
      typeof clientData.currency !== "string"
    ) {
      throw new Error("Invalid Razorpay checkout data.");
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        gatewayOrderId: result.gatewayOrderId,
      },
    });

    return NextResponse.json({
      orderId: result.gatewayOrderId,
      amount: clientData.amount,
      currency: clientData.currency,
      keyId: clientData.key,
    });
  } catch (error) {
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "FAILED",
      },
    });

    console.error("[Subscription] Payment creation failed:", error);

    return NextResponse.json(
      { message: "Unable to start payment. Please try again." },
      { status: 502 },
    );
  }
}
