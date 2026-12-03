// import Link from "next/link";
// import { notFound, redirect } from "next/navigation";
// import {
//   ArrowLeft,
//   CheckCircle2,
//   ShieldCheck,
//   LockKeyhole,
//   Heart,
//   CreditCard,
// } from "lucide-react";

// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";
// import BuyProfileCheckout from "./BuyProfileCheckout";

// interface Props {
//   params: Promise<{ id: string }>;
// }

// export default async function BuyProfilePage({ params }: Props) {
//   const { id: profileId } = await params;

//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   const profile = await prisma.matrimonialProfile.findUnique({
//     where: { id: profileId },
//     select: {
//       id: true,
//       userId: true,
//       fullName: true,
//       gender: true,
//       city: true,
//       state: true,
//       country: true,
//       education: true,
//       occupation: true,
//       religion: true,
//       profileImage: true,
//       status: true,
//     },
//   });

//   if (!profile) {
//     throw new Error(`Profile not found for ID: ${profileId}`);
//   }

//   if (profile.status !== "ACTIVE") {
//     throw new Error(`Profile status is: ${profile.status}`);
//   }

//   // Users cannot purchase their own profile.
//   if (profile.userId === user.id) {
//     redirect("/dashboard/matrimonial/profile");
//   }

//   // Check existing purchase.
//   const existingPurchase = await prisma.matrimonialProfilePurchase.findUnique({
//     where: {
//       buyerId_matrimonialProfileId: {
//         buyerId: user.id,
//         matrimonialProfileId: profile.id,
//       },
//     },
//   });

//   if (existingPurchase?.status === "PAID") {
//     return (
//       <main className="mx-auto max-w-3xl space-y-6 p-6">
//         <Link
//           href="/dashboard/matrimonial"
//           className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:underline"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to Matrimonial
//         </Link>

//         <div className="rounded-2xl border bg-white p-8 text-center">
//           <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-green-600" />

//           <h1 className="text-2xl font-bold">Profile Already Purchased</h1>

//           <p className="mt-2 text-muted-foreground">
//             You already have access to {profile.fullName}&apos;s profile.
//           </p>

//           <Link
//             href={`/dashboard/matrimonial/profile/${profile.id}`}
//             className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
//           >
//             View Full Profile
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   // Load admin-configured matrimonial settings.
//   const settings = await prisma.matrimonialSettings.findUnique({
//     where: { id: "default" },
//     select: {
//       profilePurchasePrice: true,
//       profilePurchasesEnabled: true,
//       currency: true,
//     },
//   });

//   if (!settings || !settings.profilePurchasesEnabled) {
//     return (
//       <main className="mx-auto max-w-3xl space-y-6 p-6">
//         <Link
//           href="/dashboard/matrimonial"
//           className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:underline"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to Matrimonial
//         </Link>

//         <div className="rounded-xl border p-8 text-center">
//           <h1 className="text-xl font-bold">Profile Purchases Unavailable</h1>

//           <p className="mt-2 text-sm text-muted-foreground">
//             Profile purchases are currently disabled. Please try again later.
//           </p>
//         </div>
//       </main>
//     );
//   }

//   const amount = settings.profilePurchasePrice.toString();

//   console.log("BUY PROFILE DEBUG:", {
//     profileId,
//     userId: user.id,
//   });

//   console.log("PROFILE RESULT:", profile);

//   return (
//     <main className="min-h-screen bg-muted/30 px-4 py-8">
//       <div className="mx-auto max-w-5xl space-y-6">
//         {/* Navigation */}
//         <Link
//           href="/dashboard/matrimonial"
//           className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to Matrimonial
//         </Link>

//         {/* Heading */}
//         <div>
//           <h1 className="text-2xl font-bold">Unlock Full Profile</h1>

//           <p className="mt-1 text-sm text-muted-foreground">
//             Get access to complete matrimonial profile information.
//           </p>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-5">
//           {/* Profile Information */}
//           <section className="space-y-5 rounded-2xl border bg-background p-6 lg:col-span-3">
//             <div>
//               <h2 className="text-lg font-semibold">Selected Profile</h2>

//               <p className="text-sm text-muted-foreground">
//                 You are purchasing access to this profile.
//               </p>
//             </div>

//             <div className="flex items-center gap-4 rounded-xl border p-4">
//               {profile.profileImage ? (
//                 <img
//                   src={profile.profileImage}
//                   alt={profile.fullName}
//                   className="h-20 w-20 rounded-xl object-cover"
//                 />
//               ) : (
//                 <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-muted">
//                   <Heart className="h-8 w-8 text-muted-foreground" />
//                 </div>
//               )}

//               <div className="min-w-0">
//                 <h3 className="font-semibold">{profile.fullName}</h3>

//                 <p className="text-sm text-muted-foreground">
//                   {profile.gender}
//                 </p>

//                 <p className="text-sm text-muted-foreground">
//                   {[profile.city, profile.state].filter(Boolean).join(", ") ||
//                     "Location not available"}
//                 </p>
//               </div>
//             </div>

//             <div>
//               <h3 className="mb-3 font-semibold">What you will unlock</h3>

//               <div className="space-y-3">
//                 {[
//                   "Complete profile information",
//                   "Education and occupation details",
//                   "Personal and family information",
//                   "Contact-related profile information",
//                   "Partner preferences",
//                 ].map((item) => (
//                   <div key={item} className="flex items-center gap-3 text-sm">
//                     <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
//                     {item}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="rounded-xl bg-muted/50 p-4">
//               <div className="flex items-start gap-3">
//                 <ShieldCheck className="h-5 w-5 shrink-0 text-green-600" />

//                 <div>
//                   <p className="text-sm font-medium">Secure Profile Access</p>

//                   <p className="mt-1 text-xs text-muted-foreground">
//                     Your purchase will be linked to your account. You can access
//                     the purchased profile again from your matrimonial dashboard.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Checkout */}
//           <section className="h-fit space-y-5 rounded-2xl border bg-background p-6 lg:col-span-2">
//             <h2 className="text-lg font-semibold">Order Summary</h2>

//             <div className="space-y-3">
//               <div className="flex justify-between gap-3 text-sm">
//                 <span className="text-muted-foreground">Profile Access</span>

//                 <span className="font-medium">₹{amount}</span>
//               </div>

//               <div className="flex justify-between gap-3 text-sm">
//                 <span className="text-muted-foreground">Processing Fee</span>

//                 <span>₹0.00</span>
//               </div>

//               <div className="border-t pt-4">
//                 <div className="flex justify-between">
//                   <span className="font-semibold">Total Amount</span>

//                   <span className="text-xl font-bold">₹{amount}</span>
//                 </div>

//                 <p className="mt-1 text-xs text-muted-foreground">
//                   Inclusive of applicable charges.
//                 </p>
//               </div>
//             </div>

//             <div className="rounded-xl border p-4">
//               <div className="flex items-center gap-3">
//                 <CreditCard className="h-5 w-5" />

//                 <div>
//                   <p className="text-sm font-medium">Online Payment</p>

//                   <p className="text-xs text-muted-foreground">
//                     UPI, Cards, Net Banking and Wallets
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <BuyProfileCheckout
//               profileId={profile.id}
//               profileName={profile.fullName}
//               amount={amount}
//               currency={settings.currency}
//             />

//             <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
//               <LockKeyhole className="h-3.5 w-3.5" />
//               Secure payment powered by Razorpay
//             </div>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  LockKeyhole,
  Heart,
  CreditCard,
  Sparkles,
  UserRound,
  GraduationCap,
  MapPin,
  Crown,
  Gift,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import BuyProfileCheckout from "./BuyProfileCheckout";

interface Props {
  params: Promise<{ id: string }>;
}

const BENEFITS = [
  {
    title: "Complete profile information",
    description: "Get access to the full matrimonial profile.",
    icon: UserRound,
  },
  {
    title: "Education and occupation",
    description: "Explore professional and educational details.",
    icon: GraduationCap,
  },
  {
    title: "Personal and family information",
    description: "View additional details shared in the profile.",
    icon: Heart,
  },
  {
    title: "Contact-related information",
    description: "Unlock available contact-related profile details.",
    icon: ShieldCheck,
  },
  {
    title: "Partner preferences",
    description: "Understand the person's expectations and preferences.",
    icon: Gift,
  },
];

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
    notFound();
  }

  if (profile.status !== "ACTIVE") {
    notFound();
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
      <main className="min-h-screen bg-[#f7f6f2] px-4 py-10 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/dashboard/matrimonial"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#777b84] transition hover:text-[#9b865c]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Matrimonial
          </Link>

          <section className="mt-8 overflow-hidden rounded-[28px] border border-[#e9e5dc] bg-white shadow-sm">
            <div className="bg-[#edf5ed] px-6 py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-green-600 shadow-sm">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h1 className="mt-5 text-2xl font-bold text-[#252b38]">
                Profile already unlocked
              </h1>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#737b75]">
                You already have access to {profile.fullName}&apos;s matrimonial
                profile.
              </p>
            </div>

            <div className="p-6 text-center sm:p-8">
              <Link
                href={`/dashboard/matrimonial/profile/${profile.id}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-7 text-sm font-bold text-white transition hover:bg-[#343c4c]"
              >
                View full profile
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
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
      <main className="min-h-screen bg-[#f7f6f2] px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/dashboard/matrimonial"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#777b84] transition hover:text-[#9b865c]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Matrimonial
          </Link>

          <section className="mt-8 rounded-[28px] border border-[#e9e5dc] bg-white p-8 text-center shadow-sm sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f4efe4] text-[#9b865c]">
              <LockKeyhole className="h-8 w-8" />
            </div>

            <h1 className="mt-5 text-2xl font-bold text-[#252b38]">
              Profile purchases unavailable
            </h1>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#858791]">
              Profile purchases are currently disabled. Please check back later
              to unlock complete matrimonial profiles.
            </p>

            <Link
              href="/dashboard/matrimonial"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e9e5dc] px-5 text-sm font-semibold text-[#555b66] transition hover:bg-[#f7f6f2]"
            >
              Explore profiles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </main>
    );
  }

  const amount = settings.profilePurchasePrice.toString();

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: settings.currency,
  }).format(Number(amount));

  const location = [profile.city, profile.state, profile.country]
    .filter(Boolean)
    .join(", ");

  return (
    <main className="min-h-screen bg-[#f7f6f2]">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Navigation */}
        <Link
          href="/dashboard/matrimonial"
          className="group inline-flex items-center gap-2 rounded-full border border-[#e9e5dc] bg-white px-4 py-2.5 text-sm font-semibold text-[#555b66] shadow-sm transition hover:border-[#c7ad79] hover:text-[#8c7549]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Matrimonial
        </Link>

        {/* Hero */}
        <section className="relative mt-6 overflow-hidden rounded-[28px] bg-[#252b38] px-6 py-8 text-white shadow-xl shadow-[#252b38]/10 sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-12 h-48 w-48 rounded-full border border-[#c7ad79]/20" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-[#c7ad79]/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c7ad79]/30 bg-[#c7ad79]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#e1c995]">
              <Sparkles className="h-3.5 w-3.5" />
              PREMIUM PROFILE ACCESS
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Unlock the complete profile
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Take the next step towards a meaningful connection. Unlock
              additional profile details and explore the information shared by
              this member.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white/75">
                <ShieldCheck className="h-4 w-4 text-[#d5bc89]" />
                Secure access
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white/75">
                <Heart className="h-4 w-4 text-[#d5bc89]" />
                One-time purchase
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* Profile and benefits */}
          <div className="min-w-0 space-y-6">
            <section className="overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-sm">
              <div className="border-b border-[#f0eee9] px-5 py-5 sm:px-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9b865c]">
                  <UserRound className="h-4 w-4" />
                  Selected profile
                </div>
                <h2 className="mt-2 text-lg font-bold text-[#252b38]">
                  Profile you&apos;re unlocking
                </h2>
                <p className="mt-1 text-sm text-[#92939a]">
                  Review the available details before proceeding.
                </p>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex flex-col gap-5 rounded-2xl border border-[#e9e5dc] bg-[#faf9f6] p-4 sm:flex-row sm:items-center sm:p-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#e9e5dc] bg-[#f1eee7]">
                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt={profile.fullName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#a49475]">
                        <Heart className="h-9 w-9" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-[#252b38]">
                        {profile.fullName}
                      </h3>
                      <span className="rounded-full border border-[#e5d9bd] bg-[#f6f1e6] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#90794e]">
                        Selected
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#777b84]">
                      {profile.gender}
                      {profile.religion ? ` · ${profile.religion}` : ""}
                    </p>

                    <div className="mt-3 flex items-center gap-1.5 text-xs text-[#858791]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9b865c]" />
                      <span>{location || "Location not available"}</span>
                    </div>
                  </div>
                </div>

                {(profile.education || profile.occupation) && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {profile.education && (
                      <div className="rounded-xl border border-[#eeeae2] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#99918a]">
                          <GraduationCap className="h-4 w-4 text-[#9b865c]" />
                          Education
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#252b38]">
                          {profile.education}
                        </p>
                      </div>
                    )}

                    {profile.occupation && (
                      <div className="rounded-xl border border-[#eeeae2] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#99918a]">
                          <Crown className="h-4 w-4 text-[#9b865c]" />
                          Occupation
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#252b38]">
                          {profile.occupation}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9b865c]">
                    <Sparkles className="h-4 w-4" />
                    Your benefits
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-[#252b38]">
                    What you will unlock
                  </h2>
                  <p className="mt-1 text-sm text-[#92939a]">
                    Get access to additional profile information.
                  </p>
                </div>
                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f4efe4] text-[#9b865c] sm:flex">
                  <Crown className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {BENEFITS.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <div key={benefit.title} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f4f1e9] text-[#9b865c]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <p className="text-sm font-semibold text-[#343a46]">
                          {benefit.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#92939a]">
                          {benefit.description}
                        </p>
                      </div>
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9b865c]" />
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="rounded-2xl border border-[#e9e5dc] bg-[#f1eee6] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#927b4e]" />
                <div>
                  <p className="text-sm font-bold text-[#343a46]">
                    Your purchase is linked to your account
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#777b84]">
                    Once payment is successfully verified, you can revisit this
                    purchased profile from your matrimonial dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout */}
          <aside className="space-y-5 lg:sticky lg:top-8">
            <section className="overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-sm">
              <div className="border-b border-[#f0eee9] px-5 py-5 sm:px-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9b865c]">
                  <CreditCard className="h-4 w-4" />
                  Secure checkout
                </div>
                <h2 className="mt-2 text-xl font-bold text-[#252b38]">
                  Order summary
                </h2>
                <p className="mt-1 text-xs text-[#92939a]">
                  Review your purchase before payment.
                </p>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#858791]">Profile access</span>
                  <span className="font-semibold text-[#343a46]">
                    {formattedAmount}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#858791]">Processing fee</span>
                  <span className="font-semibold text-[#343a46]">
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: settings.currency,
                    }).format(0)}
                  </span>
                </div>

                <div className="border-t border-dashed border-[#e5e0d6] pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold text-[#252b38]">
                      Total amount
                    </span>
                    <span className="text-2xl font-bold tracking-tight text-[#252b38]">
                      {formattedAmount}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-[#999aa0]">
                    Inclusive of applicable charges.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e9e5dc] bg-[#faf9f6] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#9b865c] shadow-sm">
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#343a46]">
                        Online payment
                      </p>
                      <p className="mt-1 text-xs text-[#92939a]">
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

                <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#92939a]">
                  <LockKeyhole className="h-3.5 w-3.5 text-[#9b865c]" />
                  Secure payment powered by Razorpay
                </div>
              </div>
            </section>

            <div className="rounded-2xl bg-[#252b38] p-5 text-white">
              <div className="flex items-center gap-2 text-[#d5bc89]">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Safe and secure
                </span>
              </div>
              <p className="mt-3 text-xs leading-6 text-white/65">
                Your payment is processed through Razorpay. Profile access is
                granted only after successful payment verification.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
