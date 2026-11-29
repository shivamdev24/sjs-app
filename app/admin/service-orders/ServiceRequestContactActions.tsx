import { MessageCircle, Phone } from "lucide-react";

type Props = {
  name: string;
  phone: string;
  serviceName: string;
};

export default function ServiceRequestContactActions({
  name,
  phone,
  serviceName,
}: Props) {
  const cleanPhone = phone.replace(/\D/g, "");

  const message =
    `Namaste ${name} ji,\n\n` +
    `We received your booking request for ${serviceName}.\n\n` +
    `We would like to discuss your requirements and confirm the service arrangements and final pricing.\n\n` +
    `Please let us know a convenient time to connect.\n\n` +
    `Thank you,\nSanskar Jyotish Sagar`;

  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="flex items-center gap-2">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contact ${name} on WhatsApp`}
        title="WhatsApp"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-green-200 bg-green-50 text-green-700 transition hover:bg-green-100"
      >
        <MessageCircle className="h-4 w-4" />
      </a>

      <a
        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
        aria-label={`Call ${name}`}
        title="Call"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700 transition hover:bg-blue-100"
      >
        <Phone className="h-4 w-4" />
      </a>
    </div>
  );
}
