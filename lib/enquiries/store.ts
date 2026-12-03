import prisma from "@/lib/prisma";

export type StoredEnquiry = {
  name: string;
  phone: string;
  email: string | null;
  requestType: string;
  subject: string;
  message: string;
  source: "contact" | "whatsapp";
  createdAt: string;
};

export async function saveEnquiry(enquiry: StoredEnquiry): Promise<void> {
  if (enquiry.source === "contact") {
    const saved = await prisma.contactMessage.create({
      data: {
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        requestType: enquiry.requestType,
        subject: enquiry.subject || null,
        message: enquiry.message,
        status: "NEW",
        source: "CONTACT_FORM",
      },
    });

    console.log("CONTACT ENQUIRY SAVED:", saved.id);
    return;
  }

  const saved = await prisma.whatsAppRequest.create({
    data: {
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      requestType: enquiry.requestType,
      subject: enquiry.subject || null,
      message: enquiry.message,
      status: "PENDING",
    },
  });

  console.log("WHATSAPP REQUEST SAVED:", saved.id);
}
