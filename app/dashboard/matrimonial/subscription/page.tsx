// import Link from "next/link";
// import { redirect } from "next/navigation";
// import { ArrowLeft, CheckCircle2, Crown } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { SubscribeButton } from "./SubscribeButton";

// export const metadata = {
//   title: "Matrimonial Subscription",
// };

// const PERKS = [
//   "Full details on every active matrimonial profile",
//   "Contact and family information unlocked",
//   "No need to buy profiles one by one",
// ];

// const formatINR = new Intl.NumberFormat("en-IN", {
//   style: "currency",
//   currency: "INR",
// });

// export default async function MatrimonialSubscriptionPage() {
//   const user = await getCurrentUser();
//   if (!user) redirect("/login");

//   const [settings, activeSubscription] = await Promise.all([
//     prisma.matrimonialSettings.findUnique({ where: { id: "default" } }),
//     prisma.matrimonialSubscription.findFirst({
//       where: {
//         userId: user.id,
//         status: "ACTIVE",
//         paymentStatus: "PAID",
//         expiresAt: { gt: new Date() },
//       },
//       orderBy: { expiresAt: "desc" },
//       select: { planName: true, expiresAt: true },
//     }),
//   ]);

//   const plan = settings?.subscriptionsEnabled ? settings : null;

//   return (
//     <main className="min-h-screen bg-[#f8f8f8]">
//       <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
//         <Link
//           href="/dashboard/matrimonial"
//           className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to Matrimonial
//         </Link>

//         <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
//               <Crown className="h-5 w-5" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold text-gray-900">
//                 Matrimonial Membership
//               </h1>
//               <p className="text-sm text-gray-500">
//                 Unlock full details on every active profile.
//               </p>
//             </div>
//           </div>
//         </section>

//         {activeSubscription && (
//           <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3">
//             <p className="text-sm font-semibold text-green-800">
//               Your membership is active
//             </p>
//             <p className="text-xs text-green-700">
//               Valid until{" "}
//               {activeSubscription.expiresAt.toLocaleDateString("en-IN", {
//                 day: "numeric",
//                 month: "long",
//                 year: "numeric",
//               })}
//             </p>
//           </div>
//         )}

//         {plan ? (
//           <section className="overflow-hidden rounded-2xl border border-orange-200 bg-white">
//             <div className="bg-gradient-to-r from-orange-700 via-orange-600 to-amber-500 p-6 text-white">
//               <p className="text-sm font-semibold text-orange-50">
//                 Premium plan
//               </p>
//               <p className="mt-2 text-4xl font-bold">
//                 {formatINR.format(plan.subscriptionPrice.toNumber())}
//               </p>
//               <p className="mt-1 text-sm text-orange-50">
//                 for {plan.subscriptionDurationDays} days
//               </p>
//             </div>

//             <div className="space-y-6 p-6">
//               <ul className="space-y-3">
//                 {PERKS.map((perk) => (
//                   <li
//                     key={perk}
//                     className="flex items-start gap-3 text-sm text-gray-700"
//                   >
//                     <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
//                     {perk}
//                   </li>
//                 ))}
//               </ul>

//               <SubscribeButton
//                 email={user.email}
//                 label={
//                   activeSubscription ? "Renew membership" : "Subscribe now"
//                 }
//               />

//               <p className="text-xs text-gray-500">
//                 Payments are processed by Razorpay. If you renew while your
//                 membership is active, the new period starts when the current one
//                 ends.
//               </p>
//             </div>
//           </section>
//         ) : (
//           <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
//             <h2 className="font-semibold text-gray-900">
//               Subscriptions are not available right now
//             </h2>
//             <p className="mt-2 text-sm text-gray-500">
//               Please check back later.
//             </p>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Crown,
  ShieldCheck,
  Sparkles,
  Heart,
  Users,
  LockKeyhole,
  CalendarDays,
  Gem,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { SubscribeButton } from "./SubscribeButton";

export const metadata = {
  title: "Matrimonial Subscription",
};

const PERKS = [
  {
    icon: Users,
    title: "Explore every active profile",
    description: "Access complete details of active matrimonial profiles.",
  },
  {
    icon: LockKeyhole,
    title: "Unlock contact information",
    description:
      "View contact and family information without individual purchases.",
  },
  {
    icon: Heart,
    title: "Unlimited profile access",
    description: "No need to purchase profiles one by one.",
  },
];

const formatINR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatDate(date: Date) {
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function MatrimonialSubscriptionPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const [settings, activeSubscription] = await Promise.all([
    prisma.matrimonialSettings.findUnique({
      where: { id: "default" },
    }),
    prisma.matrimonialSubscription.findFirst({
      where: {
        userId: user.id,
        status: "ACTIVE",
        paymentStatus: "PAID",
        expiresAt: { gt: new Date() },
      },
      orderBy: { expiresAt: "desc" },
      select: {
        planName: true,
        expiresAt: true,
      },
    }),
  ]);

  const plan = settings?.subscriptionsEnabled ? settings : null;

  return (
    <main className="min-h-screen bg-[#f7f6f2] pb-16">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#e9e5dc] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/dashboard/matrimonial"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#77766f] transition hover:text-[#252b38]"
          >
            <span className="flex size-9 items-center justify-center rounded-xl border border-[#e9e5dc] transition group-hover:border-[#c7ad79] group-hover:bg-[#f7f6f2]">
              <ArrowLeft className="size-4" />
            </span>
            <span>Back to Matrimonial</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-[#252b38] text-[#d2b77e]">
              <Heart className="size-4" />
            </div>
            <span className="text-sm font-bold text-[#252b38]">
              Matrimonial
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        {/* Hero */}
        <section className="relative mb-7 overflow-hidden rounded-[2rem] bg-[#252b38] px-6 py-9 text-white shadow-[0_18px_45px_rgba(37,43,56,0.12)] sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-20 -top-28 size-96 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-4 -top-16 size-64 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-32 right-40 size-72 rounded-full bg-[#c7ad79]/[0.08] blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d2b77e]/25 bg-[#d2b77e]/10 px-3 py-1.5 text-xs font-semibold text-[#e3cc9d]">
              <Sparkles className="size-3.5" />
              Premium membership
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[46px]">
              More connections.
              <span className="block text-[#d2b77e]">More possibilities.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Discover meaningful connections with access to complete
              matrimonial profiles and the information that helps you make
              informed decisions.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-white/65">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#d2b77e]" />
                Complete profiles
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-[#d2b77e]" />
                Secure payments
              </span>
              <span className="inline-flex items-center gap-2">
                <Heart className="size-4 text-[#d2b77e]" />
                Meaningful matches
              </span>
            </div>
          </div>
        </section>

        {/* Active membership */}
        {activeSubscription && (
          <section className="mb-7 overflow-hidden rounded-2xl border border-[#dce9dc] bg-white shadow-sm">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf6ed] text-[#39804b]">
                  <CheckCircle2 className="size-5" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-[#252b38]">
                      Your membership is active
                    </h2>
                    <span className="rounded-full bg-[#edf6ed] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#39804b]">
                      Active
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-[#85847f]">
                    You currently have access to premium matrimonial features.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-[#f7f6f2] px-4 py-3">
                <CalendarDays className="size-4 text-[#9b865c]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#99968e]">
                    Valid until
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#252b38]">
                    {formatDate(activeSubscription.expiresAt)}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Main content */}
        {plan ? (
          <div className="grid items-start gap-7 lg:grid-cols-[1fr_390px]">
            {/* Benefits */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b865c]">
                  Membership benefits
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#252b38] sm:text-3xl">
                  Everything you need to connect
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#85847f]">
                  Spend less time unlocking individual profiles and more time
                  discovering compatible matches.
                </p>
              </div>

              <div className="space-y-3">
                {PERKS.map((perk, index) => {
                  const Icon = perk.icon;

                  return (
                    <div
                      key={perk.title}
                      className="flex items-start gap-4 rounded-2xl border border-[#e9e5dc] bg-white p-5 transition hover:border-[#d5c6a7] hover:shadow-sm"
                    >
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f5f1e8] text-[#9b865c]">
                        <Icon className="size-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-[#252b38]">
                            {perk.title}
                          </h3>
                          <span className="text-[10px] font-bold text-[#b1a17f]">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-6 text-[#85847f]">
                          {perk.description}
                        </p>
                      </div>

                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-green-600" />
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#e9e5dc] bg-[#f1eee6] p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#9b865c]" />
                  <div>
                    <h3 className="text-sm font-bold text-[#41434a]">
                      Safe and secure checkout
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#85847f]">
                      Payments are securely processed through Razorpay. Your
                      payment details are handled by the payment provider.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing card */}
            <aside className="overflow-hidden rounded-[1.75rem] border border-[#dfd4be] bg-white shadow-[0_15px_45px_rgba(37,43,56,0.07)] lg:sticky lg:top-24">
              <div className="relative overflow-hidden bg-[#252b38] px-6 py-7 text-white">
                <div className="pointer-events-none absolute -right-10 -top-14 size-40 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-2 -top-8 size-28 rounded-full border border-white/10" />

                <div className="relative">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-[#d2b77e]/15 text-[#e2c98f]">
                      <Crown className="size-6" />
                    </div>

                    <span className="rounded-full border border-[#d2b77e]/30 bg-[#d2b77e]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#e2c98f]">
                      Premium
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-white/65">
                    Matrimonial membership
                  </p>

                  <div className="mt-3 flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                      {formatINR.format(plan.subscriptionPrice.toNumber())}
                    </span>
                  </div>

                  <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/60">
                    <CalendarDays className="size-4 text-[#d2b77e]" />
                    Access for {plan.subscriptionDurationDays} days
                  </p>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-[#77766f]">
                  <Gem className="size-4 text-[#9b865c]" />
                  Your membership includes
                </div>

                <ul className="mb-7 space-y-3">
                  {PERKS.map((perk) => (
                    <li
                      key={perk.title}
                      className="flex items-start gap-2.5 text-sm text-[#55565b]"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-600" />
                      <span>{perk.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#f0ede7] pt-5">
                  <SubscribeButton
                    email={user.email}
                    label={
                      activeSubscription ? "Renew membership" : "Subscribe now"
                    }
                  />

                  <p className="mt-4 text-center text-xs leading-5 text-[#99968e]">
                    {activeSubscription
                      ? "Your renewed membership starts after your current membership expires."
                      : "Complete your secure payment to activate premium access."}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <section className="rounded-3xl border border-dashed border-[#d9d2c4] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#f5f1e8] text-[#9b865c]">
              <Crown className="size-7" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#252b38]">
              Subscriptions are temporarily unavailable
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#85847f]">
              Our membership plans are not available right now. Please check
              back later to explore premium access.
            </p>

            <Link
              href="/dashboard/matrimonial"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#252b38] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#343c4d]"
            >
              Explore Matrimonial
              <ArrowRight className="size-4" />
            </Link>
          </section>
        )}

        {/* Footer note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[#99968e]">
          <ShieldCheck className="size-3.5" />
          Secure membership payments powered by Razorpay
        </div>
      </div>
    </main>
  );
}
