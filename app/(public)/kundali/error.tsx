"use client";

export default function KundaliError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl p-8 text-center">
      <p className="text-red-700">Something went wrong: {error.message}</p>
      <button onClick={reset} className="mt-4 underline">
        Try again
      </button>
    </div>
  );
}
