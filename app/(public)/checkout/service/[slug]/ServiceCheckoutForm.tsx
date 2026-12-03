// "use client";

// import { useMemo, useState, type ReactNode } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Check,
//   CheckCircle2,
//   Info,
//   MapPin,
//   Video,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";

// const PARTICIPANT_OPTIONS = [
//   "1–5 people",
//   "6–15 people",
//   "16–50 people",
//   "More than 50 people",
// ];

// const LANGUAGE_OPTIONS = [
//   "Hindi",
//   "Sanskrit",
//   "English",
//   "Other — discuss with Pandit",
// ];

// const LOCATION_OPTIONS = [
//   {
//     value: "home",
//     title: "Home or venue",
//     description: "Pandit visits your selected location.",
//     icon: MapPin,
//   },
//   {
//     value: "online",
//     title: "Online ceremony",
//     description: "Participate remotely by video call.",
//     icon: Video,
//   },
// ] as const;

// const STEPS = [
//   { step: 1, label: "Schedule" },
//   { step: 2, label: "Location" },
//   { step: 3, label: "Your details" },
// ];

// type LocationType = "home" | "online";

// type FormState = {
//   date: string;
//   time: string;
//   participants: string;
//   locationType: LocationType;
//   address: string;
//   city: string;
//   pincode: string;
//   name: string;
//   phone: string;
//   email: string;
//   language: string;
//   samagriRequired: boolean;
//   specialRequests: string;
// };

// const INITIAL_FORM: FormState = {
//   date: "",
//   time: "",
//   participants: "1–5 people",
//   locationType: "home",
//   address: "",
//   city: "",
//   pincode: "",
//   name: "",
//   phone: "",
//   email: "",
//   language: "Hindi",
//   samagriRequired: true,
//   specialRequests: "",
// };

// type ApiResponse = {
//   success: boolean;
//   message: string;
//   data?: { id: string };
//   errors?: Record<string, string[] | undefined>;
// };

// type Props = {
//   serviceSlug: string;
//   serviceName: string;
//   price: number;
//   pricingType: "FIXED" | "STARTING_FROM";
// };

// const inputClass =
//   "h-12 rounded-xl border-stone-200 bg-white focus-visible:ring-orange-500";
// const selectClass = `${inputClass} w-full px-3 text-sm`;
// const textareaClass = "resize-y rounded-xl border-stone-200";

// const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;

// function formatDisplayDate(value: string): string {
//   if (!value) return "";
//   return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//   });
// }

// function describeLocation(form: FormState): string {
//   if (form.locationType === "online") return "Online (video call)";
//   return `${form.address.trim()}, ${form.city.trim()} - ${form.pincode}`;
// }

// // The API accepts a fixed set of fields, so the schedule, attendee, language,
// // and samagri choices are packed into the requirements text.
// function buildRequirements(form: FormState): string {
//   const lines = [
//     `Preferred time: ${form.time}`,
//     `Attendees: ${form.participants}`,
//     `Format: ${form.locationType === "online" ? "Online" : "Home / venue"}`,
//     `Language: ${form.language}`,
//     `Samagri: ${form.samagriRequired ? "Requested" : "Not requested"}`,
//   ];

//   const notes = form.specialRequests.trim();
//   if (notes) lines.push(`Special requests / Gotra: ${notes}`);

//   return lines.join("\n");
// }

// // Defined outside the wizard so React does not remount inputs on each keystroke.
// function Field({
//   label,
//   hint,
//   children,
// }: {
//   label: string;
//   hint?: string;
//   children: ReactNode;
// }) {
//   return (
//     <div className="space-y-2">
//       <Label className="text-sm font-semibold text-stone-800">{label}</Label>
//       {children}
//       {hint && <p className="text-xs leading-relaxed text-stone-500">{hint}</p>}
//     </div>
//   );
// }

// function SubmittedState({ serviceName }: { serviceName: string }) {
//   return (
//     <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
//       <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
//         ✓
//       </div>

//       <h3 className="mt-4 text-xl font-bold text-green-900">
//         Request submitted!
//       </h3>

//       <p className="mt-2 text-sm leading-6 text-green-800">
//         Your request for <strong>{serviceName}</strong> has been received. Our
//         team will contact you to discuss the details, confirm the arrangements
//         and share the final quotation.
//       </p>

//       <p className="mt-3 text-xs text-green-800">
//         No payment has been collected at this stage.
//       </p>
//     </div>
//   );
// }

// export default function ServiceBookingWizard({
//   serviceSlug,
//   serviceName,
//   price,
//   pricingType,
// }: Props) {
//   const [step, setStep] = useState(1);
//   const [form, setForm] = useState<FormState>(INITIAL_FORM);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   const minDate = useMemo(() => {
//     const today = new Date();
//     return [
//       today.getFullYear(),
//       String(today.getMonth() + 1).padStart(2, "0"),
//       String(today.getDate()).padStart(2, "0"),
//     ].join("-");
//   }, []);

//   const priceLabel = pricingType === "FIXED" ? "Price" : "Starting from";

//   if (submitted) {
//     return <SubmittedState serviceName={serviceName} />;
//   }

//   function updateForm<K extends keyof FormState>(
//     field: K,
//     value: FormState[K],
//   ) {
//     setForm((prev) => ({ ...prev, [field]: value }));
//     setError("");
//   }

//   function validateStep(current: number): string | null {
//     if (current === 1) {
//       if (!form.date || !form.time) {
//         return "Please select your preferred date and time.";
//       }
//       if (form.date < minDate) {
//         return "Please select today or a future date.";
//       }
//     }

//     if (current === 2 && form.locationType === "home") {
//       if (
//         !form.address.trim() ||
//         !form.city.trim() ||
//         !/^\d{6}$/.test(form.pincode)
//       ) {
//         return "Enter your full address, city, and a valid 6-digit pincode.";
//       }
//     }

//     if (current === 3) {
//       if (!form.name.trim()) return "Please enter your full name.";
//       if (!/^[6-9]\d{9}$/.test(form.phone)) {
//         return "Enter a valid 10-digit Indian mobile number.";
//       }
//       if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
//         return "Please enter a valid email address.";
//       }
//     }

//     return null;
//   }

//   function goNext() {
//     const message = validateStep(step);
//     if (message) {
//       setError(message);
//       return;
//     }
//     setError("");
//     setStep((s) => Math.min(s + 1, 4));
//   }

//   function goBack() {
//     setError("");
//     setStep((s) => Math.max(s - 1, 1));
//   }

//   async function handleSubmit() {
//     if (loading) return;

//     setLoading(true);
//     setError("");

//     const payload = {
//       serviceSlug,
//       customerName: form.name.trim(),
//       customerEmail: form.email.trim(),
//       customerPhone: form.phone,
//       preferredDate: form.date,
//       location: describeLocation(form),
//       requirements: buildRequirements(form),
//     };

//     try {
//       const response = await fetch("/api/v1/service", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const result: ApiResponse | null = await response
//         .json()
//         .catch(() => null);

//       if (!response.ok || !result?.success) {
//         const fieldError = result?.errors
//           ? Object.values(result.errors).flat().find(Boolean)
//           : undefined;

//         throw new Error(
//           fieldError || result?.message || "Unable to submit your request.",
//         );
//       }

//       setSubmitted(true);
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

//   const reviewRows = [
//     { label: "Service", value: serviceName },
//     { label: "Date", value: formatDisplayDate(form.date) },
//     { label: "Time", value: form.time },
//     { label: "Attendees", value: form.participants },
//     {
//       label: "Format",
//       value: form.locationType === "online" ? "Online" : "Home / venue",
//     },
//     { label: "Location", value: describeLocation(form) },
//     { label: "Name", value: form.name },
//     { label: "Mobile", value: form.phone },
//     { label: "Email", value: form.email },
//     { label: "Language", value: form.language },
//     {
//       label: "Samagri",
//       value: form.samagriRequired ? "Requested" : "Not requested",
//     },
//   ];

//   return (
//     <div className="space-y-8">
//       {step < 4 && (
//         <>
//           <div>
//             <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
//               Booking request
//             </p>
//             <h2 className="mt-2 font-serif text-2xl font-semibold text-[#641414] sm:text-3xl">
//               Plan your ceremony
//             </h2>
//           </div>

//           <div className="grid grid-cols-3 gap-3 sm:gap-5">
//             {STEPS.map((item) => {
//               const complete = step > item.step;
//               const active = step === item.step;

//               return (
//                 <div key={item.step}>
//                   <div
//                     className={`h-1.5 rounded-full transition-colors ${
//                       complete || active ? "bg-[#681515]" : "bg-stone-200"
//                     }`}
//                   />
//                   <div className="mt-3 flex items-center gap-2">
//                     <span
//                       className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
//                         complete || active
//                           ? "bg-[#681515] text-white"
//                           : "bg-stone-100 text-stone-400"
//                       }`}
//                     >
//                       {complete ? <Check size={14} /> : item.step}
//                     </span>
//                     <span
//                       className={`text-xs font-semibold sm:text-sm ${
//                         active ? "text-[#681515]" : "text-stone-500"
//                       }`}
//                     >
//                       {item.label}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </>
//       )}

//       {step === 1 && (
//         <div className="space-y-6">
//           <div>
//             <h3 className="font-serif text-2xl font-semibold text-[#641414]">
//               Choose your schedule
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-stone-500">
//               Share your preferred date and time. Final availability and any
//               recommended muhurat must be confirmed.
//             </p>
//           </div>

//           <div className="grid gap-5 sm:grid-cols-2">
//             <Field label="Preferred date">
//               <Input
//                 type="date"
//                 min={minDate}
//                 value={form.date}
//                 onChange={(e) => updateForm("date", e.target.value)}
//                 className={inputClass}
//               />
//             </Field>

//             <Field label="Preferred time">
//               <Input
//                 type="time"
//                 value={form.time}
//                 onChange={(e) => updateForm("time", e.target.value)}
//                 className={inputClass}
//               />
//             </Field>

//             <div className="sm:col-span-2">
//               <Field
//                 label="Expected attendees"
//                 hint="Helps with seating and ceremony planning."
//               >
//                 <select
//                   value={form.participants}
//                   onChange={(e) => updateForm("participants", e.target.value)}
//                   className={selectClass}
//                 >
//                   {PARTICIPANT_OPTIONS.map((option) => (
//                     <option key={option}>{option}</option>
//                   ))}
//                 </select>
//               </Field>
//             </div>
//           </div>

//           <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4">
//             <div className="flex items-start gap-3">
//               <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-800" />
//               <div>
//                 <p className="text-sm font-semibold text-[#681515]">
//                   Need an auspicious time?
//                 </p>
//                 <p className="mt-1 text-xs leading-6 text-stone-600">
//                   Mention your preferred occasion and any muhurat requirements
//                   in the special requests section.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {step === 2 && (
//         <div className="space-y-6">
//           <div>
//             <h3 className="font-serif text-2xl font-semibold text-[#641414]">
//               Where will it take place?
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-stone-500">
//               Choose an in-person ceremony or an online arrangement, subject to
//               service availability.
//             </p>
//           </div>

//           <div className="grid gap-4 sm:grid-cols-2">
//             {LOCATION_OPTIONS.map((choice) => {
//               const selected = form.locationType === choice.value;

//               return (
//                 <button
//                   key={choice.value}
//                   type="button"
//                   onClick={() => updateForm("locationType", choice.value)}
//                   className={`rounded-2xl border p-5 text-left transition-all ${
//                     selected
//                       ? "border-orange-500 bg-orange-50 ring-1 ring-orange-200"
//                       : "border-stone-200 hover:border-orange-200"
//                   }`}
//                 >
//                   <div className="flex items-center justify-between">
//                     <choice.icon className="h-6 w-6 text-[#681515]" />
//                     {selected && (
//                       <CheckCircle2 className="h-5 w-5 text-orange-700" />
//                     )}
//                   </div>
//                   <p className="mt-4 font-semibold text-stone-900">
//                     {choice.title}
//                   </p>
//                   <p className="mt-2 text-xs leading-5 text-stone-500">
//                     {choice.description}
//                   </p>
//                 </button>
//               );
//             })}
//           </div>

//           {form.locationType === "home" ? (
//             <div className="space-y-5">
//               <Field label="Complete address">
//                 <Textarea
//                   placeholder="House / flat number, street, landmark"
//                   value={form.address}
//                   maxLength={200}
//                   onChange={(e) => updateForm("address", e.target.value)}
//                   className={`min-h-24 ${textareaClass}`}
//                 />
//               </Field>

//               <div className="grid gap-5 sm:grid-cols-2">
//                 <Field label="City">
//                   <Input
//                     placeholder="Enter city"
//                     maxLength={60}
//                     value={form.city}
//                     onChange={(e) => updateForm("city", e.target.value)}
//                     className={inputClass}
//                   />
//                 </Field>

//                 <Field label="Pincode">
//                   <Input
//                     placeholder="6-digit pincode"
//                     inputMode="numeric"
//                     maxLength={6}
//                     value={form.pincode}
//                     onChange={(e) =>
//                       updateForm(
//                         "pincode",
//                         e.target.value.replace(/\D/g, "").slice(0, 6),
//                       )
//                     }
//                     className={inputClass}
//                   />
//                 </Field>
//               </div>
//             </div>
//           ) : (
//             <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-4 text-sm leading-6 text-stone-600">
//               Online availability, video-call arrangements, and service
//               suitability will be confirmed with you.
//             </div>
//           )}
//         </div>
//       )}

//       {step === 3 && (
//         <div className="space-y-6">
//           <div>
//             <h3 className="font-serif text-2xl font-semibold text-[#641414]">
//               Your details & requirements
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-stone-500">
//               Provide your contact information and let us know about your
//               preferred language and arrangements.
//             </p>
//           </div>

//           <div className="grid gap-5 sm:grid-cols-2">
//             <Field label="Full name">
//               <Input
//                 autoComplete="name"
//                 placeholder="Your full name"
//                 maxLength={100}
//                 value={form.name}
//                 onChange={(e) => updateForm("name", e.target.value)}
//                 className={inputClass}
//               />
//             </Field>

//             <Field label="Mobile number">
//               <Input
//                 type="tel"
//                 autoComplete="tel"
//                 inputMode="numeric"
//                 maxLength={10}
//                 placeholder="10-digit mobile number"
//                 value={form.phone}
//                 onChange={(e) =>
//                   updateForm(
//                     "phone",
//                     e.target.value.replace(/\D/g, "").slice(0, 10),
//                   )
//                 }
//                 className={inputClass}
//               />
//             </Field>

//             <Field label="Email address">
//               <Input
//                 type="email"
//                 autoComplete="email"
//                 placeholder="you@example.com"
//                 maxLength={254}
//                 value={form.email}
//                 onChange={(e) => updateForm("email", e.target.value)}
//                 className={inputClass}
//               />
//             </Field>

//             <Field label="Preferred language">
//               <select
//                 value={form.language}
//                 onChange={(e) => updateForm("language", e.target.value)}
//                 className={selectClass}
//               >
//                 {LANGUAGE_OPTIONS.map((option) => (
//                   <option key={option}>{option}</option>
//                 ))}
//               </select>
//             </Field>
//           </div>

//           <div className="rounded-2xl border border-orange-100 bg-[#fffaf2] p-5">
//             <label className="flex cursor-pointer items-start gap-3">
//               <input
//                 type="checkbox"
//                 checked={form.samagriRequired}
//                 onChange={(e) =>
//                   updateForm("samagriRequired", e.target.checked)
//                 }
//                 className="mt-1 h-4 w-4 accent-[#681515]"
//               />
//               <span>
//                 <span className="block text-sm font-semibold text-stone-900">
//                   I need Pooja Samagri
//                 </span>
//                 <span className="mt-1 block text-xs leading-6 text-stone-500">
//                   Request the required ritual materials. Availability,
//                   inclusions, and any additional charges must be confirmed
//                   before payment.
//                 </span>
//               </span>
//             </label>
//           </div>

//           <Field
//             label="Special requests or Gotra (optional)"
//             hint="Share family traditions, the occasion, preferred ritual details, or other requirements."
//           >
//             <Textarea
//               placeholder="Tell us more about your ceremony..."
//               value={form.specialRequests}
//               maxLength={1200}
//               onChange={(e) => updateForm("specialRequests", e.target.value)}
//               className={`min-h-28 ${textareaClass}`}
//             />
//           </Field>
//         </div>
//       )}

//       {step === 4 && (
//         <div className="space-y-6">
//           <div>
//             <h3 className="font-serif text-2xl font-semibold text-[#641414]">
//               Review your request
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-stone-500">
//               Check your details before submitting. Your booking is not
//               confirmed until availability and pricing have been verified.
//             </p>
//           </div>

//           <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6">
//             {reviewRows.map((row) => (
//               <div
//                 key={row.label}
//                 className="flex flex-col gap-1 border-b border-stone-200 py-3 last:border-0 sm:flex-row sm:justify-between sm:gap-6"
//               >
//                 <span className="text-sm text-stone-500">{row.label}</span>
//                 <span className="break-words text-sm font-semibold text-stone-800 sm:max-w-[65%] sm:text-right">
//                   {row.value}
//                 </span>
//               </div>
//             ))}

//             {form.specialRequests.trim() && (
//               <div className="border-t border-stone-200 py-3">
//                 <p className="text-sm text-stone-500">Special requests</p>
//                 <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-stone-800">
//                   {form.specialRequests.trim()}
//                 </p>
//               </div>
//             )}

//             <div className="mt-3 flex items-center justify-between gap-4 border-t border-stone-200 pt-5">
//               <div>
//                 <p className="font-semibold text-stone-900">{priceLabel}</p>
//                 <p className="mt-1 text-xs leading-5 text-stone-500">
//                   Additional charges may apply.
//                 </p>
//               </div>
//               <p className="shrink-0 text-2xl font-bold text-[#681515]">
//                 {formatPrice(price)}
//               </p>
//             </div>
//           </div>

//           <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4 text-xs leading-6 text-stone-600">
//             Submitting this request does not charge your card or confirm
//             payment. The final price, date availability, and any extra charges
//             should be agreed before payment.
//           </div>
//         </div>
//       )}

//       {error && (
//         <div
//           role="alert"
//           className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
//         >
//           {error}
//         </div>
//       )}

//       <div className="flex flex-col-reverse gap-3 border-t border-stone-100 pt-6 sm:flex-row sm:justify-between">
//         {step > 1 ? (
//           <Button
//             variant="outline"
//             onClick={goBack}
//             disabled={loading}
//             className="h-12 rounded-xl border-stone-200 px-5"
//           >
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             {step === 4 ? "Edit details" : "Back"}
//           </Button>
//         ) : (
//           <span />
//         )}

//         {step < 4 ? (
//           <Button
//             onClick={goNext}
//             className="h-12 rounded-xl bg-[#681515] px-7 text-white hover:bg-[#4f1010]"
//           >
//             {step === 3 ? "Review request" : "Continue"}
//             <ArrowRight className="ml-2 h-4 w-4" />
//           </Button>
//         ) : (
//           <Button
//             onClick={handleSubmit}
//             disabled={loading}
//             className="h-12 rounded-xl bg-[#681515] px-7 text-white hover:bg-[#4f1010] disabled:opacity-60"
//           >
//             {loading ? "Submitting request..." : "Submit booking request"}
//             {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
//           </Button>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Info,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState, useSyncExternalStore, type ReactNode } from "react";

function getTodayDate() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

function subscribeToDate() {
  return () => {};
}

function useTodayDate() {
  return useSyncExternalStore(subscribeToDate, getTodayDate, () => "");
}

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
    description: "A Pandit visits your selected location.",
    icon: MapPin,
  },
  {
    value: "online",
    title: "Online ceremony",
    description: "Participate remotely through a video call.",
    icon: Video,
  },
] as const;

const STEPS = [
  { step: 1, label: "Schedule", description: "Date & time" },
  { step: 2, label: "Location", description: "Where it happens" },
  { step: 3, label: "Your details", description: "Contact & needs" },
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
  "h-12 rounded-xl border-[#e8ddd0] bg-white text-[#421b18] shadow-sm transition placeholder:text-stone-400 focus-visible:border-[#a80707] focus-visible:ring-2 focus-visible:ring-[#a80707]/15 dark:border-[#57302b] dark:bg-[#21100f] dark:text-[#f8eee1]";

const selectClass =
  "h-12 w-full rounded-xl border border-[#e8ddd0] bg-white px-3 text-sm text-[#421b18] shadow-sm outline-none transition focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/15 dark:border-[#57302b] dark:bg-[#21100f] dark:text-[#f8eee1]";

const textareaClass =
  "resize-y rounded-xl border-[#e8ddd0] bg-white text-[#421b18] shadow-sm placeholder:text-stone-400 focus-visible:border-[#a80707] focus-visible:ring-2 focus-visible:ring-[#a80707]/15 dark:border-[#57302b] dark:bg-[#21100f] dark:text-[#f8eee1]";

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
    <div className="min-w-0 space-y-2.5">
      <Label className="text-sm font-semibold text-[#4c2924] dark:text-[#f2dfce]">
        {label}
      </Label>
      {children}
      {hint && (
        <p className="text-xs leading-5 text-stone-500 dark:text-stone-400">
          {hint}
        </p>
      )}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a66b24]">
        {eyebrow}
      </p>
      <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#5c201d] dark:text-[#f6dfc4] sm:text-[28px]">
        {title}
      </h3>
      <p className="max-w-2xl text-sm leading-6 text-stone-500 dark:text-stone-400">
        {description}
      </p>
    </div>
  );
}

function SubmittedState({ serviceName }: { serviceName: string }) {
  return (
    <div className="mx-auto max-w-xl py-8 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-400">
        <CheckCircle2 className="h-10 w-10" />
      </div>

      <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400">
        Request received
      </p>

      <h3 className="mt-2 font-serif text-3xl font-semibold text-[#5c201d] dark:text-[#f6dfc4]">
        Thank you!
      </h3>

      <p className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-300">
        Your request for <strong>{serviceName}</strong> has been received. Our
        team will contact you to discuss the details, confirm the arrangements,
        and share the final quotation.
      </p>

      <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-left dark:border-emerald-900 dark:bg-emerald-950/20">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
          <div>
            <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-300">
              No payment has been collected
            </p>
            <p className="mt-1 text-xs leading-5 text-emerald-800 dark:text-emerald-400">
              Your booking will be confirmed after our team verifies the
              availability and final details with you.
            </p>
          </div>
        </div>
      </div>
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

  const minDate = useTodayDate();

  if (form.date < minDate) {
    return "Please select today or a future date.";
  }

  const priceLabel =
    pricingType === "FIXED" ? "Service price" : "Starting from";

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
    setStep((current) => Math.min(current + 1, 4));
  }

  function goBack() {
    setError("");
    setStep((current) => Math.max(current - 1, 1));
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
        <div className="space-y-7">
          <div>
            <div className="flex items-center gap-2 text-[#a66b24]">
              <Sparkles className="h-4 w-4" />
              <p className="text-[10px] font-bold uppercase tracking-[0.22em]">
                Refinix service booking
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#5c201d] dark:text-[#f6dfc4] sm:text-4xl">
              Plan your ceremony
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
              A few details will help us arrange your service just the way you
              need it.
            </p>
          </div>

          <div className="rounded-2xl border border-[#eadfd2] bg-[#fbf7f0] p-4 dark:border-[#57302b] dark:bg-[#24100f] sm:p-5">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {STEPS.map((item) => {
                const complete = step > item.step;
                const active = step === item.step;

                return (
                  <div key={item.step} className="min-w-0">
                    <div
                      className={`h-1 rounded-full transition-colors ${
                        complete || active
                          ? "bg-[#a80707] dark:bg-[#f2b84b]"
                          : "bg-[#e7dbcd] dark:bg-[#57302b]"
                      }`}
                    />
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          complete
                            ? "bg-[#a80707] text-white dark:bg-[#f2b84b] dark:text-[#351310]"
                            : active
                              ? "border border-[#a80707] bg-white text-[#a80707] dark:border-[#f2b84b] dark:bg-[#351715] dark:text-[#f2b84b]"
                              : "bg-[#eee7de] text-stone-400 dark:bg-[#39201d] dark:text-stone-500"
                        }`}
                      >
                        {complete ? <Check className="h-4 w-4" /> : item.step}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`truncate text-xs font-bold sm:text-sm ${
                            active
                              ? "text-[#681515] dark:text-[#f2b84b]"
                              : complete
                                ? "text-[#5c201d] dark:text-[#f6dfc4]"
                                : "text-stone-400 dark:text-stone-500"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="hidden text-[10px] text-stone-400 sm:block">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Step 01 · Schedule"
            title="Choose your schedule"
            description="Share your preferred date and time. Final availability and any recommended muhurat will be confirmed by our team."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Preferred date">
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a66b24]" />
                <Input
                  type="date"
                  min={minDate || undefined}
                  value={form.date}
                  onChange={(e) => updateForm("date", e.target.value)}
                  className={`${inputClass} pl-10`}
                />
              </div>
            </Field>

            <Field label="Preferred time">
              <div className="relative">
                <Clock3 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a66b24]" />
                <Input
                  type="time"
                  value={form.time}
                  onChange={(e) => updateForm("time", e.target.value)}
                  className={`${inputClass} pl-10`}
                />
              </div>
            </Field>

            <div className="sm:col-span-2">
              <Field
                label="Expected attendees"
                hint="This helps us plan seating and ceremony arrangements."
              >
                <div className="relative">
                  <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a66b24]" />
                  <select
                    value={form.participants}
                    onChange={(e) => updateForm("participants", e.target.value)}
                    className={`${selectClass} pl-10`}
                  >
                    {PARTICIPANT_OPTIONS.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </Field>
            </div>
          </div>

          <div className="rounded-2xl border border-[#ead8b9] bg-[#fbf3e5] p-4 dark:border-[#604321] dark:bg-[#2b1c10] sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f0dfc2] text-[#8b571c] dark:bg-[#4a3018] dark:text-[#f2b84b]">
                <Info className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d6ad]">
                  Need an auspicious time?
                </p>
                <p className="mt-1 text-xs leading-6 text-[#775c43] dark:text-stone-300">
                  Mention your preferred occasion and any muhurat requirements
                  in the special requests section on the next steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Step 02 · Location"
            title="Where will it take place?"
            description="Choose an in-person ceremony or an online arrangement, subject to service availability."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {LOCATION_OPTIONS.map((choice) => {
              const selected = form.locationType === choice.value;

              return (
                <button
                  key={choice.value}
                  type="button"
                  onClick={() => updateForm("locationType", choice.value)}
                  aria-pressed={selected}
                  className={`group rounded-2xl border p-5 text-left transition-all duration-200 ${
                    selected
                      ? "border-[#a80707] bg-[#fff8f0] shadow-[0_0_0_2px_rgba(168,7,7,0.08)] dark:border-[#f2b84b] dark:bg-[#321916]"
                      : "border-[#e8ddd0] bg-white hover:border-[#c9a66f] hover:bg-[#fdfaf5] dark:border-[#57302b] dark:bg-[#21100f] dark:hover:bg-[#2b1513]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        selected
                          ? "bg-[#a80707] text-white dark:bg-[#f2b84b] dark:text-[#351310]"
                          : "bg-[#f4ece2] text-[#7b3028] dark:bg-[#39201d] dark:text-[#e7bd80]"
                      }`}
                    >
                      <choice.icon className="h-5 w-5" />
                    </div>

                    {selected && (
                      <CheckCircle2 className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
                    )}
                  </div>

                  <p className="mt-5 text-base font-bold text-[#4c211d] dark:text-[#f6dfc4]">
                    {choice.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-stone-500 dark:text-stone-400">
                    {choice.description}
                  </p>
                </button>
              );
            })}
          </div>

          {form.locationType === "home" ? (
            <div className="space-y-5 rounded-2xl border border-[#eee4d8] bg-[#fdfbf8] p-4 dark:border-[#57302b] dark:bg-[#1d0d0c] sm:p-5">
              <div>
                <p className="text-sm font-bold text-[#5c201d] dark:text-[#f6dfc4]">
                  Venue address
                </p>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  Enter the location where the ceremony will be performed.
                </p>
              </div>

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
            <div className="rounded-2xl border border-[#ead8b9] bg-[#fbf3e5] p-5 dark:border-[#604321] dark:bg-[#2b1c10]">
              <div className="flex items-start gap-3">
                <Video className="mt-0.5 h-5 w-5 shrink-0 text-[#95601e] dark:text-[#f2b84b]" />
                <div>
                  <p className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d6ad]">
                    Online ceremony arrangements
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#775c43] dark:text-stone-300">
                    Online availability, video-call arrangements, and service
                    suitability will be confirmed with you.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Step 03 · Your details"
            title="Your details & requirements"
            description="Provide your contact information and tell us about your preferred language and ceremony arrangements."
          />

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

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#ead8b9] bg-[#fbf5e9] p-5 transition hover:bg-[#f8efdf] dark:border-[#604321] dark:bg-[#2b1c10] dark:hover:bg-[#362313]">
            <input
              type="checkbox"
              checked={form.samagriRequired}
              onChange={(e) => updateForm("samagriRequired", e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#a80707]"
            />
            <span>
              <span className="block text-sm font-bold text-[#5c201d] dark:text-[#f2d6ad]">
                I need Pooja Samagri
              </span>
              <span className="mt-1 block text-xs leading-6 text-[#80674e] dark:text-stone-300">
                Request the required ritual materials. Availability, inclusions,
                and any additional charges must be confirmed before payment.
              </span>
            </span>
          </label>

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
          <SectionHeading
            eyebrow="Final step · Confirmation"
            title="Review your request"
            description="Check your details before submitting. Your booking is not confirmed until availability and pricing have been verified."
          />

          <div className="overflow-hidden rounded-2xl border border-[#eadfd2] dark:border-[#57302b]">
            <div className="bg-[#5c201d] px-5 py-4 dark:bg-[#351513] sm:px-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e9c58d]">
                Booking summary
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                {serviceName}
              </p>
            </div>

            <div className="bg-white px-5 py-2 dark:bg-[#21100f] sm:px-6">
              {reviewRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 border-b border-[#f0e9e0] py-3 last:border-0 dark:border-[#3b2420] sm:flex-row sm:justify-between sm:gap-6"
                >
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    {row.label}
                  </span>
                  <span className="break-words text-sm font-semibold text-[#4c2924] dark:text-[#f2dfce] sm:max-w-[65%] sm:text-right">
                    {row.value}
                  </span>
                </div>
              ))}

              {form.specialRequests.trim() && (
                <div className="border-t border-[#f0e9e0] py-3 dark:border-[#3b2420]">
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    Special requests
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#4c2924] dark:text-[#f2dfce]">
                    {form.specialRequests.trim()}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-[#eadfd2] bg-[#fbf6ed] px-5 py-5 dark:border-[#57302b] dark:bg-[#2a1512] sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="text-sm font-bold text-[#5c201d] dark:text-[#f6dfc4]">
                  {priceLabel}
                </p>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  Additional charges may apply.
                </p>
              </div>
              <p className="font-serif text-3xl font-bold text-[#a80707] dark:text-[#f2b84b]">
                {formatPrice(price)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#ead8b9] bg-[#fbf3e5] p-4 dark:border-[#604321] dark:bg-[#2b1c10]">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#95601e] dark:text-[#f2b84b]" />
              <p className="text-xs leading-6 text-[#775c43] dark:text-stone-300">
                Submitting this request does not charge your card or confirm
                payment. The final price, date availability, and any extra
                charges should be agreed before payment.
              </p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-[#eee5da] pt-6 dark:border-[#49302a] sm:flex-row sm:items-center sm:justify-between">
        {step > 1 ? (
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            disabled={loading}
            className="h-12 rounded-xl border-[#dfd1c2] bg-white px-5 font-semibold text-[#5c201d] hover:bg-[#faf4eb] dark:border-[#57302b] dark:bg-[#21100f] dark:text-[#f2dfce] dark:hover:bg-[#321916]"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {step === 4 ? "Edit details" : "Back"}
          </Button>
        ) : (
          <div className="hidden sm:block">
            <p className="text-xs text-stone-400">Secure booking request</p>
            <p className="mt-1 text-xs font-medium text-stone-500 dark:text-stone-400">
              No payment required now
            </p>
          </div>
        )}

        {step < 4 ? (
          <Button
            type="button"
            onClick={goNext}
            className="h-12 rounded-xl bg-[#a80707] px-7 font-semibold text-white shadow-sm transition hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#351310] dark:hover:bg-[#e5a936]"
          >
            {step === 3 ? "Review request" : "Continue"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="h-12 rounded-xl bg-[#a80707] px-7 font-semibold text-white shadow-sm transition hover:bg-[#850606] disabled:opacity-60 dark:bg-[#f2b84b] dark:text-[#351310] dark:hover:bg-[#e5a936]"
          >
            {loading ? "Submitting request..." : "Submit booking request"}
            {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        )}
      </div>
    </div>
  );
}
