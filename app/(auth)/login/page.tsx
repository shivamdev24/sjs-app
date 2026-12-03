// import Link from "next/link";
// import { LoginForm } from "@/components/auth/login-form";

// export default function LoginPage() {
//   return (
//     <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
//       <div className="w-full max-w-5xl space-y-6">
//         <Link
//           href="/"
//           className="block text-center text-2xl font-bold tracking-tight"
//         >
//           Astra Matrimony
//         </Link>

//         <div className="space-y-2 text-center">
//           <h1 className="text-3xl font-semibold tracking-tight">
//             Welcome back
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             Sign in to continue your journey.
//           </p>
//         </div>

//         <LoginForm />

//         <p className="text-center text-sm text-muted-foreground">
//           Don&apos;t have an account?{" "}
//           <Link
//             href="/signup"
//             className="font-medium text-primary underline-offset-4 hover:underline"
//           >
//             Create account
//           </Link>
//         </p>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";
import { Sparkles } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-brand-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-brand-maroon/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl space-y-8">
        {/* Brand */}
        <Link href="/" className="mx-auto flex w-fit items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-maroon text-white shadow-lg shadow-brand-maroon/20">
            <Sparkles className="h-5 w-5" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-foreground">
            SJS{" "}
            {/* <span className="text-brand-maroon dark:text-brand-gold">
              Matrimony
            </span> */}
          </span>
        </Link>

        {/* Heading */}
        <div className="space-y-2 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-semibold text-brand-maroon dark:text-brand-gold">
            <Sparkles className="h-3.5 w-3.5" />
            YOUR JOURNEY CONTINUES
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome Back
          </h1>

          <p className="text-sm text-muted-foreground sm:text-base">
            Sign in to continue your journey with SJS.
          </p>
        </div>

        <LoginForm />

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} SJS . All rights reserved.
        </p>
      </div>
    </main>
  );
}
