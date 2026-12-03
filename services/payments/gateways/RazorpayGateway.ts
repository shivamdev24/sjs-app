import "server-only";

import Razorpay from "razorpay";
import { createHmac, timingSafeEqual } from "node:crypto";

import type { PaymentGateway } from "../PaymentGateway";

import type {
  CreatePaymentInput,
  CreatePaymentResult,
  VerifyPaymentInput,
  VerifyPaymentResult,
  RefundPaymentInput,
  RefundPaymentResult,
  WebhookVerificationInput,
  NormalizedPaymentWebhook,
  GatewayPaymentMethod,
} from "../types";

type RazorpayEntity = Record<string, unknown>;

function mapRazorpayMethod(method: unknown): GatewayPaymentMethod {
  switch (String(method).toLowerCase()) {
    case "card":
      return "CARD";
    case "upi":
      return "UPI";
    case "netbanking":
      return "NET_BANKING";
    case "wallet":
      return "WALLET";
    default:
      return "OTHER";
  }
}

function asRecord(value: unknown): RazorpayEntity {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as RazorpayEntity;
  }

  return {};
}

function getString(value: unknown, field: string): string | undefined {
  const result = asRecord(value)[field];

  return typeof result === "string" ? result : undefined;
}

function getNumber(value: unknown, field: string): number | undefined {
  const result = asRecord(value)[field];

  return typeof result === "number" ? result : undefined;
}

function getNested(value: unknown, ...fields: string[]): unknown {
  let current: unknown = value;

  for (const field of fields) {
    current = asRecord(current)[field];
  }

  return current;
}

function toMinorUnits(amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Invalid payment amount.");
  }

  // Razorpay INR amounts are represented in paise.
  const minorAmount = Math.round((amount + Number.EPSILON) * 100);

  if (!Number.isSafeInteger(minorAmount)) {
    throw new Error("Payment amount is too large.");
  }

  return minorAmount;
}

function fromMinorUnits(amount: number): number {
  return amount / 100;
}

function safeCompare(expected: string, received: string): boolean {
  if (!/^[a-f0-9]{64}$/i.test(received)) {
    return false;
  }

  const expectedBuffer = Buffer.from(expected, "hex");
  const receivedBuffer = Buffer.from(received, "hex");

  if (expectedBuffer.length !== receivedBuffer.length) {
    return false;
  }

  return timingSafeEqual(expectedBuffer, receivedBuffer);
}

export class RazorpayGateway implements PaymentGateway {
  readonly name = "razorpay" as const;

  private get client(): Razorpay {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      throw new Error("Razorpay credentials are not configured.");
    }

    return new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  }

  /**
   * Create a Razorpay order.
   */
  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    const amount = toMinorUnits(input.amount);

    if (input.currency !== "INR") {
      throw new Error("This Razorpay adapter currently supports INR only.");
    }

    const order = await this.client.orders.create({
      amount,
      currency: input.currency,
      receipt: input.orderNumber.slice(0, 40),
      notes: {
        localOrderId: input.orderId,
        orderNumber: input.orderNumber,
        ...(input.metadata ?? {}),
      },
    });

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    if (!keyId) {
      throw new Error("NEXT_PUBLIC_RAZORPAY_KEY_ID is not configured.");
    }

    return {
      gateway: this.name,
      gatewayOrderId: order.id,
      amount: input.amount,
      currency: input.currency,

      clientData: {
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Sagar Jyotish Sagar",
        orderId: order.id,
        customer: input.customer,
      },
    };
  }

  /**
   * Verify Razorpay checkout payment.
   */
  async verifyPayment(input: VerifyPaymentInput): Promise<VerifyPaymentResult> {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      throw new Error("Razorpay credentials are not configured.");
    }

    if (!input.signature) {
      throw new Error("Payment signature is required.");
    }

    const expectedSignature = createHmac("sha256", keySecret)
      .update(`${input.gatewayOrderId}|${input.paymentId}`)
      .digest("hex");

    if (!safeCompare(expectedSignature, input.signature)) {
      throw new Error("Invalid Razorpay payment signature.");
    }

    const payment = await this.client.payments.fetch(input.paymentId);

    if (payment.order_id !== input.gatewayOrderId) {
      throw new Error(
        "Payment does not belong to the supplied Razorpay order.",
      );
    }

    if (payment.currency !== "INR") {
      throw new Error("Unexpected payment currency.");
    }

    let status: VerifyPaymentResult["status"] = "PENDING";

    if (payment.status === "captured") {
      status = "PAID";
    } else if (payment.status === "failed") {
      status = "FAILED";
    } else if (payment.status === "authorized") {
      status = "PROCESSING";
    }

    return {
      success: status === "PAID",
      gateway: this.name,
      gatewayOrderId: input.gatewayOrderId,
      transactionId: payment.id,
      amount: fromMinorUnits(Number(payment.amount)),
      currency: payment.currency,
      status,
      message: `Razorpay payment status: ${payment.status}`,
      method: mapRazorpayMethod(payment.method),
    };
  }

  /**
   * Verify Razorpay webhook signature.
   */
  async verifyWebhook(input: WebhookVerificationInput): Promise<boolean> {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret) {
      throw new Error("Razorpay webhook secret is not configured.");
    }

    if (!input.signature) {
      return false;
    }

    const expectedSignature = createHmac("sha256", webhookSecret)
      .update(input.rawBody)
      .digest("hex");

    return safeCompare(expectedSignature, input.signature);
  }

  /**
   * Normalize Razorpay webhook events.
   *
   * Call only after verifyWebhook() returns true.
   */
  async parseWebhook(
    input: WebhookVerificationInput,
  ): Promise<NormalizedPaymentWebhook> {
    let event: unknown;

    try {
      event = JSON.parse(input.rawBody);
    } catch {
      throw new Error("Invalid Razorpay webhook JSON.");
    }

    const eventType = getString(event, "event");

    if (!eventType) {
      throw new Error("Missing Razorpay webhook event.");
    }

    const eventId = input.headers["x-razorpay-event-id"];

    if (eventType.startsWith("payment.")) {
      const payment = getNested(event, "payload", "payment", "entity");

      const gatewayOrderId = getString(payment, "order_id");

      const transactionId = getString(payment, "id");

      const amount = getNumber(payment, "amount");

      const currency = getString(payment, "currency");

      if (!transactionId || amount === undefined || !currency) {
        throw new Error("Incomplete Razorpay payment webhook.");
      }

      let status: NormalizedPaymentWebhook["status"] = "PENDING";

      switch (eventType) {
        case "payment.captured":
          status = "PAID";
          break;

        case "payment.failed":
          status = "FAILED";
          break;

        case "payment.authorized":
          status = "PROCESSING";
          break;

        default:
          throw new Error(`Unsupported Razorpay event: ${eventType}`);
      }

      return {
        gateway: this.name,
        eventId,
        eventType,
        gatewayOrderId,
        transactionId,
        amount: fromMinorUnits(amount),
        currency,
        status,
        rawEvent: event,
        method: mapRazorpayMethod(getString(payment, "method")),
      };
    }

    if (eventType === "refund.processed" || eventType === "refund.failed") {
      const refund = getNested(event, "payload", "refund", "entity");

      const transactionId = getString(refund, "payment_id");

      const refundAmount = getNumber(refund, "amount");

      const currency = getString(refund, "currency");

      if (!transactionId || refundAmount === undefined || !currency) {
        throw new Error("Incomplete Razorpay refund webhook.");
      }

      return {
        gateway: this.name,
        eventId,
        eventType,
        transactionId,
        amount: fromMinorUnits(refundAmount),
        currency,
        status: eventType === "refund.processed" ? "REFUNDED" : "FAILED",
        rawEvent: event,
      };
    }

    throw new Error(`Unsupported Razorpay webhook event: ${eventType}`);
  }

  /**
   * Refund a captured Razorpay payment.
   */
  async refundPayment(input: RefundPaymentInput): Promise<RefundPaymentResult> {
    if (input.currency !== "INR") {
      throw new Error("This Razorpay adapter currently supports INR only.");
    }

    const refundOptions: {
      amount?: number;
      notes?: Record<string, string>;
    } = {};

    if (input.amount !== undefined) {
      refundOptions.amount = toMinorUnits(input.amount);
    }

    if (input.reason) {
      refundOptions.notes = {
        reason: input.reason,
      };
    }

    const refund = await this.client.payments.refund(
      input.transactionId,
      refundOptions,
    );

    let status: RefundPaymentResult["status"] = "PENDING";

    if (refund.status === "processed") {
      status = "PROCESSED";
    } else if (refund.status === "failed") {
      status = "FAILED";
    }

    return {
      success: status === "PROCESSED",
      gateway: this.name,
      refundId: refund.id,
      transactionId: input.transactionId,
      amount: fromMinorUnits(Number(refund.amount)),
      currency: input.currency,
      status,
    };
  }
}
