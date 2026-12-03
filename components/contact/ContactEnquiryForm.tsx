"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Send,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ServiceOption = {
  value: string;
  label: string;
};

type ContactEnquiryFormProps = {
  services: ServiceOption[];
  whatsappNumber?: string;
  title?: string;
  description?: string;
};

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  subject: string;
  message: string;
};

type SubmitAction = "enquiry" | "whatsapp";

const initialForm: FormState = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  subject: "",
  message: "",
};

export default function ContactEnquiryForm({
  services,
  whatsappNumber = "919412190210",
  title = "Send Us a Message",
  description = "Tell us what you need help with. Share your details below and we'll guide you on the next steps.",
}: ContactEnquiryFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const submitter = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null;

    const action = submitter?.value as SubmitAction | undefined;

    if (action !== "enquiry" && action !== "whatsapp") return;

    // Open the WhatsApp tab synchronously to avoid popup blocking.
    const whatsappWindow =
      action === "whatsapp" ? window.open("about:blank", "_blank") : null;

    setIsSubmitting(true);
    setSubmitMessage("");
    setSubmitSuccess(false);

    try {
      const payload = {
        name: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        requestType: form.service,
        subject: form.subject.trim(),
        message: form.message.trim(),
      };

      const endpoint =
        action === "enquiry"
          ? "/api/v1/enquiries/contact"
          : "/api/v1/enquiries/whatsapp";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      console.log(`Enquiry submission response for ${action}:`, response);

      const result = await response.json();

      console.log("Enquiry submission result:", result);

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your request.");
      }

      if (action === "whatsapp") {
        const selectedService =
          services.find((item) => item.value === form.service)?.label ||
          form.service;

        const whatsappMessage = [
          "Hello, I would like to enquire about your services.",
          "",
          `Name: ${form.fullName}`,
          `Phone: ${form.phone}`,
          `Email: ${form.email || "Not provided"}`,
          `Service: ${selectedService}`,
          `Subject: ${form.subject || "Not provided"}`,
          "",
          `Message: ${form.message}`,
        ].join("\n");

        const whatsappUrl = `https://wa.me/${whatsappNumber.replace(
          /\D/g,
          "",
        )}?text=${encodeURIComponent(whatsappMessage)}`;

        if (whatsappWindow) {
          whatsappWindow.location.href = whatsappUrl;
        } else {
          window.location.href = whatsappUrl;
        }

        setSubmitMessage(
          "Your details have been saved. Continue your conversation on WhatsApp.",
        );
      } else {
        setSubmitMessage(
          "Your enquiry has been sent successfully. We will contact you soon.",
        );
        setForm(initialForm);
      }

      setSubmitSuccess(true);
    } catch (error) {
      whatsappWindow?.close();

      setSubmitSuccess(false);
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact-form" className="scroll-mt-24  w-full ">
      <Card className="w-full min-w-0 overflow-hidden rounded-[28px] border border-[#e8d9c5] bg-white p-2 shadow-xl shadow-[#4a0a0a]/[0.06] sm:rounded-[32px]">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#600d0d] via-[#741616] to-[#3d0909] px-6 py-8 text-white sm:px-9 sm:py-10">
          <div className="absolute -right-12 -top-16 -z-10 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-6 -z-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="absolute bottom-0 right-12 -z-10 h-28 w-28 rounded-full bg-[#d6a137]/10 blur-2xl" />

          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#f4d7a0] backdrop-blur">
            <Mail className="h-5 w-5" />
          </div>

          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#f1cb89] sm:text-xs">
            We&apos;d Love to Hear From You
          </p>

          <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
            {title}
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-6 text-white/75">
            {description}
          </p>
        </div>

        <CardContent className="p-5 w-full sm:p-8 lg:p-9">
          <form onSubmit={handleSubmit} className="space-y-6 w-full">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label
                  htmlFor="fullName"
                  className="text-sm font-semibold text-[#43342e]"
                >
                  Full Name <span className="text-[#a32222]">*</span>
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  required
                  maxLength={100}
                  className="h-12 rounded-xl border-[#e6dbce] bg-[#fdfbf8] px-4 text-sm placeholder:text-[#a99b90] focus-visible:border-[#a56b2b] focus-visible:ring-[#a56b2b]/20"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="phone"
                  className="text-sm font-semibold text-[#43342e]"
                >
                  Phone Number <span className="text-[#a32222]">*</span>
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  required
                  maxLength={20}
                  className="h-12 rounded-xl border-[#e6dbce] bg-[#fdfbf8] px-4 text-sm placeholder:text-[#a99b90] focus-visible:border-[#a56b2b] focus-visible:ring-[#a56b2b]/20"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-semibold text-[#43342e]"
                >
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  maxLength={150}
                  className="h-12 rounded-xl border-[#e6dbce] bg-[#fdfbf8] px-4 text-sm placeholder:text-[#a99b90] focus-visible:border-[#a56b2b] focus-visible:ring-[#a56b2b]/20"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="service"
                  className="text-sm font-semibold text-[#43342e]"
                >
                  Service Required <span className="text-[#a32222]">*</span>
                </Label>

                <Select
                  value={form.service}
                  onValueChange={(value) => {
                    if (value !== null) {
                      updateField("service", value);
                    }
                  }}
                  required
                >
                  <SelectTrigger
                    id="service"
                    className="h-12 rounded-xl border-[#e6dbce] bg-[#fdfbf8] px-4 text-sm text-[#43342e] focus:ring-[#a56b2b]/20"
                  >
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>

                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.value} value={service.value}>
                        {service.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="subject"
                className="text-sm font-semibold text-[#43342e]"
              >
                Subject
              </Label>
              <Input
                id="subject"
                name="subject"
                placeholder="Briefly describe your enquiry"
                value={form.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                maxLength={150}
                className="h-12 rounded-xl border-[#e6dbce] bg-[#fdfbf8] px-4 text-sm placeholder:text-[#a99b90] focus-visible:border-[#a56b2b] focus-visible:ring-[#a56b2b]/20"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <Label
                  htmlFor="message"
                  className="text-sm font-semibold text-[#43342e]"
                >
                  Your Message <span className="text-[#a32222]">*</span>
                </Label>
                <span className="text-[11px] text-[#a09489]">Required</span>
              </div>

              <Textarea
                id="message"
                name="message"
                placeholder="Tell us about your question, preferred service, or booking requirements..."
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                required
                minLength={10}
                maxLength={3000}
                className="min-h-[145px] resize-y rounded-xl border-[#e6dbce] bg-[#fdfbf8] p-4 text-sm leading-6 placeholder:text-[#a99b90] focus-visible:border-[#a56b2b] focus-visible:ring-[#a56b2b]/20"
              />
            </div>

            {submitMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                  submitSuccess
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {submitSuccess ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                ) : (
                  <Mail className="mt-0.5 h-5 w-5 shrink-0" />
                )}
                <p>{submitMessage}</p>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                type="submit"
                name="action"
                value="enquiry"
                disabled={isSubmitting}
                className="h-13 w-full rounded-xl bg-[#600d0d] text-sm font-semibold text-white shadow-lg shadow-[#600d0d]/15 transition-all hover:-translate-y-0.5 hover:bg-[#4a0a0a] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Processing...
                  </>
                ) : (
                  <>
                    Send Your Enquiry
                    <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>

              <Button
                type="submit"
                name="action"
                value="whatsapp"
                disabled={isSubmitting}
                className="h-13 w-full rounded-xl bg-[#16864a] text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition-all hover:-translate-y-0.5 hover:bg-[#116c3b] disabled:opacity-60"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Send via WhatsApp
              </Button>
            </div>

            <p className="flex items-start justify-center gap-2 text-center text-xs leading-5 text-[#91847b]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#a56b2b]" />
              Your contact details are used to respond to your enquiry.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
