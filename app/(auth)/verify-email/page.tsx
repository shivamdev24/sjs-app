import { Suspense } from "react";
import Link from "next/link";
import {
  verifyEmail,
  type VerifyEmailResult,
} from "@/services/email-verification.service";
import ResendVerificationForm from "./ResendVerificationForm";

type FailureReason =
  | Extract<VerifyEmailResult, { success: false }>["reason"]
  | "error";

type VerifyEmailPageProps = {
  searchParams: Promise<{
    token?: string | string[];
  }>;
};

const FAILURE_MESSAGES: Record<FailureReason, string> = {
  invalid: "This link is invalid or has already been used.",
  expired: "This link has expired. Request a new one below.",
  inactive: "This account is not active. Contact support for help.",
  error: "Something went wrong while verifying your email. Please try again.",
};

// Static shell. It reads no request data, so it can render immediately.
export default function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  return (
    <main className="mx-auto max-w-md p-8">
      <Suspense fallback={<p>Verifying your email…</p>}>
        <VerifyEmailOutcome searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

// Reads the request and performs verification. It runs inside Suspense.
async function VerifyEmailOutcome({ searchParams }: VerifyEmailPageProps) {
  const { token: rawToken } = await searchParams;
  const token = Array.isArray(rawToken) ? rawToken[0] : rawToken;

  if (!token) return <VerificationFailed reason="invalid" />;

  let result: VerifyEmailResult;
  try {
    result = await verifyEmail(token);
  } catch (error) {
    console.error("[VerifyEmail] Unexpected error:", error);
    return <VerificationFailed reason="error" />;
  }

  if (!result.success) return <VerificationFailed reason={result.reason} />;

  return (
    <>
      <h1 className="text-2xl font-semibold">Email verified</h1>
      <p className="mt-2">Your account is active. You can now log in.</p>

      <Link
        href="/login"
        className="mt-6 inline-block rounded-lg bg-black px-4 py-2 text-white"
      >
        Continue to login
      </Link>
    </>
  );
}

function VerificationFailed({ reason }: { reason: FailureReason }) {
  // Resending helps with expired or used links, not with inactive accounts.
  const canResend = reason === "invalid" || reason === "expired";

  return (
    <>
      <h1 className="text-2xl font-semibold">Verification failed</h1>
      <p className="mt-2">{FAILURE_MESSAGES[reason]}</p>

      {canResend && (
        <div className="mt-6">
          <ResendVerificationForm />
        </div>
      )}
    </>
  );
}
