import LegalPage from "@/components/legal/LegalPage";

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="These terms govern your access to and use of the Refinix Solutions website, online store, products, and services. Please read them carefully before using our website."
      lastUpdated="December 3, 2026"
      sections={[
        {
          heading: "Acceptance of Terms",
          paragraphs: [
            'These Terms of Service ("Terms") apply to your access to and use of the Refinix Solutions website, products, and services.',
            "By accessing our website, creating an account, placing an order, or using our services, you agree to these Terms and any additional conditions presented during a purchase or booking.",
            "If you do not agree with these Terms, please discontinue use of the relevant website or service.",
          ],
        },
        {
          heading: "About Our Services",
          paragraphs: [
            "Refinix Solutions provides digital products, online services, website-related offerings, and other products or services made available through its website.",
            "The availability, features, pricing, specifications, and fulfilment conditions of individual products or services will be described on the relevant product or service pages or during checkout.",
            "We may modify, suspend, discontinue, or update any part of our website or offerings where reasonably necessary.",
          ],
        },
        {
          heading: "Eligibility and User Accounts",
          paragraphs: [
            "You must provide accurate and complete information when creating an account, placing an order, or submitting a service request.",
            "You are responsible for maintaining the confidentiality of your login credentials and for activities carried out through your account.",
            "You agree to notify us promptly if you become aware of unauthorised access to your account or any suspected security issue.",
            "We may restrict or suspend access to an account if we reasonably believe that it is being used fraudulently, unlawfully, or in violation of these Terms.",
          ],
        },
        {
          heading: "Orders and Purchases",
          paragraphs: [
            "When placing an order, you agree to provide accurate contact, billing, and delivery information where applicable.",
            "An order request is subject to availability, successful payment where required, and acceptance by Refinix Solutions. An order confirmation does not override any applicable product-specific conditions.",
            "We reserve the right to refuse, cancel, or limit an order where there is a legitimate reason, including suspected fraud, pricing or listing errors, stock unavailability, or an inability to fulfil the order.",
            "If an order is cancelled after payment has been received, any eligible refund will be handled in accordance with our Refund Policy and applicable law.",
          ],
        },
        {
          heading: "Pricing and Payments",
          paragraphs: [
            "Prices, applicable charges, and payment conditions are displayed during the purchase process. Prices may change from time to time, but changes will not ordinarily alter an order that has already been accepted.",
            "Payments may be processed through third-party payment gateway providers. Your use of those payment services may also be subject to the provider's own terms and policies.",
            "You agree to use a valid and authorised payment method when completing a transaction.",
            "We are not responsible for delays caused by banks, payment gateways, card issuers, or other third-party financial institutions.",
          ],
        },
        {
          heading: "Shipping and Delivery",
          paragraphs: [
            "Where physical products are offered, delivery estimates, shipping charges, and applicable delivery conditions will be communicated during the purchase process or in the relevant product information.",
            "Delivery timelines are estimates and may be affected by logistics providers, location, weather, operational issues, or other circumstances beyond our reasonable control.",
            "Customers are responsible for providing accurate delivery details and ensuring that someone is available to receive the order where required.",
          ],
        },
        {
          heading: "Digital Products and Services",
          paragraphs: [
            "Digital products, reports, consultations, and other electronically delivered services may have specific requirements, delivery methods, and fulfilment timelines.",
            "You are responsible for providing accurate information necessary for us to fulfil a digital product or service.",
            "Unless expressly stated otherwise, digital content and services are provided for the individual customer's use and may not be redistributed, resold, or commercially exploited without our prior written permission.",
            "Any predictions, guidance, informational material, or similar content provided through a service is subject to the description and limitations communicated for that service. Such content should not be treated as a guarantee of a particular result.",
          ],
        },
        {
          heading: "Cancellations and Refunds",
          paragraphs: [
            "Cancellation, return, replacement, and refund requests are governed by our Refund Policy and any additional conditions displayed at the time of purchase.",
            "You should review the applicable product or service conditions before completing a transaction.",
          ],
          bullets: [
            "Read our Refund Policy at /refund-policy.",
            "Contact support promptly if you identify an issue with an order or payment.",
          ],
        },
        {
          heading: "Acceptable Use",
          paragraphs: [
            "You agree not to use our website or services in a way that is unlawful, harmful, deceptive, or disruptive.",
          ],
          bullets: [
            "Do not attempt to gain unauthorised access to our systems, accounts, or data.",
            "Do not interfere with website functionality, security, or infrastructure.",
            "Do not upload or transmit malicious code, harmful files, or fraudulent information.",
            "Do not misuse our website to harass others, distribute unlawful content, or violate another person's rights.",
            "Do not copy, reproduce, scrape, or exploit website content or services in a manner that violates applicable law or our rights.",
          ],
        },
        {
          heading: "Intellectual Property",
          paragraphs: [
            "Unless otherwise stated, the website design, branding, logos, text, graphics, software, original content, and other materials made available by Refinix Solutions are owned by or licensed to us.",
            "You may access and use website content for personal and lawful purposes in connection with our services.",
            "You may not reproduce, modify, distribute, publish, sell, or commercially exploit our protected materials without prior written permission, except where permitted by applicable law.",
          ],
        },
        {
          heading: "Third-Party Services and Links",
          paragraphs: [
            "Our website may integrate with or link to third-party services, including payment providers, delivery partners, and external websites.",
            "Those services are operated independently and may be subject to separate terms, privacy policies, and conditions. We are not responsible for third-party websites or services beyond our reasonable control.",
          ],
        },
        {
          heading: "Limitation of Liability",
          paragraphs: [
            "To the extent permitted by applicable law, Refinix Solutions will not be liable for indirect, incidental, special, or consequential losses arising from your use of the website or services.",
            "Nothing in these Terms excludes or limits any liability that cannot legally be excluded or limited under applicable law, including any rights available to consumers under applicable Indian law.",
            "We do not guarantee that the website will always be uninterrupted, error-free, or available without delay.",
          ],
        },
        {
          heading: "Indemnity",
          paragraphs: [
            "To the extent permitted by applicable law, you agree to be responsible for losses or claims arising directly from your unlawful use of our website, your violation of these Terms, or your infringement of another person's rights.",
          ],
        },
        {
          heading: "Suspension and Termination",
          paragraphs: [
            "We may suspend or restrict access to our website or services if necessary to protect our users, business, systems, or legal interests, or where these Terms have been violated.",
            "You may stop using our website and services at any time. Any obligations or rights that by their nature should continue after termination will remain subject to applicable law.",
          ],
        },
        {
          heading: "Changes to These Terms",
          paragraphs: [
            "We may revise these Terms from time to time. Updated Terms will be published on this page with a revised last-updated date.",
            "Your continued use of the website after updated Terms are published constitutes acceptance of those changes to the extent permitted by applicable law.",
          ],
        },
        {
          heading: "Governing Law and Disputes",
          paragraphs: [
            "These Terms are governed by the laws of India, subject to applicable consumer protection and other mandatory legal requirements.",
            "Any dispute relating to these Terms or our services will be handled by the appropriate courts or dispute-resolution forums having jurisdiction under applicable law.",
          ],
        },
        {
          heading: "Contact Information",
          paragraphs: [
            "If you have questions about these Terms or need assistance with our website, products, or services, contact Refinix Solutions:",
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
