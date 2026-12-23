// "use client";

// import { useActionState } from "react";
// import { resendVerificationAction } from "@/actions/auth";
// import { initialResendVerificationState } from "@/lib/validation/auth";

// export default function ResendVerificationForm({
//   searchParams,
// }: {
//   searchParams: { email?: string };
// }) {
//   const initialEmail = searchParams.email || "";

//   console.log("Initial email for resend verification:", initialEmail); // Debugging line
//   const [state, formAction, pending] = useActionState(
//     resendVerificationAction,
//     initialResendVerificationState,
//   );

//   return (
//     <form action={formAction} className="mt-6 space-y-3">
//       <h2 className="text-lg font-semibold">Resend verification email</h2>

//       <label htmlFor="resend-email" className="block text-sm">
//         Email address
//       </label>

//       <input
//         id="resend-email"
//         name="email"
//         type="email"
//         autoComplete="email"
//         value={initialEmail}
//         required
//         className="w-full rounded-lg border px-3 py-2"
//         placeholder="you@example.com"
//       />

//       <button
//         type="submit"
//         disabled={pending}
//         className="w-full rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
//       >
//         {pending ? "Sending..." : "Resend verification email"}
//       </button>

//       {state.message && (
//         <p aria-live="polite" className="text-sm text-gray-600">
//           {state.message}
//         </p>
//       )}
//     </form>
//   );
// }

"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { resendVerificationAction } from "@/actions/auth";
import { initialResendVerificationState } from "@/lib/validation/auth";

export default function ResendVerificationForm() {
  // Reads ?email=... from the current URL. The verify page renders this inside
  // its Suspense boundary, which useSearchParams requires during prerendering.
  const searchParams = useSearchParams();
  const defaultEmail = searchParams.get("email") ?? "";

  const [state, formAction, pending] = useActionState(
    resendVerificationAction,
    initialResendVerificationState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-3">
      <h2 className="text-lg font-semibold">Resend verification email</h2>

      <label htmlFor="resend-email" className="block text-sm">
        Email address
      </label>

      <input
        id="resend-email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={defaultEmail}
        required
        className="w-full rounded-lg border px-3 py-2"
        placeholder="you@example.com"
      />

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Sending..." : "Resend verification email"}
      </button>

      {state.message && (
        <p
          aria-live="polite"
          className={
            state.ok ? "text-sm text-green-700" : "text-sm text-red-700"
          }
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
