import LegalPage from "@/components/legal/LegalPage";

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      description="Please review our refund and cancellation guidelines before placing an order or purchasing a service from Refinix Solutions."
      lastUpdated="December 3, 2026"
      sections={[
        {
          heading: "Overview",
          paragraphs: [
            "At Refinix Solutions, we aim to provide a reliable purchasing and service experience. This Refund Policy explains how cancellation, refund, replacement, and order-related requests are handled.",
            "Refund eligibility may depend on the type of product or service purchased, its delivery or fulfilment status, and the specific conditions displayed at the time of purchase.",
          ],
        },
        {
          heading: "Physical Products",
          paragraphs: [
            "For physical products, please inspect your order after delivery. If you receive an incorrect, damaged, or defective product, contact our support team with your order details and relevant photographs or other supporting information.",
            "Requests will be reviewed based on the product listing, order details, the condition of the item, and applicable consumer protection requirements.",
          ],
          bullets: [
            "Products should be returned in their original condition and packaging where a return is approved.",
            "Products damaged through misuse, mishandling, or unauthorised modification may not qualify for a return or refund, subject to applicable law.",
            "Certain products may have specific return or replacement conditions stated on their product pages.",
          ],
        },
        {
          heading: "Digital Products and Reports",
          paragraphs: [
            "Digital products, downloadable files, reports, and other electronically delivered items may be treated differently from physical products.",
            "Once a digital product or report has been generated, delivered, accessed, or made available for download, cancellation or refund eligibility may be limited, except where required by applicable law or where a refund is approved under the applicable purchase conditions.",
            "If you experience a technical issue, incorrect delivery, or a problem accessing a purchased digital item, contact us so that we can investigate and assist.",
          ],
        },
        {
          heading: "Services and Bookings",
          paragraphs: [
            "Service purchases and bookings may involve preparation, scheduling, consultation time, or work performed specifically for the customer.",
            "Cancellation and refund eligibility for a service will depend on the service description, the cancellation conditions communicated during purchase, and the stage of fulfilment.",
            "Where work has already started or a service has been completed, a refund may not be available unless the applicable terms or law provide otherwise.",
          ],
        },
        {
          heading: "Order Cancellation",
          paragraphs: [
            "If you wish to cancel an order, contact us as soon as possible and include your order number.",
            "A cancellation request may not be possible once an order has been dispatched, a digital item has been delivered, or a service has entered fulfilment. We will review each request according to its status and applicable purchase conditions.",
          ],
        },

        {
          heading: "How to Request a Refund",
          paragraphs: [
            "To submit a refund, return, replacement, or cancellation request, contact our support team using one of the following channels:",
            "Please include your order or transaction ID, registered email address or phone number, the reason for your request, and supporting photographs or documents where relevant.",
            "Our team may request additional information to verify and evaluate your request.",
          ],
          bullets: ["Email: info@sjs.in", "Phone / WhatsApp: +91 7017885425"],
        },

        {
          heading: "Refund Review and Processing",
          paragraphs: [
            "Every request is reviewed against the relevant product or service conditions, order status, available evidence, and applicable law.",
            "If a refund is approved, it will generally be initiated through the original payment method or another suitable method agreed upon with the customer.",
            "The time taken for the refunded amount to appear in your account may depend on the payment gateway, bank, card issuer, or financial institution. We cannot control processing times after a refund has been initiated by the relevant provider.",
          ],
        },
        {
          heading: "Non-Refundable Situations",
          paragraphs: [
            "Subject to applicable law and the specific terms of your purchase, a refund may not be available in situations such as:",
          ],
          bullets: [
            "A digital item or report has already been generated and delivered in accordance with the purchase description.",
            "A service has been completed or the agreed work has already been provided.",
            "A customer changes their mind after fulfilment has begun and the purchase conditions do not permit cancellation.",
            "A product has been damaged due to misuse or mishandling after delivery.",
          ],
        },
        {
          heading: "Failed or Duplicate Payments",
          paragraphs: [
            "If your payment was deducted but your order was not confirmed, please contact us with the transaction reference and relevant payment details.",
            "If we verify a duplicate or unsuccessful transaction for which an amount was captured, we will review the transaction and take appropriate steps to resolve it. Any reversal or refund will be subject to payment provider and banking processes.",
          ],
        },
        {
          heading: "Policy Changes",
          paragraphs: [
            "We may update this Refund Policy when our products, services, or business processes change. The version published on this page will apply subject to the terms communicated at the time of purchase and applicable law.",
          ],
        },
        {
          heading: "Contact Support",
          paragraphs: [
            "For refund, cancellation, return, or replacement enquiries, contact Refinix Solutions:",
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
