"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Mail,
  Package,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

type KundaliOption = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  currency: string;
};

type DeliveryMethod = "EMAIL" | "PHYSICAL" | "BOTH";

type FormData = {
  fullName: string;
  gender: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  deliveryEmail: string;
  deliveryPhone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

type KundaliCheckoutDraft = {
  fullName?: string;
  gender?: string;
  dob?: string;
  birthDate?: string;
  tob?: string;
  birthTime?: string;
  birthPlace?: string;
  deliveryEmail?: string;
  deliveryPhone?: string;
  selectedDelivery?: DeliveryMethod;
  deliveryMethod?: DeliveryMethod;
  selectedSlug?: string;
  shippingAddress?: {
    address?: string;
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
  };
};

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

type CheckoutResponse = {
  success: boolean;
  message?: string;
  orderId?: string;
  orderNumber?: string;
  gatewayOrderId?: string;
  clientData?: {
    key: string;
    amount: number;
    currency: string;
    name: string;
    orderId: string;
    customer?: {
      name?: string;
      email?: string;
      phone?: string;
    };
  } | null;
};

const CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

const BENEFITS = [
  "Personalised birth-chart analysis",
  "Planetary positions and house details",
  "Detailed Vedic astrology report",
  "Prepared using your birth details",
];

const INITIAL_FORM: FormData = {
  fullName: "",
  gender: "",
  birthDate: "",
  birthTime: "",
  birthPlace: "",
  deliveryEmail: "",
  deliveryPhone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  country: "India",
  postalCode: "",
};

function getLocalDateString() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getRazorpay() {
  return (
    window as unknown as {
      Razorpay?: RazorpayConstructor;
    }
  ).Razorpay;
}

let checkoutScriptPromise: Promise<boolean> | null = null;

// function loadCheckoutScript(): Promise<boolean> {
//   if (typeof window === "undefined") {
//     return Promise.resolve(false);
//   }

//   if (getRazorpay()) {
//     return Promise.resolve(true);
//   }

//   if (checkoutScriptPromise) {
//     return checkoutScriptPromise;
//   }

//   checkoutScriptPromise = new Promise<boolean>((resolve) => {
//     const timeout: number | undefined;

//     const existing = document.querySelector<HTMLScriptElement>(
//       `script[src="${CHECKOUT_SCRIPT}"]`,
//     );

//     const script = existing ?? document.createElement("script");

//     const cleanup = () => {
//       script.removeEventListener("load", handleLoad);
//       script.removeEventListener("error", handleError);

//       if (timeout !== undefined) {
//         window.clearTimeout(timeout);
//       }
//     };

//     const finish = (success: boolean) => {
//       cleanup();

//       if (!success) {
//         checkoutScriptPromise = null;
//       }

//       resolve(success);
//     };

//     const handleLoad = () => {
//       finish(Boolean(getRazorpay()));
//     };

//     const handleError = () => {
//       finish(false);
//     };

//     script.addEventListener("load", handleLoad, { once: true });
//     script.addEventListener("error", handleError, { once: true });

//     timeout = window.setTimeout(() => {
//       finish(Boolean(getRazorpay()));
//     }, 15000);

//     if (!existing) {
//       script.src = CHECKOUT_SCRIPT;
//       script.async = true;
//       document.body.appendChild(script);
//     }
//   });

//   return checkoutScriptPromise;
// }

function loadCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (getRazorpay()) {
    return Promise.resolve(true);
  }

  if (checkoutScriptPromise) {
    return checkoutScriptPromise;
  }

  checkoutScriptPromise = new Promise<boolean>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${CHECKOUT_SCRIPT}"]`,
    );

    const script = existing ?? document.createElement("script");

    const cleanup = () => {
      script.removeEventListener("load", handleLoad);
      script.removeEventListener("error", handleError);
      window.clearTimeout(timeoutId);
    };

    const finish = (success: boolean) => {
      cleanup();

      if (!success) {
        checkoutScriptPromise = null;
      }

      resolve(success);
    };

    const handleLoad = () => {
      finish(Boolean(getRazorpay()));
    };

    const handleError = () => {
      finish(false);
    };

    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });

    const timeoutId = window.setTimeout(() => {
      finish(Boolean(getRazorpay()));
    }, 15000);

    if (!existing) {
      script.src = CHECKOUT_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
  });

  return checkoutScriptPromise;
}

export default function KundaliPurchasePage() {
  const [options, setOptions] = useState<KundaliOption[]>([]);
  const [selected, setSelected] = useState("");
  const [form, setForm] = useState<FormData>(INITIAL_FORM);

  const [loading, setLoading] = useState(true);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const birthDateInputRef = useRef<HTMLInputElement>(null);

  const setBirthDateInputRef = useCallback(
    (element: HTMLInputElement | null) => {
      if (!element) return;

      const date = new Date();

      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");

      element.max = `${year}-${month}-${day}`;
    },
    [],
  );

  useEffect(() => {
    async function initializeCheckout() {
      let draft: KundaliCheckoutDraft = {};

      // Restore saved checkout draft.
      try {
        const storedDraft = sessionStorage.getItem("kundaliCheckoutDraft");

        if (storedDraft) {
          draft = JSON.parse(storedDraft) as KundaliCheckoutDraft;

          const shipping = draft.shippingAddress ?? {};

          setForm((previous) => ({
            ...previous,
            fullName: draft.fullName ?? previous.fullName,
            gender: draft.gender ?? previous.gender,
            birthDate: draft.birthDate ?? draft.dob ?? previous.birthDate,
            birthTime: draft.birthTime ?? draft.tob ?? previous.birthTime,
            birthPlace: draft.birthPlace ?? previous.birthPlace,
            deliveryEmail: draft.deliveryEmail ?? previous.deliveryEmail,
            deliveryPhone: draft.deliveryPhone ?? previous.deliveryPhone,
            line1: shipping.line1 ?? shipping.address ?? previous.line1,
            line2: shipping.line2 ?? previous.line2,
            city: shipping.city ?? previous.city,
            state: shipping.state ?? previous.state,
            country: shipping.country ?? previous.country,
            postalCode: shipping.postalCode ?? previous.postalCode,
          }));
        }
      } catch {
        console.error("Unable to restore Kundali checkout draft.");
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/v1/kundali/pricing", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load pricing.");
        }

        const availableOptions: KundaliOption[] = data.options ?? [];

        setOptions(availableOptions);

        // Restore the previously selected package.
        const deliverySlug: Record<DeliveryMethod, string> = {
          EMAIL: "KUNDALI_EMAIL",
          PHYSICAL: "KUNDALI_PHYSICAL",
          BOTH: "KUNDALI_BOTH",
        };

        const preferredSlug =
          draft.selectedSlug ||
          (draft.selectedDelivery
            ? deliverySlug[draft.selectedDelivery]
            : draft.deliveryMethod
              ? deliverySlug[draft.deliveryMethod]
              : "");

        const restoredOption = availableOptions.find(
          (option) => option.slug === preferredSlug,
        );

        setSelected(restoredOption?.slug ?? availableOptions[0]?.slug ?? "");
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load Kundali pricing.",
        );
      } finally {
        setLoading(false);
      }
    }

    initializeCheckout();
  }, []);

  const selectedOption = options.find((option) => option.slug === selected);

  function getDeliveryMethod(slug?: string): DeliveryMethod | null {
    const normalizedSlug = slug?.toUpperCase().replace(/-/g, "_");

    switch (normalizedSlug) {
      case "KUNDALI_EMAIL":
        return "EMAIL";

      case "KUNDALI_PHYSICAL":
        return "PHYSICAL";

      case "KUNDALI_BOTH":
        return "BOTH";

      default:
        return null;
    }
  }

  const deliveryMethod = getDeliveryMethod(selectedOption?.slug);

  const needsShipping =
    deliveryMethod === "PHYSICAL" || deliveryMethod === "BOTH";

  const formatPrice = (price: number, currency: string) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(price);

  function updateField<K extends keyof FormData>(field: K, value: FormData[K]) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function validateForm() {
    if (form.fullName.trim().length < 2) {
      return "Please enter your full name.";
    }

    if (!form.birthDate || !form.birthTime) {
      return "Please enter your birth date and time.";
    }

    const today = birthDateInputRef.current?.max;

    if (today && form.birthDate > today) {
      return "Birth date cannot be in the future.";
    }

    if (form.birthPlace.trim().length < 2) {
      return "Please enter your birthplace.";
    }

    if (
      !form.deliveryEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.deliveryEmail.trim())
    ) {
      return "Please enter a valid email address.";
    }

    if (
      form.deliveryPhone.replace(/\D/g, "").length < 10 ||
      form.deliveryPhone.length > 20
    ) {
      return "Please enter a valid phone number.";
    }

    if (needsShipping) {
      if (
        !form.line1.trim() ||
        !form.city.trim() ||
        !form.state.trim() ||
        !form.country.trim() ||
        !form.postalCode.trim()
      ) {
        return "Please complete all required shipping address fields.";
      }
    }

    return "";
  }

  async function handlePurchase(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!deliveryMethod || !selectedOption) {
      setError("Please select a Kundali report.");
      return;
    }

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsPending(true);

    try {
      const loaded = await loadCheckoutScript();
      const Razorpay = getRazorpay();

      if (!loaded || !Razorpay) {
        throw new Error(
          "Payment window could not load. Please check your connection.",
        );
      }

      const checkoutPayload = {
        fullName: form.fullName.trim(),
        gender: form.gender || undefined,
        birthDate: form.birthDate,
        birthTime: form.birthTime,
        birthPlace: form.birthPlace.trim(),
        deliveryMethod,
        deliveryEmail: form.deliveryEmail.trim(),
        deliveryPhone: form.deliveryPhone.trim(),
        ...(needsShipping
          ? {
              shippingAddress: {
                line1: form.line1.trim(),
                line2: form.line2.trim(),
                city: form.city.trim(),
                state: form.state.trim(),
                country: form.country.trim(),
                postalCode: form.postalCode.trim(),
              },
            }
          : {}),
      };

      const orderResponse = await fetch("/api/v1/kundali/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(checkoutPayload),
      });
      console.log(orderResponse);

      const orderData: CheckoutResponse = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(orderData.message || "Unable to create your order.");
      }

      if (!orderData.clientData?.key || !orderData.clientData.orderId) {
        throw new Error("Payment details were not returned by the server.");
      }

      const clientData = orderData.clientData;

      const checkout = new Razorpay({
        key: clientData.key,
        amount: clientData.amount,
        currency: clientData.currency,
        name: clientData.name || "Refinix Solutions",
        description: selectedOption.name,
        order_id: clientData.orderId,
        prefill: {
          name: clientData.customer?.name || form.fullName,
          email: clientData.customer?.email || form.deliveryEmail,
          contact: clientData.customer?.phone || form.deliveryPhone,
        },
        theme: {
          color: "#a27d2f",
        },
        modal: {
          ondismiss: () => {
            setIsPending(false);
          },
        },
        handler: async (response: RazorpaySuccess) => {
          try {
            const verifyResponse = await fetch("/api/v1/kundali/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                gatewayOrderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.message || "Payment could not be confirmed.",
              );
            }

            // Clear saved checkout details only after verified payment.
            sessionStorage.removeItem("kundaliCheckoutDraft");

            setSuccess(
              `Payment successful! Your order number is ${
                verifyData.orderNumber || orderData.orderNumber || "confirmed"
              }.`,
            );

            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          } catch (err) {
            setError(
              `${
                err instanceof Error
                  ? err.message
                  : "Payment verification failed."
              } Payment ID: ${response.razorpay_payment_id}`,
            );
          } finally {
            setIsPending(false);
          }
        },
      });

      checkout.on("payment.failed", (failure) => {
        setError(
          failure.error?.description || "Payment failed. Please try again.",
        );
        setIsPending(false);
      });

      checkout.open();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setIsPending(false);
    }
  }

  const inputClass =
    "mt-2 h-11 w-full rounded-lg border border-[#e5dece] bg-white px-3 text-sm text-[#302719] outline-none transition focus:border-[#b18a35] focus:ring-2 focus:ring-[#b18a35]/10";

  const labelClass = "text-sm font-medium text-[#514735]";

  return (
    <main className="min-h-screen bg-[#faf8f2] text-[#302719]">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <Link
          href="/kundali"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#81745e] transition hover:text-[#302719]"
        >
          <ArrowLeft size={16} />
          Back to Kundali
        </Link>

        {success ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-700">
              <Check size={28} />
            </div>
            <h1 className="mt-5 text-2xl font-semibold">Payment confirmed</h1>
            <p className="mt-3 text-sm leading-6 text-[#817767]">{success}</p>
            <p className="mt-3 text-sm text-[#817767]">
              Your Kundali order has been placed. Keep your order number for
              future reference.
            </p>
            <Link
              href="/kundali"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[#efd56d] px-6 text-sm font-semibold text-[#3d2810] hover:bg-[#f6e3a0]"
            >
              Back to Kundali
            </Link>
          </div>
        ) : (
          <>
            <section className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div className="space-y-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#e9dfc7] bg-[#f5eedc] px-3 py-1.5 text-xs font-semibold text-[#8b6b27]">
                    <Sparkles size={14} />
                    PERSONALIZED VEDIC ASTROLOGY
                  </span>

                  <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                    Your Kundali,
                    <span className="text-[#b18a35]"> prepared for you.</span>
                  </h1>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#796f60]">
                    Get your personalized birth chart and detailed astrology
                    report. Choose a digital report, a printed copy, or both.
                    Guest checkout is available.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#e9e1d1] bg-white p-6">
                  <h2 className="text-lg font-semibold">
                    What your report includes
                  </h2>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {BENEFITS.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-[#6f6658]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5eedc] text-[#a27d2f]">
                          <Check size={13} />
                        </span>
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#e9e1d1] bg-white p-4">
                    <Mail className="mb-3 text-[#a27d2f]" size={21} />
                    <h3 className="text-sm font-semibold">PDF by Email</h3>
                    <p className="mt-1 text-xs leading-5 text-[#817767]">
                      Receive your report digitally.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#e9e1d1] bg-white p-4">
                    <Package className="mb-3 text-[#a27d2f]" size={21} />
                    <h3 className="text-sm font-semibold">Printed Copy</h3>
                    <p className="mt-1 text-xs leading-5 text-[#817767]">
                      Get a physical report delivered.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#e9e1d1] bg-white p-4">
                    <Sparkles className="mb-3 text-[#a27d2f]" size={21} />
                    <h3 className="text-sm font-semibold">Complete Package</h3>
                    <p className="mt-1 text-xs leading-5 text-[#817767]">
                      Receive both digital and printed copies.
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-fit rounded-2xl border border-[#e9e1d1] bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-semibold">
                  Choose your Kundali report
                </h2>
                <p className="mt-2 text-sm text-[#817767]">
                  Select your preferred delivery option.
                </p>

                {loading ? (
                  <div className="flex items-center justify-center gap-2 py-16 text-sm text-[#817767]">
                    <LoaderCircle className="animate-spin" size={18} />
                    Loading available options...
                  </div>
                ) : error && options.length === 0 ? (
                  <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                    <button
                      type="button"
                      onClick={() => window.location.reload()}
                      className="ml-2 font-semibold underline"
                    >
                      Retry
                    </button>
                  </div>
                ) : options.length === 0 ? (
                  <p className="mt-6 rounded-xl bg-[#faf8f2] p-4 text-sm text-[#817767]">
                    No Kundali purchase options are currently available.
                  </p>
                ) : (
                  <div className="mt-6 space-y-3">
                    {options.map((option) => {
                      const active = selected === option.slug;

                      return (
                        <button
                          type="button"
                          key={option.id}
                          onClick={() => {
                            setSelected(option.slug);
                            setError("");
                          }}
                          className={`w-full rounded-xl border p-4 text-left transition ${
                            active
                              ? "border-[#c4a04d] bg-[#fbf7eb] ring-1 ring-[#c4a04d]"
                              : "border-[#e9e1d1] bg-white hover:border-[#c4a04d]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold">
                                {option.name}
                              </p>
                              {option.description && (
                                <p className="mt-1 text-xs leading-5 text-[#817767]">
                                  {option.description}
                                </p>
                              )}
                              <p className="mt-3 text-lg font-semibold text-[#8b6b27]">
                                {formatPrice(option.price, option.currency)}
                              </p>
                            </div>

                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                active
                                  ? "border-[#a27d2f] bg-[#a27d2f] text-white"
                                  : "border-[#d8cfbf]"
                              }`}
                            >
                              {active && <Check size={13} />}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOption && (
                  <div className="mt-6 border-t border-[#eee8dc] pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-[#817767]">
                        Selected report
                      </span>
                      <span className="text-right text-sm font-semibold">
                        {selectedOption.name}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-sm text-[#817767]">Total</span>
                      <span className="text-2xl font-semibold text-[#8b6b27]">
                        {formatPrice(
                          selectedOption.price,
                          selectedOption.currency,
                        )}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#faf8f2] p-4">
                  <ShieldCheck
                    className="mt-0.5 shrink-0 text-[#a27d2f]"
                    size={19}
                  />
                  <p className="text-xs leading-5 text-[#817767]">
                    Secure payment through Razorpay. You can purchase without
                    creating an account.
                  </p>
                </div>
              </div>
            </section>

            <form
              onSubmit={handlePurchase}
              className="mt-10 rounded-2xl border border-[#e9e1d1] bg-white p-6 sm:p-8"
            >
              <div>
                <h2 className="text-2xl font-semibold">
                  Your birth and delivery details
                </h2>
                <p className="mt-2 text-sm text-[#817767]">
                  Enter accurate birth details so your Kundali can be prepared
                  correctly.
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-base font-semibold">
                  Personal information
                </h3>

                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>
                    Full name *
                    <input
                      className={inputClass}
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      maxLength={150}
                      required
                      autoComplete="name"
                      placeholder="Enter your full name"
                    />
                  </label>

                  <label className={labelClass}>
                    Gender
                    <select
                      className={inputClass}
                      value={form.gender}
                      onChange={(e) => updateField("gender", e.target.value)}
                    >
                      <option value="">Prefer not to say</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label className={labelClass}>
                    Date of birth *
                    <input
                      ref={setBirthDateInputRef}
                      type="date"
                      className={inputClass}
                      value={form.birthDate}
                      onChange={(e) => updateField("birthDate", e.target.value)}
                      required
                    />
                  </label>

                  <label className={labelClass}>
                    Time of birth *
                    <input
                      type="time"
                      className={inputClass}
                      value={form.birthTime}
                      onChange={(e) => updateField("birthTime", e.target.value)}
                      required
                    />
                  </label>

                  <label className={`${labelClass} sm:col-span-2`}>
                    Birthplace *
                    <input
                      className={inputClass}
                      value={form.birthPlace}
                      onChange={(e) =>
                        updateField("birthPlace", e.target.value)
                      }
                      maxLength={200}
                      required
                      placeholder="City, state, country"
                    />
                  </label>
                </div>
              </div>

              <div className="mt-9 border-t border-[#eee8dc] pt-8">
                <h3 className="text-base font-semibold">Contact information</h3>

                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>
                    Email address *
                    <input
                      type="email"
                      className={inputClass}
                      value={form.deliveryEmail}
                      onChange={(e) =>
                        updateField("deliveryEmail", e.target.value)
                      }
                      maxLength={254}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                    />
                  </label>

                  <label className={labelClass}>
                    Phone number *
                    <input
                      type="tel"
                      className={inputClass}
                      value={form.deliveryPhone}
                      onChange={(e) =>
                        updateField("deliveryPhone", e.target.value)
                      }
                      maxLength={20}
                      required
                      autoComplete="tel"
                      placeholder="Enter phone number"
                    />
                  </label>
                </div>
              </div>

              {needsShipping && (
                <div className="mt-9 border-t border-[#eee8dc] pt-8">
                  <h3 className="text-base font-semibold">Shipping address</h3>
                  <p className="mt-2 text-sm text-[#817767]">
                    Required for delivery of your printed Kundali.
                  </p>

                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    <label className={`${labelClass} sm:col-span-2`}>
                      Address line 1 *
                      <input
                        className={inputClass}
                        value={form.line1}
                        onChange={(e) => updateField("line1", e.target.value)}
                        required
                        placeholder="House number, street, area"
                      />
                    </label>

                    <label className={`${labelClass} sm:col-span-2`}>
                      Address line 2
                      <input
                        className={inputClass}
                        value={form.line2}
                        onChange={(e) => updateField("line2", e.target.value)}
                        placeholder="Landmark, apartment, etc."
                      />
                    </label>

                    <label className={labelClass}>
                      City *
                      <input
                        className={inputClass}
                        value={form.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        required
                      />
                    </label>

                    <label className={labelClass}>
                      State *
                      <input
                        className={inputClass}
                        value={form.state}
                        onChange={(e) => updateField("state", e.target.value)}
                        required
                      />
                    </label>

                    <label className={labelClass}>
                      Country *
                      <input
                        className={inputClass}
                        value={form.country}
                        onChange={(e) => updateField("country", e.target.value)}
                        required
                      />
                    </label>

                    <label className={labelClass}>
                      Postal code *
                      <input
                        className={inputClass}
                        value={form.postalCode}
                        onChange={(e) =>
                          updateField("postalCode", e.target.value)
                        }
                        required
                      />
                    </label>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <div className="mt-8 flex flex-col gap-4 border-t border-[#eee8dc] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-[#817767]">Total payable</p>
                  <p className="mt-1 text-2xl font-semibold text-[#8b6b27]">
                    {selectedOption
                      ? formatPrice(
                          selectedOption.price,
                          selectedOption.currency,
                        )
                      : "—"}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={
                    loading || isPending || !selectedOption || !deliveryMethod
                  }
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#efd56d] px-8 text-sm font-semibold text-[#3d2810] transition hover:bg-[#f6e3a0] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Continue to secure payment
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
