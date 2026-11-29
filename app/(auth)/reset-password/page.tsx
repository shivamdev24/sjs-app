// import ResetPasswordForm from "./ResetPasswordForm";

// export default async function ResetPasswordPage({
//   searchParams,
// }: {
//   searchParams: Promise<{ token?: string }>;
// }) {
//   const { token } = await searchParams;

//   return (
//     <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-12">
//       <div className="w-full space-y-6">
//         <div className="space-y-2">
//           <h1 className="text-3xl font-semibold tracking-tight">
//             Reset your password
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             Enter a new password for your account.
//           </p>
//         </div>

//         <ResetPasswordForm token={token ?? ""} />
//       </div>
//     </main>
//   );
// }

import { Suspense } from "react";
import ResetPasswordForm from "./ResetPasswordForm";

type Props = {
  searchParams: Promise<{
    token?: string;
  }>;
};

async function ResetPasswordContent({ searchParams }: Props) {
  const { token } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-12">
      <div className="w-full space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Reset your password
          </h1>

          <p className="text-sm text-muted-foreground">
            Enter a new password for your account.
          </p>
        </div>

        <ResetPasswordForm token={token ?? ""} />
      </div>
    </main>
  );
}

function ResetPasswordFallback() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-12">
      <div className="w-full animate-pulse space-y-6">
        <div className="h-8 w-64 rounded bg-muted" />
        <div className="h-4 w-80 rounded bg-muted" />
        <div className="h-48 rounded bg-muted" />
      </div>
    </main>
  );
}

export default function ResetPasswordPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<ResetPasswordFallback />}>
      <ResetPasswordContent searchParams={searchParams} />
    </Suspense>
  );
}
