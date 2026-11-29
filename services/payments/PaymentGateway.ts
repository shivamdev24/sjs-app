import type {
  CreatePaymentInput,
  CreatePaymentResult,
  VerifyPaymentInput,
  VerifyPaymentResult,
  RefundPaymentInput,
  RefundPaymentResult,
  WebhookVerificationInput,
  NormalizedPaymentWebhook,
  PaymentGatewayName,
} from "./types";

export interface PaymentGateway {
  /**
   * Unique gateway identifier.
   */
  readonly name: PaymentGatewayName;

  /**
   * Create a payment session/order with the provider.
   */
  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;

  /**
   * Verify a payment after customer checkout.
   */
  verifyPayment(input: VerifyPaymentInput): Promise<VerifyPaymentResult>;

  /**
   * Verify the authenticity of a webhook request.
   */
  verifyWebhook(input: WebhookVerificationInput): Promise<boolean>;

  /**
   * Normalize a verified provider webhook into a common format.
   */
  parseWebhook(
    input: WebhookVerificationInput,
  ): Promise<NormalizedPaymentWebhook>;

  /**
   * Refund a captured payment.
   */
  refundPayment(input: RefundPaymentInput): Promise<RefundPaymentResult>;
}
