import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2, Crown } from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { SubscribeButton } from "./SubscribeButton";

export const metadata = {
  title: "Matrimonial Subscription",
};

const PERKS = [
  "Full details on every active matrimonial profile",
  "Contact and family information unlocked",
  "No need to buy profiles one by one",
];

const formatINR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default async function MatrimonialSubscriptionPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [settings, activeSubscription] = await Promise.all([
    prisma.matrimonialSettings.findUnique({ where: { id: "default" } }),
    prisma.matrimonialSubscription.findFirst({
      where: {
        userId: user.id,
        status: "ACTIVE",
        paymentStatus: "PAID",
        expiresAt: { gt: new Date() },
      },
      orderBy: { expiresAt: "desc" },
      select: { planName: true, expiresAt: true },
    }),
  ]);

  const plan = settings?.subscriptionsEnabled ? settings : null;

  return (
    <main className="min-h-screen bg-[#f8f8f8]">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <Link
          href="/dashboard/matrimonial"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Matrimonial
        </Link>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Matrimonial Membership
              </h1>
              <p className="text-sm text-gray-500">
                Unlock full details on every active profile.
              </p>
            </div>
          </div>
        </section>

        {activeSubscription && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3">
            <p className="text-sm font-semibold text-green-800">
              Your membership is active
            </p>
            <p className="text-xs text-green-700">
              Valid until{" "}
              {activeSubscription.expiresAt.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        )}

        {plan ? (
          <section className="overflow-hidden rounded-2xl border border-orange-200 bg-white">
            <div className="bg-gradient-to-r from-orange-700 via-orange-600 to-amber-500 p-6 text-white">
              <p className="text-sm font-semibold text-orange-50">
                Premium plan
              </p>
              <p className="mt-2 text-4xl font-bold">
                {formatINR.format(plan.subscriptionPrice.toNumber())}
              </p>
              <p className="mt-1 text-sm text-orange-50">
                for {plan.subscriptionDurationDays} days
              </p>
            </div>

            <div className="space-y-6 p-6">
              <ul className="space-y-3">
                {PERKS.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-3 text-sm text-gray-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                    {perk}
                  </li>
                ))}
              </ul>

              <SubscribeButton
                email={user.email}
                label={
                  activeSubscription ? "Renew membership" : "Subscribe now"
                }
              />

              <p className="text-xs text-gray-500">
                Payments are processed by Razorpay. If you renew while your
                membership is active, the new period starts when the current one
                ends.
              </p>
            </div>
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
            <h2 className="font-semibold text-gray-900">
              Subscriptions are not available right now
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Please check back later.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
