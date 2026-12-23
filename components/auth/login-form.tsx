// "use client";

// import { useActionState } from "react";
// import { useFormStatus } from "react-dom";
// import { loginAction } from "@/actions/auth";
// import { cn } from "@/lib/utils";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Field,
//   FieldDescription,
//   FieldGroup,
//   FieldLabel,
//   FieldSeparator,
// } from "@/components/ui/field";
// import { Input } from "@/components/ui/input";

// const initialState = {
//   ok: false,
//   message: "",
// };

// function SubmitButton() {
//   const { pending } = useFormStatus();

//   return (
//     <Button type="submit" className="w-full" disabled={pending}>
//       {pending ? "Signing in..." : "Sign in"}
//     </Button>
//   );
// }

// export function LoginForm({
//   className,
//   ...props
// }: React.ComponentProps<"div">) {
//   const [state, formAction] = useActionState(loginAction, initialState);

//   return (
//     <div className={cn("flex flex-col gap-6", className)} {...props}>
//       <Card className="overflow-hidden p-0">
//         <CardContent className="grid p-0 md:grid-cols-2">
//           <form action={formAction} className="p-6 md:p-8">
//             <FieldGroup>
//               <div className="flex flex-col items-center gap-2 text-center">
//                 <h1 className="text-2xl font-bold">Welcome back</h1>
//                 <p className="text-balance text-sm text-muted-foreground">
//                   Sign in to access your account and explore our platform.
//                 </p>
//               </div>

//               <Field>
//                 <FieldLabel htmlFor="email">Email address</FieldLabel>
//                 <Input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="you@example.com"
//                   autoComplete="email"
//                   required
//                 />
//               </Field>

//               <Field>
//                 <div className="flex items-center justify-between gap-2">
//                   <FieldLabel htmlFor="password">Password</FieldLabel>
//                   <a
//                     href="/forgot-password"
//                     className="text-sm underline-offset-4 hover:underline"
//                   >
//                     Forgot password?
//                   </a>
//                 </div>
//                 <Input
//                   id="password"
//                   name="password"
//                   type="password"
//                   placeholder="Enter your password"
//                   autoComplete="current-password"
//                   required
//                 />
//               </Field>

//               {state.message && (
//                 <p
//                   role={state.ok ? "status" : "alert"}
//                   className={`text-sm ${
//                     state.ok ? "text-green-600" : "text-destructive"
//                   }`}
//                 >
//                   {state.message}
//                 </p>
//               )}

//               <Field>
//                 <SubmitButton />
//               </Field>

//               <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
//                 New to our platform?
//               </FieldSeparator>

//               <FieldDescription className="text-center">
//                 Don&apos;t have an account?{" "}
//                 <a
//                   href="/signup"
//                   className="underline underline-offset-4 hover:text-primary"
//                 >
//                   Create an account
//                 </a>
//               </FieldDescription>
//             </FieldGroup>
//           </form>

//           <div className="relative hidden bg-muted md:block">
//             <img
//               src="/placeholder.svg"
//               alt="Welcome back to our platform"
//               className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
//             />
//             <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-8 text-white">
//               <h2 className="text-2xl font-bold">
//                 Everything you need, in one place.
//               </h2>
//               <p className="mt-2 text-sm text-white/80">
//                 Discover services, explore Kundali, and build meaningful
//                 matrimonial connections.
//               </p>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       <FieldDescription className="px-6 text-center">
//         By continuing, you agree to our{" "}
//         <a href="/terms" className="underline underline-offset-4">
//           Terms of Service
//         </a>{" "}
//         and{" "}
//         <a href="/privacy" className="underline underline-offset-4">
//           Privacy Policy
//         </a>
//         .
//       </FieldDescription>
//     </div>
//   );
// }

"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";

import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { loginAction } from "@/actions/auth";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const initialState = {
  ok: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="group h-12 w-full rounded-xl bg-brand-maroon font-semibold text-white shadow-lg shadow-brand-maroon/20 transition-all hover:bg-brand-maroon-dark hover:shadow-brand-maroon/30 disabled:opacity-60 dark:bg-brand-gold dark:text-[#250b0a] dark:hover:bg-brand-saffron"
    >
      {pending ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
          Signing in...
        </>
      ) : (
        <>
          Sign In
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </>
      )}
    </Button>
  );
}

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [state, formAction] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  console.log("Login form state:", state); // Debugging line

  return (
    <div className={cn("mx-auto w-full max-w-4xl", className)} {...props}>
      <Card className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl shadow-brand-maroon/5">
        <CardContent className="grid px-4 md:grid-cols-[1fr_0.85fr]">
          {/* Login form */}
          <form action={formAction} className="p-6 sm:p-9 lg:p-11">
            <FieldGroup className="gap-6">
              {/* Heading */}
              <div className="mb-2 space-y-2">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1.5 text-xs font-semibold text-brand-maroon dark:text-brand-gold">
                  <Sparkles className="h-3.5 w-3.5" />
                  WELCOME BACK
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-card-foreground sm:text-3xl">
                  Sign in to SJS
                </h2>

                <p className="text-sm leading-6 text-muted-foreground">
                  Access your account and continue exploring your personalized
                  SJS experience.
                </p>
              </div>

              {/* Email */}
              <Field>
                <FieldLabel htmlFor="email" className="font-semibold">
                  Email address
                </FieldLabel>

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="h-12 rounded-xl border-input bg-background pl-10 transition-all focus-visible:border-brand-gold focus-visible:ring-brand-gold/30"
                  />
                </div>
              </Field>

              {/* Password */}
              <Field>
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel htmlFor="password" className="font-semibold">
                    Password
                  </FieldLabel>

                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-brand-maroon underline-offset-4 hover:underline dark:text-brand-gold"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-12 rounded-xl border-input bg-background pl-10 pr-11 transition-all focus-visible:border-brand-gold focus-visible:ring-brand-gold/30"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-brand-maroon dark:hover:text-brand-gold"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </Field>

              {/* Server response */}
              {state.message && (
                <div
                  role={state.ok ? "status" : "alert"}
                  className={cn(
                    "flex items-start gap-2 rounded-xl border p-3 text-sm",
                    state.ok
                      ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400"
                      : "border-destructive/20 bg-destructive/5 text-destructive",
                  )}
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>{state.message}</p>
                </div>
              )}

              {/* Submit */}
              <Field className="pt-1">
                <SubmitButton />
              </Field>

              {/* Signup */}
              <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
                New to Astra?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-brand-maroon underline-offset-4 hover:underline dark:text-brand-gold"
                >
                  Create an account
                </Link>
              </div>
            </FieldGroup>
          </form>

          {/* Visual panel */}
          <div className="relative hidden rounded-lg min-h-[580px] overflow-hidden bg-brand-maroon md:block">
            <img
              src="https://images.unsplash.com/photo-1652377755407-9b1cc4d48091?q=80&w=1971&auto=format&fit=crop"
              alt="Welcome to Astra"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#250b0a]/95 via-[#74100d]/40 to-[#74100d]/10" />

            {/* Top label */}
            <div className="absolute inset-x-0 top-0 p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-[#250b0a]/40 px-3 py-1.5 text-xs font-medium text-brand-cream backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
                Your journey continues
              </div>
            </div>

            {/* Bottom content */}
            <div className="absolute inset-x-0 bottom-0 p-8 text-white lg:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-gold/40 bg-brand-gold/15 backdrop-blur-md">
                <Sparkles className="h-6 w-6 text-brand-gold" />
              </div>

              <h3 className="max-w-sm text-3xl font-bold leading-tight lg:text-4xl">
                Everything you need,
                <br />
                all in one place.
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
                Explore astrology, discover personalized services, and build
                meaningful matrimonial connections.
              </p>

              <div className="mt-8 space-y-3 border-t border-white/20 pt-6">
                {[
                  "Personalized astrology experiences",
                  "Meaningful matrimonial connections",
                  "Trusted services in one place",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-brand-gold" />
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legal */}
      <FieldDescription className="mt-6 px-4 text-center text-xs leading-6">
        By continuing, you agree to our{" "}
        <Link
          href="/terms-of-service"
          className="font-medium text-brand-maroon underline underline-offset-4 hover:text-brand-gold dark:text-brand-gold"
        >
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy-policy"
          className="font-medium text-brand-maroon underline underline-offset-4 hover:text-brand-gold dark:text-brand-gold"
        >
          Privacy Policy
        </Link>
        .
      </FieldDescription>
    </div>
  );
}
