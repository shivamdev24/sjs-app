import type { PaymentGateway } from "./PaymentGateway";
import type { PaymentGatewayName } from "./types";
import { RazorpayGateway } from "./gateways/RazorpayGateway";

const gateways = new Map<PaymentGatewayName, PaymentGateway>();

/**
 * Register a payment gateway.
 */
export function registerPaymentGateway(gateway: PaymentGateway): void {
  if (gateways.has(gateway.name)) {
    throw new Error(`Payment gateway "${gateway.name}" is already registered.`);
  }

  gateways.set(gateway.name, gateway);
}

/**
 * Retrieve a registered payment gateway.
 */
export function getPaymentGateway(name: PaymentGatewayName): PaymentGateway {
  const gateway = gateways.get(name);

  if (!gateway) {
    throw new Error(`Payment gateway "${name}" is not registered.`);
  }

  return gateway;
}

/**
 * Check whether a gateway is registered.
 */
export function isPaymentGatewayRegistered(name: PaymentGatewayName): boolean {
  return gateways.has(name);
}

/**
 * Get all registered gateway names.
 */
export function getRegisteredPaymentGateways(): PaymentGatewayName[] {
  return Array.from(gateways.keys());
}

/**
 * Remove a gateway registration.
 */
export function unregisterPaymentGateway(name: PaymentGatewayName): boolean {
  return gateways.delete(name);
}

/**
 * Clear all registrations.
 * Useful for tests.
 */
export function clearPaymentGatewayRegistry(): void {
  gateways.clear();
}

registerPaymentGateway(new RazorpayGateway());
