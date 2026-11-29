import "@/services/payments/registerGateways";

import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";

import prisma from "@/lib/prisma";
import { getCheckoutUserId } from "@/lib/auth/checkout-auth";
import { PaymentService } from "@/services/payments/PaymentService";
import type { PaymentGatewayName } from "@/services/payments/types";

const addressSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(8).max(20),
  address: z.string().trim().min(5).max(255),
  landmark: z.string().trim().max(150).optional().default(""),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  postalCode: z.string().trim().min(4).max(12),
  country: z.string().trim().min(2).max(100),
});

const checkoutSchema = z
  .object({
    items: z
      .array(
        z.object({
          productId: z.string().min(1),
          quantity: z.number().int().min(1).max(99),
        }),
      )
      .min(1)
      .max(50),

    shippingAddress: addressSchema,
    billingAddress: addressSchema.optional(),
    paymentMethod: z.enum(["COD", "ONLINE"]),
    gateway: z.enum(["razorpay"]).optional().default("razorpay"),
    couponCode: z.string().trim().max(50).optional(),
  })
  .transform((data) => ({
    ...data,
    address: data.shippingAddress,
    billingAddress: data.billingAddress ?? data.shippingAddress,
  }));

type CheckoutInput = z.infer<typeof checkoutSchema>;

class CheckoutError extends Error {
  constructor(
    message: string,
    public statusCode = 400,
  ) {
    super(message);
    this.name = "CheckoutError";
  }
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

function toCents(value: Prisma.Decimal | number) {
  return Math.round(Number(value) * 100);
}

function fromCents(value: number) {
  return new Prisma.Decimal((value / 100).toFixed(2));
}

function createOrderNumber() {
  return `RFX-${randomBytes(16).toString("hex").toUpperCase()}`;
}

function mergeCartItems(items: CheckoutInput["items"]) {
  const quantities = new Map<string, number>();

  for (const item of items) {
    const quantity = (quantities.get(item.productId) ?? 0) + item.quantity;

    if (quantity > 99) {
      throw new CheckoutError("Maximum quantity per product is 99.");
    }

    quantities.set(item.productId, quantity);
  }

  return Array.from(quantities, ([productId, quantity]) => ({
    productId,
    quantity,
  }));
}

async function calculateCheckout(
  tx: Prisma.TransactionClient,
  input: CheckoutInput,
) {
  const cartItems = mergeCartItems(input.items);
  const productIds = cartItems.map((item) => item.productId);

  const products = await tx.product.findMany({
    where: {
      id: { in: productIds },
      isActive: true,
    },
    select: {
      id: true,
      name: true,
      sku: true,
      image: true,
      price: true,
      stock: true,
    },
  });

  if (products.length !== cartItems.length) {
    throw new CheckoutError("One or more products are unavailable.");
  }

  const productMap = new Map(products.map((product) => [product.id, product]));

  const snapshots = cartItems.map((item) => {
    const product = productMap.get(item.productId);

    if (!product) {
      throw new CheckoutError("Product not found.");
    }

    if (product.stock < item.quantity) {
      throw new CheckoutError(
        `Insufficient stock for ${product.name}. Available: ${product.stock}.`,
        409,
      );
    }

    const unitPriceCents = toCents(product.price);

    if (unitPriceCents <= 0) {
      throw new CheckoutError(`Invalid price for ${product.name}.`);
    }

    return {
      productId: product.id,
      productName: product.name,
      productSku: product.sku,
      productImage: product.image,
      quantity: item.quantity,
      unitPriceCents,
      lineTotalCents: unitPriceCents * item.quantity,
    };
  });

  const subtotalCents = snapshots.reduce(
    (total, item) => total + item.lineTotalCents,
    0,
  );

  // Replace these with your shipping and tax calculations when implemented.
  const shippingCents = cartItems.length * 99 * 100;
  const taxCents = 0;

  let discountCents = 0;
  let discountId: string | null = null;
  let couponCode: string | null = null;

  if (input.couponCode) {
    const normalizedCode = input.couponCode.toUpperCase();

    const discount = await tx.discount.findUnique({
      where: { code: normalizedCode },
    });

    if (!discount || !discount.isActive) {
      throw new CheckoutError("Invalid coupon code.");
    }

    const now = new Date();

    if (now < discount.startDate || now > discount.endDate) {
      throw new CheckoutError("This coupon is expired or not active yet.");
    }

    if (
      discount.usageLimit !== null &&
      discount.usageCount >= discount.usageLimit
    ) {
      throw new CheckoutError("This coupon has reached its usage limit.");
    }

    if (
      discount.minOrderAmount !== null &&
      subtotalCents < toCents(discount.minOrderAmount)
    ) {
      throw new CheckoutError(
        `Minimum order amount for this coupon is ₹${discount.minOrderAmount}.`,
      );
    }

    if (discount.discountType === "PERCENTAGE") {
      discountCents = Math.round((subtotalCents * discount.value) / 100);
    } else {
      discountCents = Math.round(discount.value * 100);
    }

    if (discount.maxDiscount !== null) {
      discountCents = Math.min(discountCents, toCents(discount.maxDiscount));
    }

    discountCents = Math.min(discountCents, subtotalCents);

    if (discountCents <= 0) {
      throw new CheckoutError("This coupon does not provide a valid discount.");
    }

    discountId = discount.id;
    couponCode = discount.code;
  }

  const totalCents = subtotalCents - discountCents + shippingCents + taxCents;

  if (totalCents <= 0) {
    throw new CheckoutError("Invalid checkout total.");
  }

  return {
    snapshots,
    subtotalCents,
    discountCents,
    shippingCents,
    taxCents,
    totalCents,
    discountId,
    couponCode,
  };
}

function createOrderItems(
  snapshots: Awaited<ReturnType<typeof calculateCheckout>>["snapshots"],
  subtotalCents: number,
  discountCents: number,
) {
  let remainingDiscountCents = discountCents;

  return snapshots.map((item, index) => {
    const itemDiscountCents =
      index === snapshots.length - 1
        ? remainingDiscountCents
        : Math.min(
            remainingDiscountCents,
            Math.floor((discountCents * item.lineTotalCents) / subtotalCents),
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

async function decrementStock(
  tx: Prisma.TransactionClient,
  snapshots: Awaited<ReturnType<typeof calculateCheckout>>["snapshots"],
) {
  for (const item of snapshots) {
    const updated = await tx.product.updateMany({
      where: {
        id: item.productId,
        isActive: true,
        stock: { gte: item.quantity },
      },
      data: {
        stock: { decrement: item.quantity },
      },
    });

    if (updated.count !== 1) {
      throw new CheckoutError(
        `Stock changed for ${item.productName}. Please refresh your cart.`,
        409,
      );
    }
  }
}

async function incrementCouponUsage(
  tx: Prisma.TransactionClient,
  discountId: string | null,
) {
  if (!discountId) return;

  const discount = await tx.discount.findUnique({
    where: { id: discountId },
  });

  if (!discount || !discount.isActive) {
    throw new CheckoutError("The coupon is no longer available.", 409);
  }

  const now = new Date();

  if (now < discount.startDate || now > discount.endDate) {
    throw new CheckoutError("The coupon has expired.", 409);
  }

  const updated = await tx.discount.updateMany({
    where: {
      id: discountId,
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
    throw new CheckoutError("The coupon usage limit has been reached.", 409);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid checkout information.",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const input = parsed.data;
    const userId = await getCheckoutUserId();

    // Calculate prices and validate products/coupon using database data.
    const checkout = await prisma.$transaction(
      async (tx) => calculateCheckout(tx, input),
      { maxWait: 10000, timeout: 20000 },
    );

    // ONLINE: create a session, not an Order.
    if (input.paymentMethod === "ONLINE") {
      const session = await prisma.checkoutSession.create({
        data: {
          userId,
          items: {
            version: 1,
            products: checkout.snapshots,
            subtotalCents: checkout.subtotalCents,
            discountCents: checkout.discountCents,
            shippingCents: checkout.shippingCents,
            taxCents: checkout.taxCents,
            discountId: checkout.discountId,
          },
          shippingAddress: input.address,
          billingAddress: input.billingAddress,
          couponCode: checkout.couponCode,
          gateway: input.gateway,
          amount: fromCents(checkout.totalCents),
          currency: "INR",
          status: "PENDING",
          expiresAt: new Date(Date.now() + 30 * 60 * 1000),
        },
      });

      try {
        const gatewayOrder = await PaymentService.createPayment(input.gateway, {
          orderId: session.id,
          orderNumber: session.id,
          amount: checkout.totalCents / 100,
          currency: "INR",
          customer: {
            name: input.address.fullName,
            email: input.address.email,
            phone: input.address.phone,
          },
          metadata: {
            checkoutSessionId: session.id,
          },
        });

        await prisma.checkoutSession.update({
          where: { id: session.id },
          data: {
            gatewayOrderId: gatewayOrder.gatewayOrderId,
          },
        });

        return NextResponse.json(
          {
            success: true,
            message: "Checkout session created. Complete your payment.",
            checkoutSessionId: session.id,
            paymentMethod: "ONLINE",
            paymentStatus: "PENDING",
            totalAmount: fromCents(checkout.totalCents).toString(),
            gateway: input.gateway,
            gatewayOrderId: gatewayOrder.gatewayOrderId,
            checkoutUrl: gatewayOrder.checkoutUrl ?? null,
            clientData: gatewayOrder.clientData ?? null,
          },
          { status: 201 },
        );
      } catch (error) {
        console.error("Payment gateway initialization failed:", error);

        await prisma.checkoutSession.update({
          where: { id: session.id },
          data: {
            status: "FAILED",
            failureReason: "Payment gateway initialization failed.",
          },
        });

        return jsonError(
          "Unable to initialize payment. Please try again.",
          502,
        );
      }
    }

    // COD: create the actual order immediately.
    const order = await prisma.$transaction(
      async (tx) => {
        await decrementStock(tx, checkout.snapshots);

        await incrementCouponUsage(tx, checkout.discountId);

        const order = await tx.order.create({
          data: {
            orderNumber: createOrderNumber(),
            userId,
            status: "CONFIRMED",
            paymentStatus: "PENDING",
            paymentMethod: "CASH_ON_DELIVERY",
            currency: "INR",
            subtotal: fromCents(checkout.subtotalCents),
            discountAmount: fromCents(checkout.discountCents),
            shippingAmount: fromCents(checkout.shippingCents),
            taxAmount: fromCents(checkout.taxCents),
            totalAmount: fromCents(checkout.totalCents),
            couponCode: checkout.couponCode,
            customerName: input.address.fullName,
            customerEmail: input.address.email,
            customerPhone: input.address.phone,
            shippingAddress: input.address,
            billingAddress: input.billingAddress,
            items: {
              create: createOrderItems(
                checkout.snapshots,
                checkout.subtotalCents,
                checkout.discountCents,
              ),
            },
            payments: {
              create: {
                amount: fromCents(checkout.totalCents),
                currency: "INR",
                method: "CASH_ON_DELIVERY",
                status: "PENDING",
                gateway: null,
              },
            },
            statusHistory: {
              create: {
                status: "CONFIRMED",
                note: "Order placed with Cash on Delivery.",
              },
            },
          },
        });

        if (checkout.discountId) {
          await tx.discountUsage.create({
            data: {
              discountId: checkout.discountId,
              userId,
              orderId: order.id,
              discountAmount: fromCents(checkout.discountCents),
            },
          });
        }

        return order;
      },
      { maxWait: 10000, timeout: 20000 },
    );

    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully.",
        orderNumber: order.orderNumber,
        paymentMethod: "COD",
        paymentStatus: "PENDING",
        totalAmount: order.totalAmount.toString(),
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof CheckoutError) {
      return jsonError(error.message, error.statusCode);
    }

    console.error("Checkout error:", error);
    return jsonError("Unable to process checkout. Please try again.", 500);
  }
}
