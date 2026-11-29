"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayInstance = {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: { error?: { description?: string } }) => void,
  ) => void;
};

type RazorpayConstructor = new (
  options: Record<string, unknown>,
) => RazorpayInstance;

const CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

function getRazorpay() {
  return (window as unknown as { Razorpay?: RazorpayConstructor }).Razorpay;
}

function loadCheckoutScript(): Promise<boolean> {
  if (getRazorpay()) return Promise.resolve(true);

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = CHECKOUT_SCRIPT;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function getPaymentMethod(method: string) {
  switch (method.toLowerCase()) {
    case "card":
      return "CARD" as const;

    case "upi":
      return "UPI" as const;

    case "netbanking":
      return "NET_BANKING" as const;

    case "wallet":
      return "WALLET" as const;

    default:
      return "OTHER" as const;
  }
}

export function SubscribeButton({
  email,
  label,
}: {
  email: string;
  label: string;
}) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubscribe() {
    setError(null);
    setIsPending(true);

    try {
      const loaded = await loadCheckoutScript();
      const Razorpay = getRazorpay();

      if (!loaded || !Razorpay) {
        throw new Error(
          "The payment window could not load. Check your connection and try again.",
        );
      }

      const orderRes = await fetch("/api/v1/matrimonial/subscriptions/create", {
        method: "POST",
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        throw new Error(orderData.message ?? "Unable to start payment.");
      }

      const checkout = new Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.orderId,
        name: "Matrimonial Membership",
        description: "Premium subscription",
        prefill: { email },
        theme: { color: "#ea580c" },
        modal: {
          ondismiss: () => setIsPending(false),
        },
        handler: async (response: RazorpaySuccess) => {
          try {
            const verifyRes = await fetch(
              "/api/v1/matrimonial/subscriptions/verify",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(response),
              },
            );

            if (!verifyRes.ok) {
              const data = await verifyRes.json().catch(() => ({}));
              throw new Error(
                data.message ?? "Payment could not be confirmed.",
              );
            }

            router.push("/dashboard/matrimonial");
            router.refresh();
          } catch (err) {
            setError(
              `${
                err instanceof Error
                  ? err.message
                  : "Payment could not be confirmed."
              } Keep this payment ID for support: ${
                response.razorpay_payment_id
              }`,
            );
            setIsPending(false);
          }
        },
      });

      checkout.on("payment.failed", (failure) => {
        setError(
          failure.error?.description ?? "Payment failed. Please try again.",
        );
        setIsPending(false);
      });

      checkout.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setIsPending(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        onClick={handleSubscribe}
        disabled={isPending}
        className="h-11 w-full bg-orange-600 hover:bg-orange-700"
      >
        {isPending ? "Opening secure payment..." : label}
      </Button>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
