import "server-only";

import { getPaymentGateway } from "./PaymentRegistry";

import type {
  PaymentGatewayName,
  CreatePaymentInput,
  CreatePaymentResult,
  VerifyPaymentInput,
  VerifyPaymentResult,
  RefundPaymentInput,
  RefundPaymentResult,
  WebhookVerificationInput,
  NormalizedPaymentWebhook,
} from "./types";

export class PaymentService {
  /**
   * Create a payment using the selected gateway.
   */
  static async createPayment(
    gatewayName: PaymentGatewayName,
    input: CreatePaymentInput,
  ): Promise<CreatePaymentResult> {
    if (input.amount !== undefined) {
      this.validateAmount(input.amount);
    }
    this.validateCurrency(input.currency);

    const gateway = getPaymentGateway(gatewayName);

    return gateway.createPayment(input);
  }

  /**
   * Verify a payment using the selected gateway.
   */
  static async verifyPayment(
    gatewayName: PaymentGatewayName,
    input: VerifyPaymentInput,
  ): Promise<VerifyPaymentResult> {
    if (!input.gatewayOrderId || !input.paymentId) {
      throw new Error("Payment verification details are required.");
    }

    const gateway = getPaymentGateway(gatewayName);

    return gateway.verifyPayment(input);
  }

  /**
   * Verify incoming gateway webhook signature.
   */
  static async verifyWebhook(
    gatewayName: PaymentGatewayName,
    input: WebhookVerificationInput,
  ): Promise<boolean> {
    const gateway = getPaymentGateway(gatewayName);

    return gateway.verifyWebhook(input);
  }

  /**
   * Parse a webhook after its signature has been verified.
   */
  static async parseWebhook(
    gatewayName: PaymentGatewayName,
    input: WebhookVerificationInput,
  ): Promise<NormalizedPaymentWebhook> {
    const gateway = getPaymentGateway(gatewayName);

    return gateway.parseWebhook(input);
  }

  /**
   * Refund a payment using the selected gateway.
   */
  static async refundPayment(
    gatewayName: PaymentGatewayName,
    input: RefundPaymentInput,
  ): Promise<RefundPaymentResult> {
    if (input.amount !== undefined) {
      this.validateAmount(input.amount);
    }
    this.validateCurrency(input.currency);

    const gateway = getPaymentGateway(gatewayName);

    return gateway.refundPayment(input);
  }

  private static validateAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Payment amount must be greater than zero.");
    }
  }

  private static validateCurrency(currency: string): void {
    if (!/^[A-Z]{3}$/.test(currency)) {
      throw new Error("Invalid payment currency.");
    }
  }
}
