"use client";

import { useActionState, useEffect } from "react";
import { submitWhatsAppRequest } from "@/actions/Contact";
import type { ContactFormState } from "@/actions/Contact";

const initialState: ContactFormState = {};

export default function LeadForm() {
  const [state, action, pending] = useActionState(
    submitWhatsAppRequest,
    initialState,
  );
  useEffect(() => {
    if (state.whatsappUrl) {
      window.location.href = state.whatsappUrl;
    }
  }, [state.whatsappUrl]);

  return (
    <form action={action} className="mx-auto max-w-xl space-y-4">
      <input
        name="name"
        required
        placeholder="Your name"
        className="w-full rounded-md border p-3"
      />

      <input
        name="phone"
        required
        type="tel"
        placeholder="WhatsApp phone number"
        className="w-full rounded-md border p-3"
      />

      <input
        name="email"
        type="email"
        placeholder="Email (optional)"
        className="w-full rounded-md border p-3"
      />

      <select
        name="requestType"
        required
        defaultValue=""
        className="w-full rounded-md border p-3"
      >
        <option value="" disabled>
          Select a service
        </option>
        <option value="Website Development">Website Development</option>
        <option value="E-commerce Website">E-commerce Website</option>
        <option value="SEO">SEO</option>
        <option value="Digital Marketing">Digital Marketing</option>
        <option value="Other">Other</option>
      </select>

      <textarea
        name="message"
        required
        rows={5}
        placeholder="Tell us about your project"
        className="w-full rounded-md border p-3"
      />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-green-600 p-3 font-medium text-white disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Submit & Continue to WhatsApp"}
      </button>
    </form>
  );
}
