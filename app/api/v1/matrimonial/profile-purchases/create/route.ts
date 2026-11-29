// import "@/services/payments/registerGateways";

// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";

// import prisma from "@/lib/prisma";
// import { getCheckoutUserId } from "@/lib/auth/checkout-auth";
// import { PaymentService } from "@/services/payments/PaymentService";

// const schema = z.object({
//   profileId: z.string().min(1),
// });

// function jsonError(message: string, status: number) {
//   return NextResponse.json({ success: false, message }, { status });
// }

// function getClientData(
//   gatewayOrderId: string,
//   amount: number,
//   currency: string,
//   buyer: { username: string | null; email: string },
// ) {
//   const key =
//     process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;

//   if (!key) {
//     throw new Error("Razorpay key ID is not configured.");
//   }

//   return {
//     key,
//     amount: Math.round(amount * 100),
//     currency,
//     name: "Matrimonial Profile Purchase",
//     orderId: gatewayOrderId,
//     customer: {
//       name: buyer.username || buyer.email,
//       email: buyer.email,
//     },
//   };
// }

// export async function POST(request: NextRequest) {
//   try {
//     const userId = await getCheckoutUserId();

//     if (!userId) {
//       return jsonError("Please log in to continue.", 401);
//     }

//     const body: unknown = await request.json();
//     const parsed = schema.safeParse(body);

//     if (!parsed.success) {
//       return jsonError("Invalid profile information.", 400);
//     }

//     const profile = await prisma.matrimonialProfile.findUnique({
//       where: { id: parsed.data.profileId },
//       select: {
//         id: true,
//         userId: true,
//         fullName: true,
//         status: true,
//       },
//     });

//     if (!profile || profile.status !== "ACTIVE") {
//       return jsonError("This profile is not available for purchase.", 404);
//     }

//     if (profile.userId === userId) {
//       return jsonError("You cannot purchase your own profile.", 403);
//     }

//     const settings = await prisma.matrimonialSettings.findUnique({
//       where: { id: "default" },
//       select: {
//         profilePurchasePrice: true,
//         profilePurchasesEnabled: true,
//         currency: true,
//       },
//     });

//     if (!settings || !settings.profilePurchasesEnabled) {
//       return jsonError("Profile purchases are currently disabled.", 403);
//     }

//     if (settings.currency !== "INR") {
//       return jsonError(
//         "The configured currency is not supported by Razorpay.",
//         400,
//       );
//     }

//     const buyer = await prisma.user.findUnique({
//       where: { id: userId },
//       select: {
//         id: true,
//         username: true,
//         email: true,
//         profile: {
//           select: {
//             phone: true,
//           },
//         },
//       },
//     });

//     if (!buyer) {
//       return jsonError("User account not found.", 404);
//     }

//     // Create the purchase once. Preserve its original price on retries.
//     const purchase = await prisma.matrimonialProfilePurchase.upsert({
//       where: {
//         buyerId_matrimonialProfileId: {
//           buyerId: userId,
//           matrimonialProfileId: profile.id,
//         },
//       },
//       create: {
//         buyerId: userId,
//         matrimonialProfileId: profile.id,
//         amount: settings.profilePurchasePrice,
//         status: "PENDING",
//       },
//       update: {},
//     });

//     if (purchase.status === "PAID") {
//       return jsonError("You have already purchased this profile.", 409);
//     }

//     const amount = Number(purchase.amount.toString());

//     if (!Number.isFinite(amount) || amount <= 0) {
//       return jsonError("The purchase amount is invalid.", 400);
//     }

//     // Prevent creating another checkout while payment is processing.
//     const processingPayment = await prisma.payment.findFirst({
//       where: {
//         matrimonialProfilePurchaseId: purchase.id,
//         gateway: "razorpay",
//         status: "PROCESSING",
//       },
//     });

//     if (processingPayment) {
//       return jsonError(
//         "Your payment is still processing. Please wait before trying again.",
//         409,
//       );
//     }

//     // Reuse an existing pending gateway order.
//     const existingPayment = await prisma.payment.findFirst({
//       where: {
//         matrimonialProfilePurchaseId: purchase.id,
//         gateway: "razorpay",
//         status: "PENDING",
//         gatewayOrderId: { not: null },
//       },
//       orderBy: { createdAt: "desc" },
//     });

//     if (existingPayment?.gatewayOrderId) {
//       return NextResponse.json({
//         success: true,
//         message: "Existing payment order retrieved.",
//         purchaseId: purchase.id,
//         gateway: "razorpay",
//         gatewayOrderId: existingPayment.gatewayOrderId,
//         clientData: getClientData(
//           existingPayment.gatewayOrderId,
//           Number(existingPayment.amount.toString()),
//           existingPayment.currency,
//           buyer,
//         ),
//       });
//     }

//     // Create a new Razorpay order after a failed or missing attempt.
//     const gatewayOrder = await PaymentService.createPayment("razorpay", {
//       orderId: purchase.id,
//       orderNumber: purchase.id,
//       amount,
//       currency: settings.currency,
//       customer: {
//         name: buyer.username || buyer.email,
//         email: buyer.email,
//         phone: buyer.profile?.phone || "",
//       },
//       metadata: {
//         purpose: "MATRIMONIAL_PROFILE_PURCHASE",
//         purchaseId: purchase.id,
//         profileId: profile.id,
//         buyerId: userId,
//       },
//     });

//     await prisma.payment.create({
//       data: {
//         userId,
//         purpose: "MATRIMONIAL_PROFILE_PURCHASE",
//         matrimonialProfilePurchaseId: purchase.id,
//         amount: purchase.amount,
//         currency: settings.currency,
//         method: "OTHER",
//         status: "PENDING",
//         gateway: "razorpay",
//         gatewayOrderId: gatewayOrder.gatewayOrderId,
//         description: `Profile access purchase - ${profile.fullName}`,
//         metadata: {
//           profileId: profile.id,
//           purchaseId: purchase.id,
//         },
//       },
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Payment order created successfully.",
//         purchaseId: purchase.id,
//         gateway: "razorpay",
//         gatewayOrderId: gatewayOrder.gatewayOrderId,
//         clientData: gatewayOrder.clientData ?? null,
//       },
//       { status: 201 },
//     );
//   } catch (error) {
//     console.error("Matrimonial purchase creation error:", error);

//     return jsonError("Unable to initialize payment. Please try again.", 500);
//   }
// }

import "@/services/payments/registerGateways";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getCheckoutUserId } from "@/lib/auth/checkout-auth";
import { PaymentService } from "@/services/payments/PaymentService";

const schema = z.object({
  profileId: z.string().min(1),
});

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

function getClientData(
  gatewayOrderId: string,
  amount: number,
  currency: string,
  buyer: { username: string | null; email: string },
) {
  const key =
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;

  if (!key) {
    throw new Error("Razorpay key ID is not configured.");
  }

  return {
    key,
    amount: Math.round(amount * 100),
    currency,
    name: "Matrimonial Profile Purchase",
    orderId: gatewayOrderId,
    customer: {
      name: buyer.username || buyer.email,
      email: buyer.email,
    },
  };
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getCheckoutUserId();

    if (!userId) {
      return jsonError("Please log in to continue.", 401);
    }

    const body: unknown = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Invalid profile information.", 400);
    }

    const profile = await prisma.matrimonialProfile.findUnique({
      where: { id: parsed.data.profileId },
      select: {
        id: true,
        userId: true,
        fullName: true,
        status: true,
      },
    });

    if (!profile || profile.status !== "ACTIVE") {
      return jsonError("This profile is not available for purchase.", 404);
    }

    if (profile.userId === userId) {
      return jsonError("You cannot purchase your own profile.", 403);
    }

    const settings = await prisma.matrimonialSettings.findUnique({
      where: { id: "default" },
      select: {
        profilePurchasePrice: true,
        profilePurchasesEnabled: true,
        currency: true,
      },
    });

    if (!settings || !settings.profilePurchasesEnabled) {
      return jsonError("Profile purchases are currently disabled.", 403);
    }

    if (settings.currency !== "INR") {
      return jsonError(
        "The configured currency is not supported by Razorpay.",
        400,
      );
    }

    const buyer = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        email: true,
        profile: {
          select: {
            phone: true,
          },
        },
      },
    });

    if (!buyer) {
      return jsonError("User account not found.", 404);
    }

    const purchase = await prisma.matrimonialProfilePurchase.upsert({
      where: {
        buyerId_matrimonialProfileId: {
          buyerId: userId,
          matrimonialProfileId: profile.id,
        },
      },
      create: {
        buyerId: userId,
        matrimonialProfileId: profile.id,
        amount: settings.profilePurchasePrice,
        status: "PENDING",
      },
      update: {},
    });

    if (purchase.status === "PAID") {
      return jsonError("You have already purchased this profile.", 409);
    }

    if (purchase.status === "REFUNDED") {
      return jsonError("This purchase has been refunded.", 409);
    }

    const amount = purchase.amount.toNumber();

    if (!Number.isFinite(amount) || amount <= 0) {
      return jsonError("The purchase amount is invalid.", 400);
    }

    const processingPayment = await prisma.payment.findFirst({
      where: {
        matrimonialProfilePurchaseId: purchase.id,
        gateway: "razorpay",
        status: "PROCESSING",
      },
    });

    if (processingPayment) {
      return jsonError(
        "Your payment is still processing. Please wait before trying again.",
        409,
      );
    }

    const existingPayment = await prisma.payment.findFirst({
      where: {
        matrimonialProfilePurchaseId: purchase.id,
        gateway: "razorpay",
        status: "PENDING",
        gatewayOrderId: { not: null },
      },
      orderBy: { createdAt: "desc" },
    });

    if (existingPayment?.gatewayOrderId) {
      return NextResponse.json({
        success: true,
        message: "Existing payment order retrieved.",
        purchaseId: purchase.id,
        gateway: "razorpay",
        gatewayOrderId: existingPayment.gatewayOrderId,
        clientData: getClientData(
          existingPayment.gatewayOrderId,
          existingPayment.amount.toNumber(),
          existingPayment.currency,
          buyer,
        ),
      });
    }

    // Create the local payment record before creating the gateway order.
    const payment = await prisma.payment.create({
      data: {
        userId,
        purpose: "MATRIMONIAL_PROFILE_PURCHASE",
        matrimonialProfilePurchaseId: purchase.id,
        amount: purchase.amount,
        currency: settings.currency,
        method: "OTHER",
        status: "PENDING",
        gateway: "razorpay",
        description: `Profile access purchase - ${profile.fullName}`,
        metadata: {
          profileId: profile.id,
          purchaseId: purchase.id,
          buyerId: userId,
        },
      },
    });

    try {
      const gatewayOrder = await PaymentService.createPayment("razorpay", {
        orderId: payment.id,
        orderNumber: payment.id,
        amount,
        currency: settings.currency,
        customer: {
          name: buyer.username || buyer.email,
          email: buyer.email,
          phone: buyer.profile?.phone || "",
        },
        metadata: {
          purpose: "MATRIMONIAL_PROFILE_PURCHASE",
          paymentId: payment.id,
          purchaseId: purchase.id,
          profileId: profile.id,
          buyerId: userId,
        },
      });

      if (!gatewayOrder.clientData) {
        throw new Error("Gateway checkout data is missing.");
      }

      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          gatewayOrderId: gatewayOrder.gatewayOrderId,
        },
      });

      return NextResponse.json(
        {
          success: true,
          message: "Payment order created successfully.",
          purchaseId: purchase.id,
          gateway: "razorpay",
          gatewayOrderId: gatewayOrder.gatewayOrderId,
          clientData: gatewayOrder.clientData,
        },
        { status: 201 },
      );
    } catch (error) {
      await prisma.payment.update({
        where: { id: payment.id },
        data: { status: "FAILED" },
      });

      throw error;
    }
  } catch (error) {
    console.error("Matrimonial purchase creation error:", error);

    return jsonError("Unable to initialize payment. Please try again.", 500);
  }
}
