import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  LockKeyhole,
  Heart,
  CreditCard,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import BuyProfileCheckout from "./BuyProfileCheckout";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BuyProfilePage({ params }: Props) {
  const { id: profileId } = await params;

  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await prisma.matrimonialProfile.findUnique({
    where: { id: profileId },
    select: {
      id: true,
      userId: true,
      fullName: true,
      gender: true,
      city: true,
      state: true,
      country: true,
      education: true,
      occupation: true,
      religion: true,
      profileImage: true,
      status: true,
    },
  });

  if (!profile) {
    throw new Error(`Profile not found for ID: ${profileId}`);
  }

  if (profile.status !== "ACTIVE") {
    throw new Error(`Profile status is: ${profile.status}`);
  }

  // Users cannot purchase their own profile.
  if (profile.userId === user.id) {
    redirect("/dashboard/matrimonial/profile");
  }

  // Check existing purchase.
  const existingPurchase = await prisma.matrimonialProfilePurchase.findUnique({
    where: {
      buyerId_matrimonialProfileId: {
        buyerId: user.id,
        matrimonialProfileId: profile.id,
      },
    },
  });

  if (existingPurchase?.status === "PAID") {
    return (
      <main className="mx-auto max-w-3xl space-y-6 p-6">
        <Link
          href="/dashboard/matrimonial"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Matrimonial
        </Link>

        <div className="rounded-2xl border bg-white p-8 text-center">
          <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-green-600" />

          <h1 className="text-2xl font-bold">Profile Already Purchased</h1>

          <p className="mt-2 text-muted-foreground">
            You already have access to {profile.fullName}&apos;s profile.
          </p>

          <Link
            href={`/dashboard/matrimonial/profile/${profile.id}`}
            className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            View Full Profile
          </Link>
        </div>
      </main>
    );
  }

  // Load admin-configured matrimonial settings.
  const settings = await prisma.matrimonialSettings.findUnique({
    where: { id: "default" },
    select: {
      profilePurchasePrice: true,
      profilePurchasesEnabled: true,
      currency: true,
    },
  });

  if (!settings || !settings.profilePurchasesEnabled) {
    return (
      <main className="mx-auto max-w-3xl space-y-6 p-6">
        <Link
          href="/dashboard/matrimonial"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Matrimonial
        </Link>

        <div className="rounded-xl border p-8 text-center">
          <h1 className="text-xl font-bold">Profile Purchases Unavailable</h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Profile purchases are currently disabled. Please try again later.
          </p>
        </div>
      </main>
    );
  }

  const amount = settings.profilePurchasePrice.toString();

  console.log("BUY PROFILE DEBUG:", {
    profileId,
    userId: user.id,
  });

  console.log("PROFILE RESULT:", profile);

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Navigation */}
        <Link
          href="/dashboard/matrimonial"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Matrimonial
        </Link>

        {/* Heading */}
        <div>
          <h1 className="text-2xl font-bold">Unlock Full Profile</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Get access to complete matrimonial profile information.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Profile Information */}
          <section className="space-y-5 rounded-2xl border bg-background p-6 lg:col-span-3">
            <div>
              <h2 className="text-lg font-semibold">Selected Profile</h2>

              <p className="text-sm text-muted-foreground">
                You are purchasing access to this profile.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-xl border p-4">
              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt={profile.fullName}
                  className="h-20 w-20 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-muted">
                  <Heart className="h-8 w-8 text-muted-foreground" />
                </div>
              )}

              <div className="min-w-0">
                <h3 className="font-semibold">{profile.fullName}</h3>

                <p className="text-sm text-muted-foreground">
                  {profile.gender}
                </p>

                <p className="text-sm text-muted-foreground">
                  {[profile.city, profile.state].filter(Boolean).join(", ") ||
                    "Location not available"}
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-semibold">What you will unlock</h3>

              <div className="space-y-3">
                {[
                  "Complete profile information",
                  "Education and occupation details",
                  "Personal and family information",
                  "Contact-related profile information",
                  "Partner preferences",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-muted/50 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-green-600" />

                <div>
                  <p className="text-sm font-medium">Secure Profile Access</p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Your purchase will be linked to your account. You can access
                    the purchased profile again from your matrimonial dashboard.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Checkout */}
          <section className="h-fit space-y-5 rounded-2xl border bg-background p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold">Order Summary</h2>

            <div className="space-y-3">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Profile Access</span>

                <span className="font-medium">₹{amount}</span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Processing Fee</span>

                <span>₹0.00</span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold">Total Amount</span>

                  <span className="text-xl font-bold">₹{amount}</span>
                </div>

                <p className="mt-1 text-xs text-muted-foreground">
                  Inclusive of applicable charges.
                </p>
              </div>
            </div>

            <div className="rounded-xl border p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5" />

                <div>
                  <p className="text-sm font-medium">Online Payment</p>

                  <p className="text-xs text-muted-foreground">
                    UPI, Cards, Net Banking and Wallets
                  </p>
                </div>
              </div>
            </div>

            <BuyProfileCheckout
              profileId={profile.id}
              profileName={profile.fullName}
              amount={amount}
              currency={settings.currency}
            />

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <LockKeyhole className="h-3.5 w-3.5" />
              Secure payment powered by Razorpay
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
