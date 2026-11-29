export type PaymentGatewayName =
  | "razorpay"
  | "cashfree"
  | "phonepe"
  | "payu"
  | "stripe";

export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

export type PaymentEnvironment = "TEST" | "LIVE";

export interface PaymentCustomer {
  name: string;
  email: string;
  phone: string;
}

export interface CreatePaymentInput {
  orderId: string;
  orderNumber: string;
  amount: number;
  currency: string;
  customer: PaymentCustomer;
  returnUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
}

export interface CreatePaymentResult {
  gateway: PaymentGatewayName;
  gatewayOrderId: string;
  amount: number;
  currency: string;

  // Used by redirect-based gateways.
  checkoutUrl?: string;

  // Used by client-side checkout SDKs.
  clientData?: Record<string, unknown>;
}

export interface VerifyPaymentInput {
  gatewayOrderId: string;
  paymentId: string;
  signature?: string;
}

export interface VerifyPaymentResult {
  success: boolean;
  gateway: PaymentGatewayName;
  gatewayOrderId: string;
  transactionId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  message?: string;

  method?: GatewayPaymentMethod;
}

export interface RefundPaymentInput {
  transactionId: string;
  amount?: number;
  currency: string;
  reason?: string;
  metadata?: Record<string, string>;
}

export interface RefundPaymentResult {
  success: boolean;
  gateway: PaymentGatewayName;
  refundId: string;
  transactionId: string;
  amount: number;
  currency: string;
  status: "PENDING" | "PROCESSED" | "FAILED";
}

export interface WebhookVerificationInput {
  rawBody: string;
  signature: string;
  headers: Record<string, string>;
}

export interface NormalizedPaymentWebhook {
  gateway: PaymentGatewayName;
  eventId?: string;
  eventType: string;
  gatewayOrderId?: string;
  transactionId?: string;
  amount?: number;
  currency?: string;
  status: PaymentStatus;
  rawEvent?: unknown;
  method?: GatewayPaymentMethod;
}

export interface GatewayCredentials {
  environment: PaymentEnvironment;
  credentials: Record<string, string>;
}

export type GatewayPaymentMethod =
  | "CARD"
  | "UPI"
  | "NET_BANKING"
  | "WALLET"
  | "OTHER";
