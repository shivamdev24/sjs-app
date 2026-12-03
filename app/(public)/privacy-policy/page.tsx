import LegalPage from "@/components/legal/LegalPage";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains how Refinix Solutions collects, uses, stores, and protects information when you visit our website, use our services, or make a purchase."
      lastUpdated="December 3, 2026"
      sections={[
        {
          heading: "Introduction",
          paragraphs: [
            'Refinix Solutions ("we", "our", or "us") respects your privacy and is committed to handling your personal information responsibly. This Privacy Policy applies to information collected through our website, online store, and services.',
            "By using our website or services, you acknowledge that your information may be handled as described in this policy.",
          ],
        },
        {
          heading: "Information We Collect",
          paragraphs: [
            "Depending on how you interact with our website, we may collect the following categories of information:",
          ],
          bullets: [
            "Personal details such as your name, email address, phone number, and billing or delivery address.",
            "Account information such as your username, login credentials, and account preferences.",
            "Order and transaction information, including purchased products or services, order history, payment status, and transaction references.",
            "Information you submit through contact forms, support requests, reviews, or other communications.",
            "Technical information such as IP address, browser type, device information, pages visited, and website usage data.",
          ],
        },
        {
          heading: "How We Use Your Information",
          paragraphs: [
            "We use collected information for legitimate business and service-related purposes, including:",
          ],
          bullets: [
            "Creating and managing customer accounts.",
            "Processing orders, payments, bookings, and service requests.",
            "Providing order updates, invoices, delivery information, and customer support.",
            "Improving our website, products, services, and user experience.",
            "Communicating important service announcements and responding to enquiries.",
            "Preventing fraud, maintaining security, and complying with applicable legal obligations.",
          ],
        },
        {
          heading: "Payments and Payment Security",
          paragraphs: [
            "Payments made through our website may be processed by third-party payment gateway providers. Payment information is handled by the relevant payment provider according to its own privacy and security practices.",
            "We may receive transaction-related information such as payment status, transaction identifiers, and payment method details. We do not intend to store complete card numbers, CVV numbers, or other sensitive card authentication data on our own servers.",
          ],
        },
        {
          heading: "Cookies and Similar Technologies",
          paragraphs: [
            "Our website may use cookies and similar technologies to maintain sessions, remember preferences, understand website usage, and improve functionality.",
            "You can manage cookies through your browser settings. Disabling certain cookies may affect some website features or functionality.",
          ],
        },
        {
          heading: "Sharing of Information",
          paragraphs: [
            "We do not sell your personal information. We may share relevant information only when necessary for operating our business and providing our services, including with:",
          ],
          bullets: [
            "Payment gateway providers to process transactions.",
            "Delivery and logistics partners to fulfil eligible physical orders.",
            "Technology, hosting, analytics, and communication service providers that support our website and operations.",
            "Professional advisers, regulators, law enforcement agencies, or other parties where disclosure is required or permitted by applicable law.",
          ],
        },
        {
          heading: "Data Storage and Security",
          paragraphs: [
            "We use reasonable technical and organisational measures intended to protect personal information against unauthorised access, alteration, disclosure, or destruction.",
            "No method of electronic transmission or storage is completely secure. While we work to protect your information, we cannot guarantee absolute security.",
            "We retain information for as long as reasonably necessary for the purposes described in this policy, including fulfilling transactions, maintaining records, resolving disputes, and meeting legal requirements.",
          ],
        },
        {
          heading: "Your Privacy Rights",
          paragraphs: [
            "Subject to applicable law, you may request access to, correction of, or deletion of certain personal information held by us. You may also raise concerns about how your information is being used.",
            "To make a privacy-related request, contact us using the details provided below. We may need to verify your identity before processing certain requests.",
          ],
        },
        {
          heading: "Third-Party Websites",
          paragraphs: [
            "Our website may contain links to third-party websites or services. Those websites operate independently and have their own privacy policies. We are not responsible for their content, security, or data-handling practices.",
          ],
        },
        {
          heading: "Children's Privacy",
          paragraphs: [
            "Our website and services are not intentionally designed to collect personal information from children without appropriate authorisation. If you believe a child has provided personal information to us inappropriately, please contact us so that we can review the matter.",
          ],
        },
        {
          heading: "Changes to This Policy",
          paragraphs: [
            "We may update this Privacy Policy from time to time to reflect changes in our services, business practices, or applicable laws. Updated versions will be published on this page with a revised last-updated date.",
          ],
        },
        {
          heading: "Contact Us",
          paragraphs: [
            "For questions, requests, or concerns relating to this Privacy Policy, contact Refinix Solutions:",
          ],
          bullets: [
            "Email: info@sjs.in",
            "Phone / WhatsApp: +91 7017885425",
            "Website: www.sjs.in",
          ],
        },
      ]}
    />
  );
}
