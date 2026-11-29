import "server-only";

import {
  isPaymentGatewayRegistered,
  registerPaymentGateway,
} from "@/services/payments/PaymentRegistry";

import { RazorpayGateway } from "@/services/payments/gateways/RazorpayGateway";

if (!isPaymentGatewayRegistered("razorpay")) {
  registerPaymentGateway(new RazorpayGateway());
}
