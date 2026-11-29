// import LeadForm from "@/components/contact/lead-form";

// export default function ContactPage() {
//   return (
//     <main className="container mx-auto px-4 py-12">
//       <h1 className="mb-3 text-3xl font-bold">Contact Refinix Solutions</h1>

//       <p className="mb-8 text-muted-foreground">
//         Submit your enquiry and continue the conversation on WhatsApp.
//       </p>

//       <LeadForm />
//     </main>
//   );
// }

"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Clock,
  Globe,
  ArrowUpRight,
  CheckCircle2,
  CalendarDays,
  ShieldCheck,
  Headphones,
  ChevronRight,
} from "lucide-react";

import LeadForm from "@/components/contact/lead-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import ContactEnquiryForm from "@/components/contact/ContactEnquiryForm";

const CONTACT_PHONE = "+917017885425";
const CONTACT_EMAIL = "info@sanskarjyotish.com";

const contactOptions = [
  {
    title: "Call Us",
    description: "Speak with us directly about your requirements.",
    value: "+91 70178 85425",
    href: `tel:${CONTACT_PHONE}`,
    action: "Call now",
    icon: Phone,
    iconBg: "bg-[#fff0e3]",
    iconColor: "text-[#a94c18]",
    hoverBg: "group-hover:bg-[#8b1e1e]",
  },
  {
    title: "WhatsApp",
    description: "Discuss your questions and booking requirements.",
    value: "Chat with our team",
    href: `https://wa.me/${CONTACT_PHONE.replace("+", "")}`,
    action: "Start a chat",
    icon: MessageCircle,
    iconBg: "bg-[#eaf8ed]",
    iconColor: "text-[#238347]",
    hoverBg: "group-hover:bg-[#238347]",
  },
  {
    title: "Email Us",
    description: "Send detailed questions or general enquiries.",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    action: "Send an email",
    icon: Mail,
    iconBg: "bg-[#f0edff]",
    iconColor: "text-[#6550a6]",
    hoverBg: "group-hover:bg-[#6550a6]",
  },
];

const services = [
  { value: "relationships", label: "Marriage Astrology" },
  { value: "career", label: "Career & Job" },
  { value: "business", label: "Business Astrology" },
  { value: "family", label: "Child & Family" },
  { value: "education", label: "Education Astrology" },
  { value: "home-vastu", label: "House & Griha Pravesh" },
  { value: "wellbeing", label: "Health Astrology" },
  { value: "puja", label: "Puja & Rituals" },
  { value: "gemstone", label: "Gemstone Consultation" },
  { value: "muhurat", label: "Muhurat Consultation" },
  { value: "vastu", label: "Vastu Consultation" },
  { value: "personal", label: "Personal Consultation" },
  { value: "general", label: "General Enquiry" },
];

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  subject: "",
  message: "",
};

type ContactForm = typeof initialForm;

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (submitMessage) setSubmitMessage("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitMessage("");

    // Connect this handler to your contact API before enabling live submissions.
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Unable to submit your message.");
      }

      setSubmitMessage(
        "Your message has been submitted successfully. We will get back to you soon.",
      );
      setForm(initialForm);
    } catch {
      setSubmitMessage(
        "We could not send your message right now. Please call us or contact us on WhatsApp.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#FCFAF6] pb-16 font-sans text-[#302522]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-[#eadcc9]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(213,161,55,0.15),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(96,13,13,0.08),transparent_45%)]" />

          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(#600d0d 1px, transparent 1px), linear-gradient(90deg, #600d0d 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#d6a137]/10 blur-[100px]" />
          <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#8b1e1e]/10 blur-[110px]" />
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:px-12 lg:pt-28">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e7cba1] bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b4a20] shadow-sm backdrop-blur-md sm:text-xs">
              <Sparkles className="h-4 w-4" />
              We&apos;re Here to Help
            </div>

            <h1 className="font-serif text-4xl font-medium leading-[1.13] tracking-tight text-[#600d0d] sm:text-5xl md:text-6xl lg:text-7xl">
              Let&apos;s Begin a
              <span className="mt-2 block italic text-[#a56b2b]">
                Meaningful Conversation
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#6d625d] sm:text-base sm:leading-8 md:text-lg">
              Whether you have questions about Kundali, marriage compatibility,
              astrology consultations, or traditional pooja services, we are
              here to help you find the information you need.
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <a href="#contact-form">
                <Button className="h-12 w-full rounded-full bg-[#600d0d] px-7 text-sm font-semibold text-white shadow-lg shadow-[#600d0d]/15 transition-all hover:-translate-y-0.5 hover:bg-[#4a0a0a] sm:w-auto">
                  Send an Enquiry
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </a>

              <a
                href={`https://wa.me/${CONTACT_PHONE.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-full border-[#dfc8ac] bg-white/70 px-7 text-sm font-semibold text-[#600d0d] transition-all hover:border-[#600d0d] hover:bg-white sm:w-auto"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-[#766a62] sm:gap-x-9 sm:text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#a56b2b]" />
                Personalised assistance
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-[#d6a137] sm:block" />
              <span className="flex items-center gap-2">
                <Headphones className="h-4 w-4 text-[#a56b2b]" />
                Direct communication
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-[#d6a137] sm:block" />
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#a56b2b]" />
                Vedic traditions
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d6a137]/60 to-transparent" />
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="mb-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a56b2b]">
            Contact Information
          </p>
          <h2 className="font-serif text-3xl text-[#600d0d] sm:text-4xl">
            Connect With Us
          </h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-[#786c65]">
            Choose the most convenient way to reach our team. We&apos;re happy
            to help with service details, enquiries, and appointments.
          </p>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: CONTACT DETAILS */}
          <aside className="space-y-7 lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactOptions.map((item) => {
                const Icon = item.icon;

                return (
                  <Card
                    key={item.title}
                    className="group overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d7b98c] hover:shadow-lg hover:shadow-[#600d0d]/5"
                  >
                    <CardContent className="p-5 sm:p-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.iconBg} ${item.iconColor} transition-colors duration-300 ${item.hoverBg} group-hover:text-white`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-[#382823]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs leading-5 text-[#84776f] sm:text-sm">
                            {item.description}
                          </p>

                          <a
                            href={item.href}
                            target={
                              item.title === "WhatsApp" ? "_blank" : undefined
                            }
                            rel={
                              item.title === "WhatsApp"
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="mt-3 inline-flex max-w-full items-center gap-1.5 break-all text-sm font-semibold text-[#7d2020] transition-colors hover:text-[#b16d29]"
                          >
                            <span>{item.value}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* WORKING HOURS */}
            <Card className="overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-sm">
              <CardContent className="p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f8f0e4] text-[#96612a]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#382823]">
                      Working Hours
                    </h3>
                    <p className="mt-0.5 text-xs text-[#84776f]">
                      Plan your call or enquiry
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between gap-4 border-b border-dashed border-[#e9dfd3] pb-3 text-sm">
                    <span className="text-[#756861]">Monday – Saturday</span>
                    <span className="text-right font-semibold text-[#600d0d]">
                      9 AM – 8 PM
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-[#756861]">Sunday</span>
                    <span className="text-right font-semibold text-[#600d0d]">
                      10 AM – 4 PM
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-5 text-[#91847b]">
                  Please confirm availability for appointments and scheduled
                  services in advance.
                </p>
              </CardContent>
            </Card>

            {/* ADDRESS */}
            <Card className="overflow-hidden rounded-2xl border border-[#eadfce] bg-gradient-to-br from-[#fffdf9] to-[#f8eee0] shadow-sm">
              <CardContent className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#8b2020] shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#382823]">
                      Our Location
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#756861]">
                      Sanskar Jyotish Sagar
                      <br />
                      Vedic Peeth, Mathura
                      <br />
                      Uttar Pradesh, India
                    </p>

                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Vedic+Peeth+Sanskar+Jyotish+Sagar+Mathura"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#7d2020] transition-colors hover:text-[#a56b2b]"
                    >
                      Get directions
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* RIGHT: FORM */}
          {/* <div id="contact-form" className="scroll-mt-24 lg:col-span-7">
            <Card className="overflow-hidden rounded-[28px] p-2 border border-[#e8d9c5] bg-white shadow-xl shadow-[#4a0a0a]/[0.06] sm:rounded-[32px]">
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
                  Send Us a Message
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-6 text-white/75">
                  Tell us what you need help with. Share your details below and
                  we&apos;ll guide you on the next steps.
                </p>
              </div>

              <CardContent className="p-5 sm:p-8 lg:p-9">
                <form onSubmit={handleSubmit} className="space-y-6">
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
                        onChange={(e) =>
                          updateField("fullName", e.target.value)
                        }
                        required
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
                        className="h-12 rounded-xl border-[#e6dbce] bg-[#fdfbf8] px-4 text-sm placeholder:text-[#a99b90] focus-visible:border-[#a56b2b] focus-visible:ring-[#a56b2b]/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="service"
                        className="text-sm font-semibold text-[#43342e]"
                      >
                        Service Required{" "}
                        <span className="text-[#a32222]">*</span>
                      </Label>

                      <Select
                        value={form.service ?? ""}
                        onValueChange={(value) =>
                          updateField("service", value ?? "")
                        }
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
                            <SelectItem
                              key={service.value}
                              value={service.value}
                            >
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
                      <span className="text-[11px] text-[#a09489]">
                        Required
                      </span>
                    </div>

                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your question, preferred service, or booking requirements..."
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      required
                      minLength={10}
                      className="min-h-[145px] resize-y rounded-xl border-[#e6dbce] bg-[#fdfbf8] p-4 text-sm leading-6 placeholder:text-[#a99b90] focus-visible:border-[#a56b2b] focus-visible:ring-[#a56b2b]/20"
                    />
                  </div>

                  {submitMessage && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                        submitMessage.startsWith("Your message")
                          ? "border-green-200 bg-green-50 text-green-800"
                          : "border-red-200 bg-red-50 text-red-800"
                      }`}
                    >
                      {submitMessage.startsWith("Your message") ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                      ) : (
                        <Mail className="mt-0.5 h-5 w-5 shrink-0" />
                      )}
                      <p>{submitMessage}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-13 w-full rounded-xl bg-[#600d0d] text-sm font-semibold text-white shadow-lg shadow-[#600d0d]/15 transition-all hover:-translate-y-0.5 hover:bg-[#4a0a0a] hover:shadow-xl disabled:translate-y-0 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Sending your enquiry...
                      </>
                    ) : (
                      <>
                        Send Your Enquiry
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="flex items-start justify-center gap-2 text-center text-xs leading-5 text-[#91847b]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#a56b2b]" />
                    Your contact details are used to respond to your enquiry.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div> */}

          <div className="lg:col-span-7">
            <ContactEnquiryForm
              services={services}
              title="Talk to Our Experts"
              description="Have a question? Share your requirements and our team will help you."
            />
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:mt-20 sm:px-8 lg:px-12">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#500b0b] shadow-xl shadow-[#500b0b]/10 sm:rounded-[36px]">
          {/* Decorative background */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(214,161,55,0.19),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.05),transparent_45%)]" />
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/[0.08]" />
            <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-white/[0.08]" />
            <div className="absolute -bottom-24 left-[35%] h-64 w-64 rounded-full border border-white/[0.06]" />
          </div>

          <div className="grid items-center gap-9 p-6 sm:p-9 md:grid-cols-[1fr_auto] md:gap-12 md:p-12 lg:p-14">
            {/* Content */}
            <div className="max-w-xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e2bd7c]/30 bg-white/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f1cb89] sm:text-xs">
                <Sparkles className="h-4 w-4" />
                Stay Connected
              </div>

              <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
                Follow Our
                <span className="block italic text-[#f1cb89]">
                  Spiritual Journey
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                Explore astrology insights, Vedic wisdom, spiritual guidance,
                and updates from Sanskar Jyotish Sagar. Connect with us across
                our social platforms.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/60 sm:text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e2bd7c]" />
                  Vedic Insights
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e2bd7c]" />
                  Spiritual Updates
                </span>
              </div>
            </div>

            {/* Social links */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:w-[280px]">
              <a
                href="https://www.instagram.com/YOUR_INSTAGRAM/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram"
                className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#e2bd7c]/60 hover:bg-white/[0.12]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <FaInstagram size={23} />
                </span>
                <span className="text-sm font-semibold text-white">
                  Instagram
                </span>
              </a>

              <a
                href="https://www.facebook.com/YOUR_FACEBOOK/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook"
                className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#e2bd7c]/60 hover:bg-white/[0.12]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <FaSquareFacebook size={23} />
                </span>
                <span className="text-sm font-semibold text-white">
                  Facebook
                </span>
              </a>

              <a
                href="https://www.youtube.com/@YOUR_CHANNEL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit YouTube"
                className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#e2bd7c]/60 hover:bg-white/[0.12]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <FaYoutube size={23} />
                </span>
                <span className="text-sm font-semibold text-white">
                  YouTube
                </span>
              </a>

              <a
                href="https://wa.me/917018842425"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#e2bd7c]/60 hover:bg-white/[0.12]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <MessageCircle size={23} />
                </span>
                <span className="text-sm font-semibold text-white">
                  WhatsApp
                </span>
              </a>
            </div>
          </div>

          {/* Bottom accent */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#d6a137] to-transparent opacity-80" />
        </div>
      </section>

      {/* LOCATION / MAP */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:mt-20 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a56b2b]">
              <Globe className="h-4 w-4" />
              Visit Our Location
            </div>

            <h2 className="font-serif text-3xl text-[#600d0d] sm:text-4xl">
              Find Us in Mathura
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#786c65] sm:text-base">
              Looking to visit us in person? View our location and plan your
              journey to Mathura, Uttar Pradesh.
            </p>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Vedic+Peeth+Sanskar+Jyotish+Sagar+Mathura"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-[#dfc8ac] bg-white px-5 py-3 text-sm font-semibold text-[#600d0d] transition-colors hover:border-[#600d0d] hover:bg-[#fff8ee]"
          >
            Get Directions
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <Card className="overflow-hidden rounded-[26px] border border-[#e8d9c5] bg-white shadow-lg shadow-[#4a0a0a]/5 sm:rounded-[32px]">
          <div className="relative h-[300px] w-full bg-[#f0e8dc] sm:h-[400px] lg:h-[440px]">
            <iframe
              title="Map showing Mathura, Uttar Pradesh"
              src="https://www.google.com/maps?q=Vedic%20Peeth%20Sanskar%20Jyotish%20Sagar%20Mathura&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            />
          </div>

          <div className="flex flex-col gap-4 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0e3] text-[#8b2020]">
                <MapPin className="h-5 w-5" />
              </div>

              <div>
                <p className="font-semibold text-[#382823]">
                  Sanskar Jyotish Sagar
                </p>
                <p className="mt-1 text-sm text-[#84776f]">
                  Vedic Peeth, Mathura, Uttar Pradesh, India
                </p>
              </div>
            </div>

            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7d2020] transition-colors hover:text-[#a56b2b]"
            >
              <Phone className="h-4 w-4" />
              Contact us before visiting
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Card>
      </section>

      <LeadForm />

      {/* BOTTOM CTA */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:mt-20 sm:px-8 lg:px-12">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#600d0d] px-6 py-10 text-center text-white sm:rounded-[36px] sm:px-12 sm:py-14">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(214,161,55,0.22),transparent_40%),radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.06),transparent_40%)]" />

          <div className="absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-white/[0.08]" />
          <div className="absolute -right-2 -top-6 -z-10 h-36 w-36 rounded-full border border-white/[0.08]" />
          <div className="absolute -bottom-20 -left-12 -z-10 h-56 w-56 rounded-full border border-white/[0.08]" />

          <div className="mx-auto max-w-2xl">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#f4d7a0]">
              <CalendarDays className="h-5 w-5" />
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#f1cb89]">
              Let&apos;s Get Started
            </p>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
              Have a Question?
              <span className="mt-1 block italic text-[#f1cb89]">
                We&apos;re Here to Listen.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Reach out for information about our astrology services, pooja
              arrangements, or appointments. We&apos;ll help you understand the
              next steps.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#contact-form">
                <Button className="h-12 w-full rounded-full bg-[#f1cb89] px-7 font-semibold text-[#4a0a0a] hover:bg-[#ffdda1] sm:w-auto">
                  Send an Enquiry
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </a>

              <a href={`tel:${CONTACT_PHONE}`}>
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-full border-white/30 bg-white/5 px-7 font-semibold text-white hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
