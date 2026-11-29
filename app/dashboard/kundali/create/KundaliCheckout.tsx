"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  FileText,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
  AlertCircle,
} from "lucide-react";

type DeliveryMethod = "EMAIL" | "PHYSICAL" | "BOTH";

type InitialDetails = {
  fullName: string;
  gender: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  deliveryEmail: string;
  deliveryPhone: string;
};

type PricingOption = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  currency: string;
};

type ShippingAddress = {
  line1: string;
  line2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

type RazorpayResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpayResponse) => Promise<void>;
  modal: {
    ondismiss: () => void;
  };
};

const inputClass =
  "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 placeholder:text-muted-foreground/60";

const labelClass = "mb-2 block text-sm font-semibold";

const emptyAddress: ShippingAddress = {
  line1: "",
  line2: "",
  city: "",
  state: "",
  country: "India",
  postalCode: "",
};

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function KundaliCheckout({
  initialDetails,
}: {
  initialDetails?: InitialDetails;
}) {
  const router = useRouter();

  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [pricing, setPricing] = useState<PricingOption[]>([]);
  const [pricingLoading, setPricingLoading] = useState(true);

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("EMAIL");

  const [fullName, setFullName] = useState(initialDetails?.fullName ?? "");
  const [gender, setGender] = useState(initialDetails?.gender ?? "");
  const [birthDate, setBirthDate] = useState(initialDetails?.birthDate ?? "");
  const [birthTime, setBirthTime] = useState(initialDetails?.birthTime ?? "");
  const [birthPlace, setBirthPlace] = useState(
    initialDetails?.birthPlace ?? "",
  );

  const [deliveryEmail, setDeliveryEmail] = useState(
    initialDetails?.deliveryEmail ?? "",
  );
  const [deliveryPhone, setDeliveryPhone] = useState(
    initialDetails?.deliveryPhone ?? "",
  );

  const [shippingAddress, setShippingAddress] =
    useState<ShippingAddress>(emptyAddress);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedOption = useMemo(
    () => pricing.find((option) => option.slug === `KUNDALI_${deliveryMethod}`),
    [pricing, deliveryMethod],
  );

  useEffect(() => {
    let active = true;

    async function loadPricing() {
      try {
        const response = await fetch("/api/v1/kundali/pricing", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load Kundali pricing.");
        }

        if (active) {
          setPricing(result.options);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load Kundali pricing.",
          );
        }
      } finally {
        if (active) {
          setPricingLoading(false);
        }
      }
    }

    loadPricing();

    return () => {
      active = false;
    };
  }, []);

  function updateAddress(key: keyof ShippingAddress, value: string) {
    setShippingAddress((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function validateForm() {
    if (!fullName.trim() || fullName.trim().length < 2) {
      return "Please enter your full name.";
    }

    if (!birthDate) {
      return "Please select your date of birth.";
    }

    if (!birthTime) {
      return "Please enter your birth time.";
    }

    if (!birthPlace.trim() || birthPlace.trim().length < 2) {
      return "Please enter your birth place.";
    }

    if (!deliveryPhone.trim()) {
      return "Please enter your mobile number.";
    }

    const phone = deliveryPhone.replace(/\D/g, "");

    if (phone.length < 10 || phone.length > 15) {
      return "Please enter a valid mobile number.";
    }

    if (
      (deliveryMethod === "EMAIL" || deliveryMethod === "BOTH") &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(deliveryEmail.trim())
    ) {
      return "Please enter a valid email address.";
    }

    if (deliveryMethod === "PHYSICAL" || deliveryMethod === "BOTH") {
      if (!shippingAddress.line1.trim()) {
        return "Please enter your house number and street.";
      }

      if (!shippingAddress.city.trim()) {
        return "Please enter your city.";
      }

      if (!shippingAddress.state.trim()) {
        return "Please enter your state.";
      }

      if (!/^\d{6}$/.test(shippingAddress.postalCode)) {
        return "Please enter a valid 6-digit PIN code.";
      }
    }

    if (!selectedOption) {
      return "This Kundali package is currently unavailable.";
    }

    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    if (!selectedOption) {
      setError("Selected Kundali package is unavailable.");
      return;
    }

    const selectedPackage = selectedOption;
    if (!razorpayLoaded || !window.Razorpay) {
      setError("Payment gateway is loading. Please try again.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        fullName: fullName.trim(),
        gender: gender || undefined,
        birthDate,
        birthTime,
        birthPlace: birthPlace.trim(),
        deliveryMethod,
        deliveryEmail:
          deliveryMethod === "PHYSICAL" ? undefined : deliveryEmail.trim(),
        deliveryPhone: deliveryPhone.trim(),
        shippingAddress:
          deliveryMethod === "PHYSICAL" || deliveryMethod === "BOTH"
            ? shippingAddress
            : undefined,
      };

      const response = await fetch("/api/v1/kundali/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to create Kundali checkout.");
      }

      if (!result.gatewayOrderId || !result.clientData?.key) {
        throw new Error("Razorpay configuration is missing.");
      }

      const razorpay = new window.Razorpay({
        key: result.clientData.key,
        amount: result.clientData.amount,
        currency: result.clientData.currency,
        name: "Sanskar Jyotish Sagar",
        description: selectedOption.name,
        order_id: result.gatewayOrderId,
        prefill: {
          name: fullName.trim(),
          email: deliveryEmail.trim(),
          contact: deliveryPhone.trim(),
        },
        theme: {
          color: "#741010",
        },

        handler: async (paymentResponse) => {
          try {
            setLoading(true);
            setError("");

            const verifyResponse = await fetch("/api/v1/kundali/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                gatewayOrderId: result.gatewayOrderId,
                paymentId: paymentResponse.razorpay_payment_id,
                signature: paymentResponse.razorpay_signature,
              }),
            });

            const verification = await verifyResponse.json();

            if (!verifyResponse.ok || !verification.success) {
              throw new Error(
                verification.message || "Payment verification failed.",
              );
            }

            if (!verification.kundaliRecordId) {
              throw new Error(
                "Payment verified, but Kundali record was not returned.",
              );
            }

            router.replace(
              `/dashboard/kundali/${encodeURIComponent(
                verification.kundaliRecordId,
              )}`,
            );
          } catch (verificationError) {
            setError(
              verificationError instanceof Error
                ? verificationError.message
                : "Payment verification failed. Please contact support.",
            );

            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setError(
              "Payment was cancelled. You can try placing your order again.",
            );
            setLoading(false);
          },
        },
      });

      setLoading(false);
      razorpay.open();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );

      setLoading(false);
    }
  }

  const needsPhysicalDelivery =
    deliveryMethod === "PHYSICAL" || deliveryMethod === "BOTH";

  const needsEmail = deliveryMethod === "EMAIL" || deliveryMethod === "BOTH";

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onReady={() => setRazorpayLoaded(true)}
        onError={() => setError("Unable to load the payment gateway.")}
      />

      <main className="min-h-screen bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <Link
            href="/dashboard/kundali"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to my Kundalis
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 text-primary">
              <Sparkles className="h-5 w-5" />
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                Personalized Vedic astrology
              </p>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {initialDetails ? "Buy Detailed Kundali" : "Order Your Kundali"}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {initialDetails
                ? "Your existing birth details have been filled in. Choose your package and complete your payment."
                : "Enter your birth details, choose your Kundali package, and securely complete your payment."}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_350px]"
          >
            <div className="space-y-6">
              {/* Birth details */}
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="flex items-center gap-4 border-b px-5 py-5 sm:px-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CalendarDays className="h-5 w-5" />
                  </div>

                  <div>
                    <h2 className="font-bold">Birth details</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Enter accurate information for your Kundali.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Full name *</label>
                    <input
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      maxLength={150}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Date of birth *</label>
                    <input
                      required
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      max={new Date().toISOString().split("T")[0]}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Time of birth *</label>
                    <div className="relative">
                      <Clock3 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        required
                        type="time"
                        value={birthTime}
                        onChange={(e) => setBirthTime(e.target.value)}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Place of birth *</label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        required
                        value={birthPlace}
                        onChange={(e) => setBirthPlace(e.target.value)}
                        placeholder="City, State, Country"
                        maxLength={200}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Package selection */}
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="flex items-center gap-4 border-b px-5 py-5 sm:px-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Package className="h-5 w-5" />
                  </div>

                  <div>
                    <h2 className="font-bold">Choose your package</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Select how you would like to receive your Kundali.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 p-5 sm:p-7">
                  {pricingLoading ? (
                    <div className="flex items-center gap-3 py-6 text-sm text-muted-foreground">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                      Loading available packages...
                    </div>
                  ) : (
                    (
                      [
                        {
                          value: "EMAIL",
                          title: "Digital Kundali",
                          description: "Receive your Kundali report by email.",
                          icon: <FileText className="h-5 w-5" />,
                        },
                        {
                          value: "PHYSICAL",
                          title: "Printed Kundali",
                          description:
                            "Receive a physical copy at your address.",
                          icon: <Package className="h-5 w-5" />,
                        },
                        {
                          value: "BOTH",
                          title: "Digital + Printed",
                          description: "Get both digital and physical copies.",
                          icon: <Sparkles className="h-5 w-5" />,
                        },
                      ] as const
                    ).map((option) => {
                      const available = pricing.some(
                        (item) => item.slug === `KUNDALI_${option.value}`,
                      );

                      const selected = deliveryMethod === option.value;

                      return (
                        <label
                          key={option.value}
                          className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                            selected
                              ? "border-primary bg-primary/5 ring-1 ring-primary"
                              : "hover:bg-muted/50"
                          } ${
                            !available ? "cursor-not-allowed opacity-50" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name="deliveryMethod"
                            value={option.value}
                            checked={selected}
                            disabled={!available}
                            onChange={() => setDeliveryMethod(option.value)}
                            className="h-4 w-4 accent-primary"
                          />

                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            {option.icon}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold">{option.title}</p>
                            <p className="mt-1 text-xs leading-5 text-muted-foreground">
                              {option.description}
                            </p>
                          </div>

                          {selected && (
                            <Check className="h-5 w-5 shrink-0 text-primary" />
                          )}
                        </label>
                      );
                    })
                  )}

                  {!pricingLoading && pricing.length === 0 && (
                    <p className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">
                      No Kundali packages are currently available. Please try
                      again later.
                    </p>
                  )}
                </div>
              </section>

              {/* Contact information */}
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="flex items-center gap-4 border-b px-5 py-5 sm:px-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <UserRound className="h-5 w-5" />
                  </div>

                  <div>
                    <h2 className="font-bold">Contact information</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Used for delivery and order communication.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
                  {needsEmail && (
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Email address *</label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          required
                          type="email"
                          value={deliveryEmail}
                          onChange={(e) => setDeliveryEmail(e.target.value)}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>
                  )}

                  <div className={needsEmail ? "sm:col-span-2" : ""}>
                    <label className={labelClass}>Mobile number *</label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        required
                        type="tel"
                        value={deliveryPhone}
                        onChange={(e) => setDeliveryPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        autoComplete="tel"
                        maxLength={20}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Physical delivery address */}
              {needsPhysicalDelivery && (
                <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                  <div className="flex items-center gap-4 border-b px-5 py-5 sm:px-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>

                    <div>
                      <h2 className="font-bold">Shipping address</h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Where should we send your printed Kundali?
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        House number, street and area *
                      </label>
                      <input
                        required
                        value={shippingAddress.line1}
                        onChange={(e) => updateAddress("line1", e.target.value)}
                        placeholder="House no., street, area"
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>Landmark</label>
                      <input
                        value={shippingAddress.line2}
                        onChange={(e) => updateAddress("line2", e.target.value)}
                        placeholder="Nearby landmark (optional)"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>City *</label>
                      <input
                        required
                        value={shippingAddress.city}
                        onChange={(e) => updateAddress("city", e.target.value)}
                        placeholder="City"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>State *</label>
                      <input
                        required
                        value={shippingAddress.state}
                        onChange={(e) => updateAddress("state", e.target.value)}
                        placeholder="State"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>PIN code *</label>
                      <input
                        required
                        inputMode="numeric"
                        maxLength={6}
                        pattern="[0-9]{6}"
                        value={shippingAddress.postalCode}
                        onChange={(e) =>
                          updateAddress(
                            "postalCode",
                            e.target.value.replace(/\D/g, "").slice(0, 6),
                          )
                        }
                        placeholder="6-digit PIN code"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Country</label>
                      <input
                        readOnly
                        value={shippingAddress.country}
                        className={`${inputClass} cursor-not-allowed bg-muted`}
                      />
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* Order summary */}
            <aside className="space-y-5 lg:sticky lg:top-6">
              <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="border-b p-5">
                  <h2 className="text-lg font-bold">Order summary</h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Review your Kundali package.
                  </p>
                </div>

                <div className="space-y-5 p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {deliveryMethod === "EMAIL" ? (
                        <FileText className="h-5 w-5" />
                      ) : deliveryMethod === "PHYSICAL" ? (
                        <Package className="h-5 w-5" />
                      ) : (
                        <Sparkles className="h-5 w-5" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-bold">
                        {selectedOption?.name || "Kundali package"}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {selectedOption?.description ||
                          "Personalized Kundali preparation."}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-muted/60 p-4">
                    <p className="text-xs font-semibold text-muted-foreground">
                      DELIVERY METHOD
                    </p>
                    <p className="mt-2 text-sm font-bold">
                      {deliveryMethod === "EMAIL"
                        ? "Email / PDF"
                        : deliveryMethod === "PHYSICAL"
                          ? "Physical delivery"
                          : "Email + Physical delivery"}
                    </p>
                  </div>

                  <div className="space-y-3 border-t pt-5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Package price
                      </span>
                      <span className="font-semibold">
                        {selectedOption
                          ? formatPrice(selectedOption.price)
                          : "—"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t pt-4">
                      <span className="font-bold">Total</span>
                      <span className="text-2xl font-bold tracking-tight">
                        {selectedOption
                          ? formatPrice(selectedOption.price)
                          : "—"}
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-muted-foreground">
                      Final price is calculated from the active Kundali service
                      package.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={
                      loading ||
                      pricingLoading ||
                      !selectedOption ||
                      !razorpayLoaded
                    }
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : !razorpayLoaded ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Loading payment...
                      </>
                    ) : (
                      <>
                        <LockKeyhole className="h-4 w-4" />
                        Pay{" "}
                        {selectedOption
                          ? formatPrice(selectedOption.price)
                          : ""}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    Secure payment powered by Razorpay
                  </div>
                </div>
              </section>

              <div className="rounded-2xl border bg-card p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <p className="text-sm font-bold">Secure checkout</p>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Your payment is verified securely. Your Kundali report will
                  become available after its preparation is completed.
                </p>
              </div>
            </aside>
          </form>
        </div>
      </main>
    </>
  );
}
