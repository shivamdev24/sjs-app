// import Link from "next/link";
// import { SignupForm } from "@/components/auth/signup-form";

// export default function SignupPage() {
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
//             Create your account
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             Start your journey toward a meaningful connection.
//           </p>
//         </div>

//         <SignupForm />

//         <p className="text-center text-sm text-muted-foreground">
//           Already have an account?{" "}
//           <Link
//             href="/login"
//             className="font-medium text-primary underline-offset-4 hover:underline"
//           >
//             Sign in
//           </Link>
//         </p>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { SignupForm } from "@/components/auth/signup-form";
import { Sparkles } from "lucide-react";

export default function SignupPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#faf9f7] px-4 py-10 dark:bg-[#09090b]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-rose-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl space-y-8">
        {/* Brand */}
        <Link href="/" className="mx-auto flex w-fit items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-lg shadow-rose-500/20">
            <Sparkles className="h-5 w-5" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-foreground">
            SJS
          </span>
        </Link>

        {/* Heading */}
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Begin Your Journey
          </h1>

          <p className="mx-auto max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
            Create your account and discover meaningful connections,
            personalized services, and new possibilities.
          </p>
        </div>

        <SignupForm />

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} SJS. All rights reserved.
        </p>
      </div>
    </main>
  );
}
