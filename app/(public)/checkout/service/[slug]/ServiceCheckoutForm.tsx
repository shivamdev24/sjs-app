// "use client";

// import { FormEvent, useState } from "react";

// type Props = {
//   serviceSlug: string;
//   serviceName: string;
// };

// type ApiResponse = {
//   success: boolean;
//   message: string;
//   data?: {
//     id: string;
//   };
//   errors?: Record<string, string[] | undefined>;
// };

// export default function ServiceCheckoutForm({
//   serviceSlug,
//   serviceName,
// }: Props) {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [requestId, setRequestId] = useState("");

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     if (loading) return;

//     setLoading(true);
//     setError("");

//     const formData = new FormData(event.currentTarget);

//     const payload = {
//       serviceSlug,
//       customerName: String(formData.get("customerName") ?? "").trim(),
//       customerEmail: String(formData.get("customerEmail") ?? "").trim(),
//       customerPhone: String(formData.get("customerPhone") ?? "").trim(),
//       preferredDate: String(formData.get("preferredDate") ?? ""),
//       location: String(formData.get("location") ?? "").trim(),
//       requirements: String(formData.get("requirements") ?? "").trim(),
//     };

//     try {
//       const response = await fetch("/api/v1/service", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const result: ApiResponse = await response.json();

//       if (!response.ok || !result.success) {
//         const firstFieldError = result.errors
//           ? Object.values(result.errors).flat().find(Boolean)
//           : undefined;

//         throw new Error(
//           firstFieldError || result.message || "Unable to submit your request.",
//         );
//       }

//       setRequestId(result.data?.id ?? "");
//       setSuccess(true);
//       event.currentTarget.reset();
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong. Please try again.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   if (success) {
//     return (
//       <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
//         <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
//           ✓
//         </div>

//         <h3 className="mt-4 text-xl font-bold text-green-900">
//           Request submitted!
//         </h3>

//         <p className="mt-2 text-sm leading-6 text-green-800">
//           Your request for <strong>{serviceName}</strong> has been received. Our
//           team will contact you to discuss the details, confirm the arrangements
//           and share the final quotation.
//         </p>

//         {requestId && (
//           <p className="mt-4 text-sm font-semibold text-green-900">
//             Request ID: {requestId}
//           </p>
//         )}

//         <p className="mt-3 text-xs text-green-800">
//           No payment has been collected at this stage.
//         </p>
//       </div>
//     );
//   }

//   const fieldClass =
//     "mt-2 min-h-12 w-full rounded-xl border border-[#e6d9d0] bg-white px-4 text-sm text-[#391711] outline-none transition focus:border-[#741010] focus:ring-2 focus:ring-[#741010]/10";

//   const labelClass = "text-sm font-semibold text-[#391711]";

//   return (
//     <form onSubmit={handleSubmit} className="space-y-5">
//       <div>
//         <label htmlFor="customerName" className={labelClass}>
//           Full name *
//         </label>
//         <input
//           id="customerName"
//           name="customerName"
//           type="text"
//           autoComplete="name"
//           placeholder="Enter your full name"
//           className={fieldClass}
//           minLength={2}
//           maxLength={100}
//           required
//         />
//       </div>

//       <div className="grid gap-5 sm:grid-cols-2">
//         <div>
//           <label htmlFor="customerPhone" className={labelClass}>
//             Phone number *
//           </label>
//           <input
//             id="customerPhone"
//             name="customerPhone"
//             type="tel"
//             autoComplete="tel"
//             placeholder="Enter phone number"
//             className={fieldClass}
//             minLength={7}
//             maxLength={20}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="customerEmail" className={labelClass}>
//             Email address *
//           </label>
//           <input
//             id="customerEmail"
//             name="customerEmail"
//             type="email"
//             autoComplete="email"
//             placeholder="Enter email address"
//             className={fieldClass}
//             maxLength={254}
//             required
//           />
//         </div>
//       </div>

//       <div className="grid gap-5 sm:grid-cols-2">
//         <div>
//           <label htmlFor="preferredDate" className={labelClass}>
//             Preferred date *
//           </label>
//           <input
//             id="preferredDate"
//             name="preferredDate"
//             type="date"
//             className={fieldClass}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="location" className={labelClass}>
//             Service location *
//           </label>
//           <input
//             id="location"
//             name="location"
//             type="text"
//             placeholder="City, address or venue"
//             className={fieldClass}
//             minLength={2}
//             maxLength={300}
//             required
//           />
//         </div>
//       </div>

//       <div>
//         <label htmlFor="requirements" className={labelClass}>
//           Additional requirements
//         </label>
//         <textarea
//           id="requirements"
//           name="requirements"
//           rows={5}
//           maxLength={2000}
//           placeholder="Tell us about your ceremony, occasion, preferred arrangements or any special requirements..."
//           className="mt-2 w-full resize-y rounded-xl border border-[#e6d9d0] bg-white px-4 py-3 text-sm text-[#391711] outline-none transition placeholder:text-gray-400 focus:border-[#741010] focus:ring-2 focus:ring-[#741010]/10"
//         />
//       </div>

//       {error && (
//         <p
//           role="alert"
//           className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
//         >
//           {error}
//         </p>
//       )}

//       <button
//         type="submit"
//         disabled={loading}
//         className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#741010] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#5d0c0c] disabled:cursor-not-allowed disabled:opacity-60"
//       >
//         {loading ? "Submitting request..." : "Submit Booking Request"}
//       </button>

//       <p className="text-center text-xs leading-5 text-gray-500">
//         This is a booking enquiry, not a payment. Final pricing and scheduling
//         will be confirmed by our team.
//       </p>
//     </form>
//   );
// }

"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Info,
  MapPin,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PARTICIPANT_OPTIONS = [
  "1–5 people",
  "6–15 people",
  "16–50 people",
  "More than 50 people",
];

const LANGUAGE_OPTIONS = [
  "Hindi",
  "Sanskrit",
  "English",
  "Other — discuss with Pandit",
];

const LOCATION_OPTIONS = [
  {
    value: "home",
    title: "Home or venue",
    description: "Pandit visits your selected location.",
    icon: MapPin,
  },
  {
    value: "online",
    title: "Online ceremony",
    description: "Participate remotely by video call.",
    icon: Video,
  },
] as const;

const STEPS = [
  { step: 1, label: "Schedule" },
  { step: 2, label: "Location" },
  { step: 3, label: "Your details" },
];

type LocationType = "home" | "online";

type FormState = {
  date: string;
  time: string;
  participants: string;
  locationType: LocationType;
  address: string;
  city: string;
  pincode: string;
  name: string;
  phone: string;
  email: string;
  language: string;
  samagriRequired: boolean;
  specialRequests: string;
};

const INITIAL_FORM: FormState = {
  date: "",
  time: "",
  participants: "1–5 people",
  locationType: "home",
  address: "",
  city: "",
  pincode: "",
  name: "",
  phone: "",
  email: "",
  language: "Hindi",
  samagriRequired: true,
  specialRequests: "",
};

type ApiResponse = {
  success: boolean;
  message: string;
  data?: { id: string };
  errors?: Record<string, string[] | undefined>;
};

type Props = {
  serviceSlug: string;
  serviceName: string;
  price: number;
  pricingType: "FIXED" | "STARTING_FROM";
};

const inputClass =
  "h-12 rounded-xl border-stone-200 bg-white focus-visible:ring-orange-500";
const selectClass = `${inputClass} w-full px-3 text-sm`;
const textareaClass = "resize-y rounded-xl border-stone-200";

const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;

function formatDisplayDate(value: string): string {
  if (!value) return "";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function describeLocation(form: FormState): string {
  if (form.locationType === "online") return "Online (video call)";
  return `${form.address.trim()}, ${form.city.trim()} - ${form.pincode}`;
}

// The API accepts a fixed set of fields, so the schedule, attendee, language,
// and samagri choices are packed into the requirements text.
function buildRequirements(form: FormState): string {
  const lines = [
    `Preferred time: ${form.time}`,
    `Attendees: ${form.participants}`,
    `Format: ${form.locationType === "online" ? "Online" : "Home / venue"}`,
    `Language: ${form.language}`,
    `Samagri: ${form.samagriRequired ? "Requested" : "Not requested"}`,
  ];

  const notes = form.specialRequests.trim();
  if (notes) lines.push(`Special requests / Gotra: ${notes}`);

  return lines.join("\n");
}

// Defined outside the wizard so React does not remount inputs on each keystroke.
function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold text-stone-800">{label}</Label>
      {children}
      {hint && <p className="text-xs leading-relaxed text-stone-500">{hint}</p>}
    </div>
  );
}

function SubmittedState({ serviceName }: { serviceName: string }) {
  return (
    <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
        ✓
      </div>

      <h3 className="mt-4 text-xl font-bold text-green-900">
        Request submitted!
      </h3>

      <p className="mt-2 text-sm leading-6 text-green-800">
        Your request for <strong>{serviceName}</strong> has been received. Our
        team will contact you to discuss the details, confirm the arrangements
        and share the final quotation.
      </p>

      <p className="mt-3 text-xs text-green-800">
        No payment has been collected at this stage.
      </p>
    </div>
  );
}

export default function ServiceBookingWizard({
  serviceSlug,
  serviceName,
  price,
  pricingType,
}: Props) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const minDate = useMemo(() => {
    const today = new Date();
    return [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");
  }, []);

  const priceLabel = pricingType === "FIXED" ? "Price" : "Starting from";

  if (submitted) {
    return <SubmittedState serviceName={serviceName} />;
  }

  function updateForm<K extends keyof FormState>(
    field: K,
    value: FormState[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  }

  function validateStep(current: number): string | null {
    if (current === 1) {
      if (!form.date || !form.time) {
        return "Please select your preferred date and time.";
      }
      if (form.date < minDate) {
        return "Please select today or a future date.";
      }
    }

    if (current === 2 && form.locationType === "home") {
      if (
        !form.address.trim() ||
        !form.city.trim() ||
        !/^\d{6}$/.test(form.pincode)
      ) {
        return "Enter your full address, city, and a valid 6-digit pincode.";
      }
    }

    if (current === 3) {
      if (!form.name.trim()) return "Please enter your full name.";
      if (!/^[6-9]\d{9}$/.test(form.phone)) {
        return "Enter a valid 10-digit Indian mobile number.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        return "Please enter a valid email address.";
      }
    }

    return null;
  }

  function goNext() {
    const message = validateStep(step);
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep((s) => Math.min(s + 1, 4));
  }

  function goBack() {
    setError("");
    setStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit() {
    if (loading) return;

    setLoading(true);
    setError("");

    const payload = {
      serviceSlug,
      customerName: form.name.trim(),
      customerEmail: form.email.trim(),
      customerPhone: form.phone,
      preferredDate: form.date,
      location: describeLocation(form),
      requirements: buildRequirements(form),
    };

    try {
      const response = await fetch("/api/v1/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result: ApiResponse | null = await response
        .json()
        .catch(() => null);

      if (!response.ok || !result?.success) {
        const fieldError = result?.errors
          ? Object.values(result.errors).flat().find(Boolean)
          : undefined;

        throw new Error(
          fieldError || result?.message || "Unable to submit your request.",
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  const reviewRows = [
    { label: "Service", value: serviceName },
    { label: "Date", value: formatDisplayDate(form.date) },
    { label: "Time", value: form.time },
    { label: "Attendees", value: form.participants },
    {
      label: "Format",
      value: form.locationType === "online" ? "Online" : "Home / venue",
    },
    { label: "Location", value: describeLocation(form) },
    { label: "Name", value: form.name },
    { label: "Mobile", value: form.phone },
    { label: "Email", value: form.email },
    { label: "Language", value: form.language },
    {
      label: "Samagri",
      value: form.samagriRequired ? "Requested" : "Not requested",
    },
  ];

  return (
    <div className="space-y-8">
      {step < 4 && (
        <>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
              Booking request
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#641414] sm:text-3xl">
              Plan your ceremony
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {STEPS.map((item) => {
              const complete = step > item.step;
              const active = step === item.step;

              return (
                <div key={item.step}>
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      complete || active ? "bg-[#681515]" : "bg-stone-200"
                    }`}
                  />
                  <div className="mt-3 flex items-center gap-2">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        complete || active
                          ? "bg-[#681515] text-white"
                          : "bg-stone-100 text-stone-400"
                      }`}
                    >
                      {complete ? <Check size={14} /> : item.step}
                    </span>
                    <span
                      className={`text-xs font-semibold sm:text-sm ${
                        active ? "text-[#681515]" : "text-stone-500"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#641414]">
              Choose your schedule
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              Share your preferred date and time. Final availability and any
              recommended muhurat must be confirmed.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Preferred date">
              <Input
                type="date"
                min={minDate}
                value={form.date}
                onChange={(e) => updateForm("date", e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="Preferred time">
              <Input
                type="time"
                value={form.time}
                onChange={(e) => updateForm("time", e.target.value)}
                className={inputClass}
              />
            </Field>

            <div className="sm:col-span-2">
              <Field
                label="Expected attendees"
                hint="Helps with seating and ceremony planning."
              >
                <select
                  value={form.participants}
                  onChange={(e) => updateForm("participants", e.target.value)}
                  className={selectClass}
                >
                  {PARTICIPANT_OPTIONS.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-800" />
              <div>
                <p className="text-sm font-semibold text-[#681515]">
                  Need an auspicious time?
                </p>
                <p className="mt-1 text-xs leading-6 text-stone-600">
                  Mention your preferred occasion and any muhurat requirements
                  in the special requests section.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#641414]">
              Where will it take place?
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              Choose an in-person ceremony or an online arrangement, subject to
              service availability.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {LOCATION_OPTIONS.map((choice) => {
              const selected = form.locationType === choice.value;

              return (
                <button
                  key={choice.value}
                  type="button"
                  onClick={() => updateForm("locationType", choice.value)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    selected
                      ? "border-orange-500 bg-orange-50 ring-1 ring-orange-200"
                      : "border-stone-200 hover:border-orange-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <choice.icon className="h-6 w-6 text-[#681515]" />
                    {selected && (
                      <CheckCircle2 className="h-5 w-5 text-orange-700" />
                    )}
                  </div>
                  <p className="mt-4 font-semibold text-stone-900">
                    {choice.title}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-stone-500">
                    {choice.description}
                  </p>
                </button>
              );
            })}
          </div>

          {form.locationType === "home" ? (
            <div className="space-y-5">
              <Field label="Complete address">
                <Textarea
                  placeholder="House / flat number, street, landmark"
                  value={form.address}
                  maxLength={200}
                  onChange={(e) => updateForm("address", e.target.value)}
                  className={`min-h-24 ${textareaClass}`}
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="City">
                  <Input
                    placeholder="Enter city"
                    maxLength={60}
                    value={form.city}
                    onChange={(e) => updateForm("city", e.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field label="Pincode">
                  <Input
                    placeholder="6-digit pincode"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) =>
                      updateForm(
                        "pincode",
                        e.target.value.replace(/\D/g, "").slice(0, 6),
                      )
                    }
                    className={inputClass}
                  />
                </Field>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-4 text-sm leading-6 text-stone-600">
              Online availability, video-call arrangements, and service
              suitability will be confirmed with you.
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#641414]">
              Your details & requirements
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              Provide your contact information and let us know about your
              preferred language and arrangements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name">
              <Input
                autoComplete="name"
                placeholder="Your full name"
                maxLength={100}
                value={form.name}
                onChange={(e) => updateForm("name", e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="Mobile number">
              <Input
                type="tel"
                autoComplete="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={(e) =>
                  updateForm(
                    "phone",
                    e.target.value.replace(/\D/g, "").slice(0, 10),
                  )
                }
                className={inputClass}
              />
            </Field>

            <Field label="Email address">
              <Input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                maxLength={254}
                value={form.email}
                onChange={(e) => updateForm("email", e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="Preferred language">
              <select
                value={form.language}
                onChange={(e) => updateForm("language", e.target.value)}
                className={selectClass}
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-[#fffaf2] p-5">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={form.samagriRequired}
                onChange={(e) =>
                  updateForm("samagriRequired", e.target.checked)
                }
                className="mt-1 h-4 w-4 accent-[#681515]"
              />
              <span>
                <span className="block text-sm font-semibold text-stone-900">
                  I need Pooja Samagri
                </span>
                <span className="mt-1 block text-xs leading-6 text-stone-500">
                  Request the required ritual materials. Availability,
                  inclusions, and any additional charges must be confirmed
                  before payment.
                </span>
              </span>
            </label>
          </div>

          <Field
            label="Special requests or Gotra (optional)"
            hint="Share family traditions, the occasion, preferred ritual details, or other requirements."
          >
            <Textarea
              placeholder="Tell us more about your ceremony..."
              value={form.specialRequests}
              maxLength={1200}
              onChange={(e) => updateForm("specialRequests", e.target.value)}
              className={`min-h-28 ${textareaClass}`}
            />
          </Field>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#641414]">
              Review your request
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              Check your details before submitting. Your booking is not
              confirmed until availability and pricing have been verified.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6">
            {reviewRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 border-b border-stone-200 py-3 last:border-0 sm:flex-row sm:justify-between sm:gap-6"
              >
                <span className="text-sm text-stone-500">{row.label}</span>
                <span className="break-words text-sm font-semibold text-stone-800 sm:max-w-[65%] sm:text-right">
                  {row.value}
                </span>
              </div>
            ))}

            {form.specialRequests.trim() && (
              <div className="border-t border-stone-200 py-3">
                <p className="text-sm text-stone-500">Special requests</p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-stone-800">
                  {form.specialRequests.trim()}
                </p>
              </div>
            )}

            <div className="mt-3 flex items-center justify-between gap-4 border-t border-stone-200 pt-5">
              <div>
                <p className="font-semibold text-stone-900">{priceLabel}</p>
                <p className="mt-1 text-xs leading-5 text-stone-500">
                  Additional charges may apply.
                </p>
              </div>
              <p className="shrink-0 text-2xl font-bold text-[#681515]">
                {formatPrice(price)}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4 text-xs leading-6 text-stone-600">
            Submitting this request does not charge your card or confirm
            payment. The final price, date availability, and any extra charges
            should be agreed before payment.
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-stone-100 pt-6 sm:flex-row sm:justify-between">
        {step > 1 ? (
          <Button
            variant="outline"
            onClick={goBack}
            disabled={loading}
            className="h-12 rounded-xl border-stone-200 px-5"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {step === 4 ? "Edit details" : "Back"}
          </Button>
        ) : (
          <span />
        )}

        {step < 4 ? (
          <Button
            onClick={goNext}
            className="h-12 rounded-xl bg-[#681515] px-7 text-white hover:bg-[#4f1010]"
          >
            {step === 3 ? "Review request" : "Continue"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="h-12 rounded-xl bg-[#681515] px-7 text-white hover:bg-[#4f1010] disabled:opacity-60"
          >
            {loading ? "Submitting request..." : "Submit booking request"}
            {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        )}
      </div>
    </div>
  );
}
