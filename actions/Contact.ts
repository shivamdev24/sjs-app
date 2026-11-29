"use server";

import prisma from "@/lib/prisma";
import { getWhatsAppUrl, normalizePhone } from "@/lib/whatsapp-requests";

export type ContactFormState = {
  error?: string;
  whatsappUrl?: string;
};

const ALLOWED_REQUEST_TYPES: readonly string[] = [
  "Website Development",
  "E-commerce Website",
  "SEO",
  "Digital Marketing",
  "Other",
];

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitWhatsAppRequest(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const businessPhone = process.env.WHATSAPP_BUSINESS_PHONE;
  if (!businessPhone) {
    console.error("WHATSAPP_BUSINESS_PHONE is not set");
    return {
      error: "Enquiries are temporarily unavailable. Please try again later.",
    };
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = normalizePhone(String(formData.get("phone") ?? ""));
  const email = String(formData.get("email") ?? "").trim();
  const requestType = String(formData.get("requestType") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !phone || !requestType || !message) {
    return { error: "Please fill in all required fields." };
  }

  if (!ALLOWED_REQUEST_TYPES.includes(requestType)) {
    return { error: "Please select a valid service." };
  }

  if (name.length > MAX_NAME_LENGTH || message.length > MAX_MESSAGE_LENGTH) {
    return { error: "Your name or message is too long." };
  }

  if (phone.length < 10 || phone.length > 15) {
    return { error: "Please enter a valid phone number." };
  }

  if (
    email &&
    (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email))
  ) {
    return { error: "Please enter a valid email address." };
  }

  try {
    await prisma.whatsAppRequest.create({
      data: {
        name,
        phone,
        email: email || null,
        requestType,
        message,
        source: "WEBSITE",
      },
    });

    const whatsappMessage = [
      "Hi Refinix Solutions!",
      `I'm ${name}.`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "",
      `Service: ${requestType}`,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    return {
      whatsappUrl: getWhatsAppUrl(businessPhone, whatsappMessage),
    };
  } catch (error) {
    console.error("WhatsApp request creation failed:", error);
    return { error: "Unable to submit your enquiry. Please try again." };
  }
}
