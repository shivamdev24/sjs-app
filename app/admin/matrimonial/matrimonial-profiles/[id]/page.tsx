// import { notFound } from "next/navigation";
// import prisma from "@/lib/prisma";
// import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";
// import { updateMatrimonialStatus } from "@/actions/Matrimonial";
// import Link from "next/link";

// interface Props {
//   params: Promise<{ id: string }>;
// }

// export default async function MatrimonialProfileDetail({ params }: Props) {
//   await requireMatrimonialStaff();

//   const { id } = await params;

//   const profile = await prisma.matrimonialProfile.findUnique({
//     where: { id },
//     include: {
//       user: {
//         include: {
//           profile: {
//             include: {
//               address: true,
//             },
//           },
//           matrimonialSubscriptions: {
//             orderBy: {
//               createdAt: "desc",
//             },
//           },
//           matrimonialPurchases: {
//             orderBy: { createdAt: "desc" },
//             include: {
//               matrimonialProfile: {
//                 select: {
//                   id: true,
//                   fullName: true,
//                 },
//               },
//             },
//           },
//         },
//       },
//     },
//   });

//   if (!profile) notFound();

//   const owner = profile.user;
//   const userProfile = owner.profile;
//   const subscription = owner.matrimonialSubscriptions[0] ?? null;

//   console.log("subscription in matrimonial admin / [id] page :", subscription);

//   return (
//     <main className="mx-auto max-w-5xl space-y-6 p-6">
//       <div>
//         <Link
//           href="/admin/matrimonial/matrimonial-profiles"
//           className="text-sm text-muted-foreground"
//         >
//           ← Back to profiles
//         </Link>

//         <h1 className="mt-3 text-2xl font-bold">{profile.fullName}</h1>

//         <p className="text-muted-foreground">Profile ID: {profile.id}</p>
//       </div>

//       <section className="rounded-lg border p-5 bg-white">
//         <h2 className="mb-4 text-lg font-semibold">Profile Moderation</h2>

//         <p className="mb-4">
//           Current status: <strong>{profile.status}</strong>
//         </p>

//         <form
//           action={updateMatrimonialStatus}
//           className="bg-white flex flex-wrap gap-3"
//         >
//           <input type="hidden" name="profileId" value={profile.id} />

//           <select
//             name="status"
//             defaultValue={profile.status}
//             className="rounded-md border px-3 py-2"
//           >
//             <option value="DRAFT">Draft</option>
//             <option value="ACTIVE">Active</option>
//             <option value="HIDDEN">Hidden</option>
//             <option value="BLOCKED">Blocked</option>
//           </select>

//           <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
//             Update Status
//           </button>
//         </form>
//       </section>

//       <Section title="Account Information">
//         <Info label="User ID" value={owner.id} />
//         <Info label="Username" value={owner.username} />
//         <Info label="Email" value={owner.email} />
//         <Info
//           label="Email Verified"
//           value={owner.emailVerified?.toLocaleString("en-IN")}
//         />
//         <Info label="Account Active" value={owner.isActive ? "Yes" : "No"} />
//         <Info label="Account Role" value={owner.role} />
//         <Info
//           label="Account Created"
//           value={owner.createdAt.toLocaleString("en-IN")}
//         />
//       </Section>

//       <Section title="Matrimonial Profile">
//         <Info label="Full Name" value={profile.fullName} />
//         <Info label="Gender" value={profile.gender} />
//         <Info
//           label="Date of Birth"
//           value={profile.dateOfBirth.toLocaleDateString("en-IN")}
//         />
//         <Info label="Religion" value={profile.religion} />
//         <Info label="Caste" value={profile.caste} />
//         <Info label="Mother Tongue" value={profile.motherTongue} />
//         <Info
//           label="Height"
//           value={profile.heightCm ? `${profile.heightCm} cm` : null}
//         />
//         <Info label="Marital Status" value={profile.maritalStatus} />
//         <Info label="Education" value={profile.education} />
//         <Info label="Occupation" value={profile.occupation} />
//         <Info label="Annual Income" value={profile.annualIncome} />
//         <Info label="City" value={profile.city} />
//         <Info label="State" value={profile.state} />
//         <Info label="Country" value={profile.country} />
//         <Info label="Status" value={profile.status} />
//         <Info
//           label="Created"
//           value={profile.createdAt.toLocaleString("en-IN")}
//         />
//         <Info
//           label="Updated"
//           value={profile.updatedAt.toLocaleString("en-IN")}
//         />
//       </Section>

//       <Section title="About Me">
//         <p className="whitespace-pre-wrap">
//           {profile.aboutMe || "Not provided"}
//         </p>
//       </Section>

//       <Section title="Partner Preferences">
//         <pre className="overflow-x-auto whitespace-pre-wrap text-sm">
//           {profile.partnerPreferences
//             ? JSON.stringify(profile.partnerPreferences, null, 2)
//             : "Not provided"}
//         </pre>
//       </Section>

//       <Section title="Contact & User Profile">
//         <Info label="Profile Name" value={userProfile?.name} />
//         <Info label="Profile Email" value={userProfile?.email} />
//         <Info label="Phone" value={userProfile?.phone} />
//         <Info label="City" value={userProfile?.city} />
//         <Info label="State" value={userProfile?.state} />
//         <Info label="Country" value={userProfile?.country} />
//         <Info label="Postal Code" value={userProfile?.postalCode} />
//       </Section>

//       <Section title="Saved Addresses">
//         {userProfile?.address.length ? (
//           userProfile.address.map((address) => (
//             <div key={address.id} className="border-b py-3 last:border-0">
//               <p className="font-medium">{address.type}</p>
//               <p>
//                 {[
//                   address.line1,
//                   address.line2,
//                   address.city,
//                   address.state,
//                   address.country,
//                   address.postalCode,
//                 ]
//                   .filter(Boolean)
//                   .join(", ")}
//               </p>
//             </div>
//           ))
//         ) : (
//           <p>No saved addresses.</p>
//         )}
//       </Section>

//       <Section title="Matrimonial Subscription">
//         {subscription ? (
//           <>
//             <Info label="Plan" value={subscription.planName} />
//             <Info label="Amount" value={`₹${subscription.amount.toString()}`} />
//             <Info label="Status" value={subscription.status} />
//             <Info
//               label="Starts At"
//               value={subscription.startsAt.toLocaleDateString("en-IN")}
//             />
//             <Info
//               label="Expires At"
//               value={subscription.expiresAt.toLocaleDateString("en-IN")}
//             />
//             <Info
//               label="Payment Reference"
//               value={subscription.paymentReference}
//             />
//           </>
//         ) : (
//           <p>No subscription.</p>
//         )}
//       </Section>

//       <Section title="Profile Purchases">
//         {owner.matrimonialPurchases.length ? (
//           owner.matrimonialPurchases.map((purchase) => (
//             <div key={purchase.id} className="border-b py-3 last:border-0">
//               <p className="font-medium">
//                 {purchase.matrimonialProfile.fullName}
//               </p>
//               <p>
//                 Amount: ₹{purchase.amount.toString()} · Status:{" "}
//                 {purchase.status}
//               </p>
//               <p className="text-sm text-muted-foreground">
//                 {purchase.createdAt.toLocaleDateString("en-IN")}
//               </p>
//             </div>
//           ))
//         ) : (
//           <p>No purchases.</p>
//         )}
//       </Section>
//     </main>
//   );
// }

// function Section({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <section className="space-y-3 rounded-lg border p-5 bg-white">
//       <h2 className="text-lg font-semibold">{title}</h2>
//       {children}
//     </section>
//   );
// }

// function Info({ label, value }: { label: string; value?: string | null }) {
//   return (
//     <div className="grid gap-1 border-b py-2 last:border-0 sm:grid-cols-[180px_1fr]">
//       <p className="text-sm text-muted-foreground">{label}</p>
//       <p className="break-words text-sm">{value || "Not provided"}</p>
//     </div>
//   );
// }

import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  CalendarDays,
  CheckCircle2,
  Clock,
  Crown,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Heart,
  IndianRupee,
  Mail,
  MapPin,
  MapPinned,
  Phone,
  ShieldCheck,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";
import { updateMatrimonialStatus } from "@/actions/Matrimonial";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  params: Promise<{ id: string }>;
}

const statusConfig: Record<
  string,
  { label: string; className: string; dot: string }
> = {
  ACTIVE: {
    label: "Active",
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  DRAFT: {
    label: "Draft",
    className:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  HIDDEN: {
    label: "Hidden",
    className:
      "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-500",
  },
  BLOCKED: {
    label: "Blocked",
    className:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400",
    dot: "bg-red-500",
  },
};

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const dateTimeFormat = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

function formatCurrency(value: number | string) {
  return `₹${Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

export default async function MatrimonialProfileDetail({ params }: Props) {
  await requireMatrimonialStaff();

  const { id } = await params;

  const profile = await prisma.matrimonialProfile.findUnique({
    where: { id },
    include: {
      user: {
        include: {
          profile: {
            include: {
              address: true,
            },
          },
          matrimonialSubscriptions: {
            orderBy: {
              createdAt: "desc",
            },
          },
          matrimonialPurchases: {
            orderBy: {
              createdAt: "desc",
            },
            include: {
              matrimonialProfile: {
                select: {
                  id: true,
                  fullName: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!profile) notFound();

  const owner = profile.user;
  const userProfile = owner.profile;
  const subscription = owner.matrimonialSubscriptions[0] ?? null;

  const currentStatus = statusConfig[profile.status] ?? {
    label: profile.status,
    className:
      "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-500",
  };

  const location = [profile.city, profile.state, profile.country]
    .filter(Boolean)
    .join(", ");

  const quickStats = [
    {
      label: "Profile Status",
      value: currentStatus.label,
      icon: ShieldCheck,
      color:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
    },
    {
      label: "Subscriptions",
      value: owner.matrimonialSubscriptions.length.toString(),
      icon: Crown,
      color:
        "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
    },
    {
      label: "Purchases",
      value: owner.matrimonialPurchases.length.toString(),
      icon: Wallet,
      color: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
    },
  ];

  return (
    <main className="min-h-screen space-y-7 bg-[#f7f2e8]/50 p-4 dark:bg-[#1b0909] sm:p-6 lg:p-8">
      {/* Breadcrumb */}
      <div>
        <Link
          href="/admin/matrimonial/matrimonial-profiles"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#a80707] dark:hover:text-[#f2b84b]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to matrimonial profiles
        </Link>
      </div>

      {/* Profile Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c1010] via-[#8d0808] to-[#a80707] p-6 text-white shadow-xl shadow-[#5c1010]/10 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-[#f2b84b]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#f2b84b]/30 bg-white/10 text-[#f2b84b] sm:h-20 sm:w-20">
              <Heart className="h-9 w-9 sm:h-10 sm:w-10" />
            </div>

            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge className="border border-[#f2b84b]/30 bg-[#f2b84b]/15 text-[#ffda91] hover:bg-[#f2b84b]/15">
                  MATRIMONIAL PROFILE
                </Badge>

                <Badge
                  variant="outline"
                  className={`gap-1.5 border-white/20 bg-white/10 text-white`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${currentStatus.dot}`}
                  />
                  {currentStatus.label}
                </Badge>
              </div>

              <h1 className="break-words text-3xl font-bold tracking-tight sm:text-4xl">
                {profile.fullName}
              </h1>

              <p className="mt-2 text-sm text-white/70">
                Profile ID: {profile.id}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/80">
                <span className="flex items-center gap-1.5">
                  <UserRound className="h-4 w-4 text-[#f2b84b]" />
                  {profile.gender}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#f2b84b]" />
                  {location || "Location not provided"}
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-[#f2b84b]" />
                  Joined {dateFormat.format(profile.createdAt)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Button className="border border-white/20 bg-white/10 text-white hover:bg-white/20">
              <Link
                href="/admin/matrimonial/matrimonial-profiles"
                className="flex items-center gap-2"
              >
                <Users className="mr-2 h-4 w-4" />
                All Profiles
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {quickStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.label}
              className="rounded-2xl border-[#e9ddc8] bg-white shadow-sm dark:border-[#51201d] dark:bg-[#2b1110]"
            >
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Moderation */}
      <Card className="overflow-hidden rounded-2xl border-[#e9ddc8] bg-white shadow-sm dark:border-[#51201d] dark:bg-[#2b1110]">
        <div className="border-b border-[#eee4d5] bg-[#faf6ed] px-5 py-4 dark:border-[#51201d] dark:bg-[#220d0c] sm:px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#a80707]/10 p-2.5 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                Profile Moderation
              </h2>
              <p className="text-xs text-muted-foreground">
                Control the visibility and availability of this profile
              </p>
            </div>
          </div>
        </div>

        <CardContent className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-muted-foreground">Current status</p>
              <Badge
                variant="outline"
                className={`mt-2 gap-1.5 rounded-full px-3 py-1.5 ${currentStatus.className}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${currentStatus.dot}`}
                />
                {currentStatus.label}
              </Badge>
            </div>

            <p className="max-w-sm text-xs leading-5 text-muted-foreground">
              Choose a new status and submit to update this member&apos;s
              matrimonial profile visibility.
            </p>
          </div>

          <form
            action={updateMatrimonialStatus}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input type="hidden" name="profileId" value={profile.id} />

            <select
              name="status"
              defaultValue={profile.status}
              className="h-11 flex-1 rounded-xl border border-[#e9ddc8] bg-[#fffdf8] px-4 text-sm outline-none transition focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#51201d] dark:bg-[#200c0b]"
            >
              <option value="DRAFT">Draft</option>
              <option value="ACTIVE">Active</option>
              <option value="HIDDEN">Hidden</option>
              <option value="BLOCKED">Blocked</option>
            </select>

            <Button
              type="submit"
              className="h-11 rounded-xl bg-[#a80707] px-6 text-white hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#250b0a] dark:hover:bg-[#df9f30]"
            >
              <ShieldCheck className="mr-2 h-4 w-4" />
              Update Status
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Account Information */}
      <Section
        title="Account Information"
        description="Registered account details and access information"
        icon={UserRound}
        accent="maroon"
      >
        <Info label="User ID" value={owner.id} />
        <Info label="Username" value={owner.username} />
        <Info label="Email Address" value={owner.email} />
        <Info
          label="Email Verified"
          value={
            owner.emailVerified
              ? dateTimeFormat.format(owner.emailVerified)
              : "Not verified"
          }
        />
        <Info label="Account Active" value={owner.isActive ? "Yes" : "No"} />
        <Info label="Account Role" value={owner.role} />
        <Info
          label="Account Created"
          value={dateTimeFormat.format(owner.createdAt)}
        />
      </Section>

      {/* Matrimonial Profile */}
      <Section
        title="Matrimonial Profile"
        description="Personal, professional, and demographic information"
        icon={Heart}
        accent="gold"
      >
        <Info label="Full Name" value={profile.fullName} />
        <Info label="Gender" value={profile.gender} />
        <Info
          label="Date of Birth"
          value={dateFormat.format(profile.dateOfBirth)}
        />
        <Info label="Religion" value={profile.religion} />
        <Info label="Caste" value={profile.caste} />
        <Info label="Mother Tongue" value={profile.motherTongue} />
        <Info
          label="Height"
          value={profile.heightCm ? `${profile.heightCm} cm` : null}
        />
        <Info label="Marital Status" value={profile.maritalStatus} />
        <Info label="Education" value={profile.education} />
        <Info label="Occupation" value={profile.occupation} />
        <Info label="Annual Income" value={profile.annualIncome} />
        <Info label="City" value={profile.city} />
        <Info label="State" value={profile.state} />
        <Info label="Country" value={profile.country} />
        <Info label="Status" value={profile.status} />
        <Info
          label="Created"
          value={dateTimeFormat.format(profile.createdAt)}
        />
        <Info
          label="Last Updated"
          value={dateTimeFormat.format(profile.updatedAt)}
        />
      </Section>

      {/* About Me */}
      <Section
        title="About Me"
        description="Personal introduction shared by the member"
        icon={FileText}
        accent="orange"
      >
        <div className="rounded-xl border border-[#eee4d5] bg-[#fffdf8] p-4 dark:border-[#51201d] dark:bg-[#200c0b]">
          <p className="whitespace-pre-wrap text-sm leading-7 text-foreground">
            {profile.aboutMe || "No personal introduction provided."}
          </p>
        </div>
      </Section>

      {/* Partner Preferences */}
      <Section
        title="Partner Preferences"
        description="Member's preferred partner requirements"
        icon={Heart}
        accent="gold"
      >
        {profile.partnerPreferences ? (
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-[#eee4d5] bg-[#fffdf8] p-4 text-xs leading-6 text-foreground dark:border-[#51201d] dark:bg-[#200c0b]">
            {JSON.stringify(profile.partnerPreferences, null, 2)}
          </pre>
        ) : (
          <EmptyState message="No partner preferences provided." />
        )}
      </Section>

      {/* Contact and User Profile */}
      <Section
        title="Contact & User Profile"
        description="Contact details saved in the user's general account profile"
        icon={Phone}
        accent="maroon"
      >
        <Info label="Profile Name" value={userProfile?.name} />
        <Info label="Profile Email" value={userProfile?.email} />
        <Info label="Phone Number" value={userProfile?.phone} />
        <Info label="City" value={userProfile?.city} />
        <Info label="State" value={userProfile?.state} />
        <Info label="Country" value={userProfile?.country} />
        <Info label="Postal Code" value={userProfile?.postalCode} />
      </Section>

      {/* Saved Addresses */}
      <Section
        title="Saved Addresses"
        description="Addresses associated with the member's account"
        icon={MapPinned}
        accent="orange"
      >
        {userProfile?.address.length ? (
          <div className="space-y-3">
            {userProfile.address.map((address) => (
              <div
                key={address.id}
                className="rounded-xl border border-[#eee4d5] bg-[#fffdf8] p-4 dark:border-[#51201d] dark:bg-[#200c0b]"
              >
                <div className="mb-2 flex items-center gap-2">
                  <div className="rounded-lg bg-[#c89222]/15 p-2 text-[#9b6d13] dark:text-[#f2b84b]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <p className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                    {address.type}
                  </p>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">
                  {[
                    address.line1,
                    address.line2,
                    address.city,
                    address.state,
                    address.country,
                    address.postalCode,
                  ]
                    .filter(Boolean)
                    .join(", ") || "Address details not provided"}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No saved addresses found." />
        )}
      </Section>

      {/* Subscription */}
      <Section
        title="Matrimonial Subscription"
        description="Latest subscription and membership information"
        icon={Crown}
        accent="gold"
      >
        {subscription ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#e9d5a9] bg-gradient-to-br from-[#fff9e9] to-[#fffdf8] p-5 dark:border-[#705323] dark:from-[#382610] dark:to-[#200c0b]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b6d13] dark:text-[#f2b84b]">
                    Current / Latest Plan
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                    {subscription.planName}
                  </h3>
                </div>

                <Badge
                  variant="outline"
                  className="border-[#c89222]/40 bg-[#c89222]/10 text-[#8b6415] dark:text-[#f2b84b]"
                >
                  {subscription.status}
                </Badge>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <SubscriptionValue
                  icon={IndianRupee}
                  label="Amount"
                  value={formatCurrency(subscription.amount.toString())}
                />
                <SubscriptionValue
                  icon={CalendarDays}
                  label="Starts At"
                  value={dateFormat.format(subscription.startsAt)}
                />
                <SubscriptionValue
                  icon={Clock}
                  label="Expires At"
                  value={dateFormat.format(subscription.expiresAt)}
                />
              </div>
            </div>

            <Info
              label="Payment Reference"
              value={subscription.paymentReference}
            />
            <Info
              label="Subscription Created"
              value={dateTimeFormat.format(subscription.createdAt)}
            />
          </div>
        ) : (
          <EmptyState message="No matrimonial subscription found for this account." />
        )}
      </Section>

      {/* Purchases */}
      <Section
        title="Profile Purchases"
        description="Purchase history associated with this user"
        icon={Wallet}
        accent="orange"
      >
        {owner.matrimonialPurchases.length ? (
          <div className="space-y-3">
            {owner.matrimonialPurchases.map((purchase) => (
              <div
                key={purchase.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#eee4d5] bg-[#fffdf8] p-4 dark:border-[#51201d] dark:bg-[#200c0b] sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="rounded-xl bg-[#a80707]/10 p-3 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                    <Heart className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                      {purchase.matrimonialProfile.fullName}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Purchase ID: {purchase.id}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {dateTimeFormat.format(purchase.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="text-lg font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                    {formatCurrency(purchase.amount.toString())}
                  </p>
                  <Badge
                    variant="outline"
                    className={
                      purchase.status === "PAID"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400"
                        : purchase.status === "PENDING"
                          ? "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-400"
                          : "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }
                  >
                    {purchase.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No matrimonial purchases found." />
        )}
      </Section>
    </main>
  );
}

/* Reusable Components */

function Section({
  title,
  description,
  icon: Icon,
  accent,
  children,
}: {
  title: string;
  description: string;
  icon: typeof Heart;
  accent: "maroon" | "gold" | "orange";
  children: ReactNode;
}) {
  const accentStyles = {
    maroon:
      "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]",
    gold: "bg-[#c89222]/15 text-[#9b6d13] dark:bg-[#c89222]/15 dark:text-[#f2b84b]",
    orange:
      "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400",
  };

  return (
    <Card className="overflow-hidden rounded-2xl border-[#e9ddc8] bg-white shadow-sm dark:border-[#51201d] dark:bg-[#2b1110]">
      <div className="border-b border-[#eee4d5] bg-[#faf6ed] px-5 py-4 dark:border-[#51201d] dark:bg-[#220d0c] sm:px-6">
        <div className="flex items-center gap-3">
          <div className={`rounded-xl p-2.5 ${accentStyles[accent]}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-[#5c201d] dark:text-[#f5dfb1]">
              {title}
            </h2>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>

      <CardContent className="space-y-1 p-5 sm:p-6">{children}</CardContent>
    </Card>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div className="grid gap-1 border-b border-[#eee4d5] py-3 last:border-0 dark:border-[#51201d] sm:grid-cols-[190px_1fr] sm:gap-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="break-words text-sm font-medium text-foreground">
        {value === null || value === undefined || value === ""
          ? "Not provided"
          : String(value)}
      </p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#e9ddc8] bg-[#faf6ed]/60 px-5 py-10 text-center dark:border-[#51201d] dark:bg-[#200c0b]/60">
      <div className="mb-3 rounded-xl bg-[#c89222]/15 p-3 text-[#9b6d13] dark:text-[#f2b84b]">
        <Eye className="h-5 w-5" />
      </div>
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

function SubscriptionValue({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Heart;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-[#c89222]/15 p-2 text-[#9b6d13] dark:text-[#f2b84b]">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
          {value}
        </p>
      </div>
    </div>
  );
}
