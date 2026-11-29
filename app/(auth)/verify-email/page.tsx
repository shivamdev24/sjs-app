import Link from "next/link";
import { verifyEmail } from "@/services/email-verification.service";
import ResendVerificationForm from "./ResendVerificationForm";

type VerifyEmailPageProps = {
  searchParams: Promise<{
    token?: string | string[];
  }>;
};

export default async function VerifyEmailPage() {
  return (
    <main className="mx-auto max-w-md p-8">
      <ResendVerificationForm />

      <Link
        href="/auth/login"
        className="mt-6 inline-block rounded-lg bg-black px-4 py-2 text-white"
      >
        Continue to login
      </Link>
    </main>
  );
}
