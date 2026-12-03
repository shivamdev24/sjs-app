"use client";

import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/components/store/cart-store";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Truck,
  CreditCard,
  Package,
  MapPin,
  UserRound,
  Mail,
  Phone,
  Tag,
  LockKeyhole,
  LoaderCircle,
  ShoppingBag,
  AlertCircle,
} from "lucide-react";

const COURIER_CHARGE_PER_PRODUCT = 99;

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

type Address = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

const emptyAddress: Address = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

const inputClass =
  "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10";

const labelClass = "mb-2 block text-sm font-semibold text-foreground";

export default function CheckoutPage() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [shipping, setShipping] = useState<Address>(emptyAddress);
  const [billing, setBilling] = useState<Address>(emptyAddress);
  const [sameBilling, setSameBilling] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState<"COD" | "ONLINE">(
    "ONLINE",
  );

  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  // --------------------------------------------------
  // PRICE CALCULATIONS
  // --------------------------------------------------

  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [items],
  );

  // One courier charge per distinct product.
  // Quantity does not affect the courier charge.
  const uniqueProductCount = useMemo(
    () => new Set(items.map((item) => item.productId)).size,
    [items],
  );

  const shippingEstimate = uniqueProductCount * COURIER_CHARGE_PER_PRODUCT;

  const estimatedTotal = subtotal + shippingEstimate;

  // --------------------------------------------------
  // ADDRESS HANDLERS
  // --------------------------------------------------

  function updateShipping(key: keyof Address, value: string) {
    setShipping((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function updateBilling(key: keyof Address, value: string) {
    setBilling((current) => ({
      ...current,
      [key]: value,
    }));
  }

  // --------------------------------------------------
  // ADDRESS FIELDS
  // --------------------------------------------------

  const addressFields: {
    key: keyof Address;
    label: string;
    placeholder: string;
    type?: string;
    icon?: ReactNode;
    required?: boolean;
    fullWidth?: boolean;
  }[] = [
    {
      key: "fullName",
      label: "Full name",
      placeholder: "Enter your full name",
      icon: <UserRound className="h-4 w-4" />,
      required: true,
    },
    {
      key: "phone",
      label: "Mobile number",
      placeholder: "10-digit mobile number",
      type: "tel",
      icon: <Phone className="h-4 w-4" />,
      required: true,
    },
    {
      key: "email",
      label: "Email address",
      placeholder: "you@example.com",
      type: "email",
      icon: <Mail className="h-4 w-4" />,
      required: true,
    },
    {
      key: "address",
      label: "House number and street",
      placeholder: "House no., street, area",
      icon: <MapPin className="h-4 w-4" />,
      required: true,
      fullWidth: true,
    },
    {
      key: "landmark",
      label: "Landmark",
      placeholder: "Nearby landmark (optional)",
      required: false,
      fullWidth: true,
    },
    {
      key: "city",
      label: "City",
      placeholder: "Enter city",
      required: true,
    },
    {
      key: "state",
      label: "State",
      placeholder: "Enter state",
      required: true,
    },
    {
      key: "postalCode",
      label: "PIN code",
      placeholder: "6-digit PIN code",
      required: true,
    },
  ];

  function renderAddressFields(
    value: Address,
    update: (key: keyof Address, value: string) => void,
    prefix: string,
  ) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        {addressFields.map((field) => (
          <div
            key={`${prefix}-${field.key}`}
            className={field.fullWidth ? "sm:col-span-2" : ""}
          >
            <label htmlFor={`${prefix}-${field.key}`} className={labelClass}>
              {field.label}
              {field.required && (
                <span className="ml-1 text-destructive">*</span>
              )}
            </label>

            <div className="relative">
              {field.icon && (
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {field.icon}
                </span>
              )}

              <input
                id={`${prefix}-${field.key}`}
                type={field.type || "text"}
                required={field.required}
                value={value[field.key]}
                onChange={(event) => update(field.key, event.target.value)}
                placeholder={field.placeholder}
                maxLength={field.key === "phone" ? 20 : 255}
                className={`${inputClass} ${field.icon ? "pl-11" : ""}`}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // --------------------------------------------------
  // CHECKOUT SUBMISSION
  // --------------------------------------------------

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setCouponMessage("");

    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    if (paymentMethod === "ONLINE" && !razorpayLoaded) {
      setError("Payment gateway is loading. Please try again.");
      return;
    }

    if (!shipping.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^\d{10,15}$/.test(shipping.phone.replace(/\D/g, ""))) {
      setError("Please enter a valid mobile number.");
      return;
    }

    if (!shipping.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!shipping.postalCode.trim()) {
      setError("Please enter your PIN code.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/v1/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
          shippingAddress: shipping,
          billingAddress: sameBilling ? shipping : billing,
          paymentMethod,
          couponCode: couponCode.trim() || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to place your order.");
      }

      // ----------------------------------------------
      // ONLINE PAYMENT
      // ----------------------------------------------

      if (paymentMethod === "ONLINE") {
        if (!result.checkoutSessionId) {
          throw new Error("Checkout session ID is missing.");
        }

        if (!result.gatewayOrderId || !result.clientData?.key) {
          throw new Error("Razorpay configuration is missing.");
        }

        if (!window.Razorpay) {
          throw new Error("Razorpay SDK is unavailable.");
        }

        const razorpay = new window.Razorpay({
          key: result.clientData.key,
          amount: result.clientData.amount,
          currency: result.clientData.currency,
          name: "SJS",
          description: "Payment for your order",
          order_id: result.gatewayOrderId,
          prefill: {
            name: shipping.fullName,
            email: shipping.email,
            contact: shipping.phone,
          },
          theme: {
            color: "#391711",
          },

          handler: async (paymentResponse) => {
            try {
              setLoading(true);
              setError("");

              const verifyResponse = await fetch("/api/v1/checkout/verify", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  checkoutSessionId: result.checkoutSessionId,
                  razorpay_payment_id: paymentResponse.razorpay_payment_id,
                  razorpay_signature: paymentResponse.razorpay_signature,
                }),
              });

              const verification = await verifyResponse.json();

              if (!verifyResponse.ok || !verification.success) {
                throw new Error(
                  verification.message || "Payment verification failed.",
                );
              }

              if (!verification.orderNumber) {
                throw new Error(
                  "Payment verified, but the order number was not returned.",
                );
              }

              clearCart();

              router.replace(
                `/order-confirmation/${encodeURIComponent(
                  verification.orderNumber,
                )}`,
              );

              return;
            } catch (verificationError) {
              setError(
                verificationError instanceof Error
                  ? verificationError.message
                  : "Payment verification failed.",
              );

              setLoading(false);
            }
          },

          modal: {
            ondismiss: () => {
              setError("Payment was cancelled. Your cart is still saved.");
              setLoading(false);
            },
          },
        });

        setLoading(false);
        razorpay.open();
        return;
      }

      // ----------------------------------------------
      // CASH ON DELIVERY
      // ----------------------------------------------

      if (!result.orderNumber) {
        throw new Error("Order number was not returned.");
      }

      clearCart();

      router.replace(
        `/order-confirmation/${encodeURIComponent(result.orderNumber)}`,
      );

      return;
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );

      setLoading(false);
    }
  }

  // --------------------------------------------------
  // EMPTY CART
  // --------------------------------------------------

  if (!items.length) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-muted/20 px-4">
        <div className="w-full max-w-md rounded-3xl border bg-card p-8 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShoppingBag className="h-9 w-9" />
          </div>

          <h1 className="mt-6 text-2xl font-bold">Your cart is empty</h1>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            You haven&apos;t added anything to your cart yet. Explore our store
            and find something you love.
          </p>

          <Link
            href="/our-store"
            className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:opacity-90"
          >
            Explore Store
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  // --------------------------------------------------
  // PAGE
  // --------------------------------------------------

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onReady={() => setRazorpayLoaded(true)}
        onError={() => {
          setError("Unable to load the payment gateway.");
        }}
      />

      <main className="min-h-screen bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {/* HEADER */}
          <div className="mb-8">
            <Link
              href="/cart"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to cart
            </Link>

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Secure checkout
                </p>

                <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  Complete your order
                </h1>

                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  Enter your delivery details and choose your payment method.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-xs font-medium text-muted-foreground">
                <LockKeyhole className="h-4 w-4 text-primary" />
                Secure & encrypted checkout
              </div>
            </div>
          </div>

          {/* CHECKOUT STEPS */}
          <div className="mb-8 grid grid-cols-3 gap-2 sm:max-w-xl">
            {[
              { label: "Cart", number: "01", active: true },
              { label: "Checkout", number: "02", active: true },
              { label: "Confirmation", number: "03", active: false },
            ].map((step) => (
              <div key={step.number} className="flex items-center gap-2">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    step.active
                      ? "bg-primary text-primary-foreground"
                      : "border bg-card text-muted-foreground"
                  }`}
                >
                  {step.number}
                </div>

                <span
                  className={`hidden text-xs font-semibold sm:block ${
                    step.active ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </span>

                {step.number !== "03" && (
                  <div className="h-px flex-1 bg-border" />
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_390px]"
          >
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {/* CONTACT DETAILS */}
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="border-b px-5 py-5 sm:px-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <UserRound className="h-5 w-5" />
                    </div>

                    <div>
                      <h2 className="font-bold">Contact information</h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Your order and delivery updates will be sent here.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Full name <span className="text-destructive">*</span>
                      </label>

                      <input
                        required
                        value={shipping.fullName}
                        onChange={(e) =>
                          updateShipping("fullName", e.target.value)
                        }
                        placeholder="Your full name"
                        className={inputClass}
                        autoComplete="name"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Mobile number{" "}
                        <span className="text-destructive">*</span>
                      </label>

                      <input
                        required
                        type="tel"
                        value={shipping.phone}
                        onChange={(e) =>
                          updateShipping("phone", e.target.value)
                        }
                        placeholder="10-digit mobile number"
                        className={inputClass}
                        autoComplete="tel"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Email address{" "}
                        <span className="text-destructive">*</span>
                      </label>

                      <input
                        required
                        type="email"
                        value={shipping.email}
                        onChange={(e) =>
                          updateShipping("email", e.target.value)
                        }
                        placeholder="you@example.com"
                        className={inputClass}
                        autoComplete="email"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* SHIPPING ADDRESS */}
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="border-b px-5 py-5 sm:px-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>

                    <div>
                      <h2 className="font-bold">Delivery address</h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Where should we deliver your products?
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        House number, street and area
                        <span className="text-destructive"> *</span>
                      </label>

                      <input
                        required
                        value={shipping.address}
                        onChange={(e) =>
                          updateShipping("address", e.target.value)
                        }
                        placeholder="House no., street, area"
                        className={inputClass}
                        autoComplete="street-address"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>Landmark</label>

                      <input
                        value={shipping.landmark}
                        onChange={(e) =>
                          updateShipping("landmark", e.target.value)
                        }
                        placeholder="Nearby landmark (optional)"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        City <span className="text-destructive">*</span>
                      </label>

                      <input
                        required
                        value={shipping.city}
                        onChange={(e) => updateShipping("city", e.target.value)}
                        placeholder="City"
                        className={inputClass}
                        autoComplete="address-level2"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        State <span className="text-destructive">*</span>
                      </label>

                      <input
                        required
                        value={shipping.state}
                        onChange={(e) =>
                          updateShipping("state", e.target.value)
                        }
                        placeholder="State"
                        className={inputClass}
                        autoComplete="address-level1"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        PIN code <span className="text-destructive">*</span>
                      </label>

                      <input
                        required
                        value={shipping.postalCode}
                        onChange={(e) =>
                          updateShipping(
                            "postalCode",
                            e.target.value.replace(/\D/g, "").slice(0, 6),
                          )
                        }
                        placeholder="6-digit PIN code"
                        inputMode="numeric"
                        maxLength={6}
                        pattern="[0-9]{6}"
                        className={inputClass}
                        autoComplete="postal-code"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Country</label>

                      <input
                        readOnly
                        value={shipping.country}
                        className={`${inputClass} cursor-not-allowed bg-muted`}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* BILLING ADDRESS */}
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="p-5 sm:p-7">
                  <div className="flex items-start gap-3">
                    <input
                      id="sameBilling"
                      type="checkbox"
                      checked={sameBilling}
                      onChange={(e) => setSameBilling(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />

                    <label htmlFor="sameBilling" className="cursor-pointer">
                      <span className="block text-sm font-semibold">
                        Billing address same as delivery address
                      </span>

                      <span className="mt-1 block text-xs text-muted-foreground">
                        Use the delivery address for billing.
                      </span>
                    </label>
                  </div>

                  {!sameBilling && (
                    <div className="mt-7 border-t pt-7">
                      <h3 className="mb-5 font-bold">Billing address</h3>

                      {renderAddressFields(billing, updateBilling, "billing")}
                    </div>
                  )}
                </div>
              </section>

              {/* PAYMENT METHOD */}
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="border-b px-5 py-5 sm:px-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <CreditCard className="h-5 w-5" />
                    </div>

                    <div>
                      <h2 className="font-bold">Payment method</h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Choose how you want to pay.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 p-5 sm:p-7">
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                      paymentMethod === "ONLINE"
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="ONLINE"
                      checked={paymentMethod === "ONLINE"}
                      onChange={() => setPaymentMethod("ONLINE")}
                      className="h-4 w-4 accent-primary"
                    />

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <CreditCard className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold">Pay online</p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        UPI, debit card, credit card and net banking.
                      </p>
                    </div>

                    {paymentMethod === "ONLINE" && (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                      paymentMethod === "COD"
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={() => setPaymentMethod("COD")}
                      className="h-4 w-4 accent-primary"
                    />

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                      <Package className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold">Cash on delivery</p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Pay when your order arrives.
                      </p>
                    </div>

                    {paymentMethod === "COD" && (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </label>
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <aside className="space-y-5 lg:sticky lg:top-6">
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="border-b px-5 py-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">Order summary</h2>

                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
                      {items.length} items
                    </span>
                  </div>
                </div>

                <div className="max-h-[350px] space-y-5 overflow-y-auto p-5">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center gap-3"
                    >
                      <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl border bg-muted">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="68px"
                            className="object-contain p-1"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Package className="h-7 w-7 text-muted-foreground" />
                          </div>
                        )}

                        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-semibold">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatPrice(Number(item.price))} × {item.quantity}
                        </p>
                      </div>

                      <p className="shrink-0 text-sm font-bold">
                        {formatPrice(Number(item.price) * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* COUPON */}
                <div className="border-t p-5">
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Tag className="h-4 w-4 text-primary" />
                    Have a coupon?
                  </label>

                  <div className="flex gap-2">
                    <input
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value);
                        setCouponMessage("");
                      }}
                      placeholder="Enter coupon code"
                      maxLength={50}
                      className="h-11 min-w-0 flex-1 rounded-xl border bg-background px-3 text-sm uppercase outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />
                  </div>

                  <p className="mt-2 text-xs text-muted-foreground">
                    Your coupon will be validated securely when you place your
                    order.
                  </p>
                </div>

                {/* PRICE BREAKDOWN */}
                <div className="border-t p-5">
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>

                      <span className="font-medium">
                        {formatPrice(subtotal)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <div>
                        <span className="text-muted-foreground">Shipping</span>

                        <p className="mt-1 text-[11px] text-muted-foreground">
                          ₹99 × {uniqueProductCount} product types
                        </p>
                      </div>

                      <span className="font-medium">
                        {formatPrice(shippingEstimate)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Taxes</span>

                      <span className="text-xs text-muted-foreground">
                        Calculated at checkout
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 border-t pt-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold">Estimated total</p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Including estimated shipping
                        </p>
                      </div>

                      <p className="text-2xl font-bold tracking-tight">
                        {formatPrice(estimatedTotal)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* ERROR */}
                {error && (
                  <div
                    role="alert"
                    className="mx-5 mb-4 flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                {/* SUBMIT */}
                <div className="px-5 pb-5">
                  <button
                    type="submit"
                    disabled={
                      loading || (paymentMethod === "ONLINE" && !razorpayLoaded)
                    }
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Processing your order...
                      </>
                    ) : paymentMethod === "ONLINE" ? (
                      razorpayLoaded ? (
                        <>
                          <LockKeyhole className="h-4 w-4" />
                          Pay {formatPrice(estimatedTotal)}
                        </>
                      ) : (
                        <>
                          <LoaderCircle className="h-4 w-4 animate-spin" />
                          Loading payment...
                        </>
                      )
                    ) : (
                      <>
                        Place order
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    Secure checkout and protected information
                  </div>
                </div>
              </section>

              {/* TRUST INFORMATION */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border bg-card p-4">
                  <Truck className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-xs font-bold">Reliable delivery</p>
                  <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                    Delivery tracking for your order.
                  </p>
                </div>

                <div className="rounded-xl border bg-card p-4">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-xs font-bold">Secure payments</p>
                  <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                    Payments processed securely.
                  </p>
                </div>
              </div>

              <Link
                href="/cart"
                className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" />
                Return to cart
              </Link>
            </aside>
          </form>
        </div>
      </main>
    </>
  );
}
