"use client";

import { Reveal } from "./reveal";
import ContactEnquiryForm from "./contact/ContactEnquiryForm";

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

export default function ContactForm() {
  return (
    <section className="mx-auto max-w-7xl p-6">
      <Reveal direction="up" delay={0.4}>
        <ContactEnquiryForm
          services={services}
          title="Talk to Our Experts"
          description="Have a question? Share your requirements and our team will help you."
        />
      </Reveal>
    </section>
  );
}
