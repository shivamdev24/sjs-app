// import type { ReactNode } from "react";
// import Link from "next/link";
// import { notFound, redirect } from "next/navigation";
// import {
//   ArrowLeft,
//   CheckCircle2,
//   Clock,
//   Crown,
//   LockKeyhole,
//   MapPin,
//   Pencil,
//   UserRound,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { canViewFull } from "@/lib/matrimonial/access";
// import {
//   calculateAge,
//   formatDate,
//   formatHeight,
// } from "@/lib/matrimonial/format";
// import { parsePartnerPreferences } from "@/lib/matrimonial/profile-fields";

// export const metadata = {
//   title: "Matrimonial Profile",
//   description: "View a matrimonial profile.",
// };

// type PageProps = {
//   params: Promise<{ id: string }>;
// };

// const STATUS_STYLES: Record<string, string> = {
//   ACTIVE: "bg-green-50 text-green-700 border-green-200",
//   DRAFT: "bg-yellow-50 text-yellow-700 border-yellow-200",
//   PENDING: "bg-blue-50 text-blue-700 border-blue-200",
//   REJECTED: "bg-red-50 text-red-700 border-red-200",
//   INACTIVE: "bg-gray-100 text-gray-600 border-gray-200",
// };

// const STATUS_LABELS: Record<string, string> = {
//   ACTIVE: "Published",
//   DRAFT: "Draft",
//   PENDING: "Under Review",
//   REJECTED: "Rejected",
//   INACTIVE: "Inactive",
// };

// function StatusBadge({ status }: { status: string }) {
//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
//         STATUS_STYLES[status] ?? STATUS_STYLES.INACTIVE
//       }`}
//     >
//       {status === "ACTIVE" ? (
//         <CheckCircle2 className="h-3.5 w-3.5" />
//       ) : (
//         <Clock className="h-3.5 w-3.5" />
//       )}
//       {STATUS_LABELS[status] ?? status}
//     </span>
//   );
// }

// function Section({ title, children }: { title: string; children: ReactNode }) {
//   return (
//     <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
//       <h2 className="text-lg font-bold text-gray-900">{title}</h2>
//       {children}
//     </section>
//   );
// }

// function Detail({
//   label,
//   value,
// }: {
//   label: string;
//   value?: string | number | null;
// }) {
//   if (value === null || value === undefined || value === "") return null;

//   return (
//     <div className="rounded-xl border border-gray-100 bg-white p-4">
//       <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
//         {label}
//       </p>
//       <p className="mt-1 break-words font-semibold text-gray-900">{value}</p>
//     </div>
//   );
// }

// export default async function MatrimonialProfileDetailPage({
//   params,
// }: PageProps) {
//   const { id } = await params;

//   const user = await getCurrentUser();
//   if (!user) redirect("/login");

//   // Step 1: public-safe fields only.
//   const profile = await prisma.matrimonialProfile.findUnique({
//     where: { id },
//     select: {
//       id: true,
//       userId: true,
//       fullName: true,
//       gender: true,
//       dateOfBirth: true,
//       city: true,
//       state: true,
//       country: true,
//       education: true,
//       occupation: true,
//       profileImage: true,
//       status: true,
//       createdAt: true,
//     },
//   });

//   if (!profile) notFound();

//   const isOwner = profile.userId === user.id;

//   // Non-owners can only view published profiles.
//   if (!isOwner && profile.status !== "ACTIVE") notFound();

//   // Owners always see their full profile. Everyone else needs membership access.
//   const hasFullAccess = isOwner || (await canViewFull(user.id, profile.id));

//   // Step 2: private fields, fetched only after the access check passes.
//   const fullProfile = hasFullAccess
//     ? await prisma.matrimonialProfile.findUnique({
//         where: { id: profile.id },
//         select: {
//           religion: true,
//           caste: true,
//           motherTongue: true,
//           heightCm: true,
//           maritalStatus: true,
//           annualIncome: true,
//           aboutMe: true,
//           partnerPreferences: true,
//         },
//       })
//     : null;

//   const age = calculateAge(profile.dateOfBirth);

//   const location = [profile.city, profile.state, profile.country]
//     .filter(Boolean)
//     .join(", ");

//   const preferences = parsePartnerPreferences(fullProfile?.partnerPreferences);
//   const hasPreferences = Object.values(preferences).some(Boolean);

//   return (
//     <main className="min-h-screen bg-gray-50">
//       <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
//         {/* Top bar: back link, plus Edit for the owner */}
//         <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
//           <Link
//             href={
//               isOwner
//                 ? "/dashboard/matrimonial/profile"
//                 : "/dashboard/matrimonial"
//             }
//             className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-orange-600"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             {isOwner ? "My Matrimonial Profile" : "Back to matrimonial"}
//           </Link>

//           {isOwner && (
//             <Link
//               href={`/dashboard/matrimonial/profile/${profile.id}/edit`}
//               className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
//             >
//               <Pencil className="h-4 w-4" />
//               Edit profile
//             </Link>
//           )}
//         </div>

//         {/* Header */}
//         <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
//           <div className="h-36 bg-gradient-to-r from-orange-500 to-amber-400 sm:h-48" />

//           <div className="px-5 pb-7 sm:px-8">
//             <div className="-mt-16 flex flex-col gap-5 sm:-mt-20 sm:flex-row sm:items-end sm:justify-between">
//               <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
//                 <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-orange-50 shadow-md sm:h-40 sm:w-40">
//                   {profile.profileImage ? (
//                     <img
//                       src={profile.profileImage}
//                       alt={profile.fullName}
//                       className="h-full w-full object-cover"
//                     />
//                   ) : (
//                     <UserRound className="h-16 w-16 text-orange-300" />
//                   )}
//                 </div>

//                 <div className="pb-1">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
//                       {profile.fullName}
//                     </h1>

//                     {isOwner && (
//                       <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                         Your Profile
//                       </span>
//                     )}
//                   </div>

//                   <p className="mt-2 text-sm text-gray-500">
//                     {profile.gender} · {age} years old
//                   </p>

//                   {location && (
//                     <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
//                       <MapPin className="h-4 w-4" />
//                       {location}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               {/* Status is only shown to the owner. Others only see ACTIVE profiles. */}
//               {isOwner && (
//                 <div className="pb-1">
//                   <StatusBadge status={profile.status} />
//                 </div>
//               )}
//             </div>
//           </div>
//         </section>

//         {/* Basic information */}
//         <Section title="Basic Information">
//           <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//             <Detail label="Full name" value={profile.fullName} />
//             <Detail label="Gender" value={profile.gender} />
//             <Detail label="Age" value={`${age} years`} />
//             <Detail
//               label="Date of birth"
//               value={hasFullAccess ? formatDate(profile.dateOfBirth) : null}
//             />
//             <Detail label="Location" value={location} />
//             <Detail label="Education" value={profile.education} />
//             <Detail label="Occupation" value={profile.occupation} />
//           </div>
//         </Section>

//         {/* Private details */}
//         {fullProfile ? (
//           <>
//             <Section title="Personal Details">
//               <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//                 <Detail label="Religion" value={fullProfile.religion} />
//                 <Detail label="Caste" value={fullProfile.caste} />
//                 <Detail
//                   label="Mother tongue"
//                   value={fullProfile.motherTongue}
//                 />
//                 <Detail
//                   label="Height"
//                   value={formatHeight(fullProfile.heightCm)}
//                 />
//                 <Detail
//                   label="Marital status"
//                   value={fullProfile.maritalStatus}
//                 />
//                 <Detail
//                   label="Annual income"
//                   value={fullProfile.annualIncome}
//                 />
//               </div>
//             </Section>

//             {fullProfile.aboutMe && (
//               <Section title="About Me">
//                 <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
//                   {fullProfile.aboutMe}
//                 </p>
//               </Section>
//             )}

//             {hasPreferences && (
//               <Section title="Partner Preferences">
//                 <div className="mt-5 grid gap-3 sm:grid-cols-2">
//                   <Detail
//                     label="Preferred age range"
//                     value={preferences.preferredAgeRange}
//                   />
//                   <Detail
//                     label="Preferred city"
//                     value={preferences.preferredCity}
//                   />
//                   <Detail
//                     label="Preferred education"
//                     value={preferences.preferredEducation}
//                   />
//                 </div>

//                 {preferences.notes && (
//                   <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
//                     {preferences.notes}
//                   </p>
//                 )}
//               </Section>
//             )}
//           </>
//         ) : (
//           <section className="mt-7 rounded-2xl border border-orange-100 bg-orange-50 p-6 text-center sm:p-9">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100">
//               <LockKeyhole className="h-6 w-6 text-orange-600" />
//             </div>

//             <h2 className="mt-4 text-xl font-bold text-gray-900">
//               Unlock Full Profile
//             </h2>

//             <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-600">
//               Purchase this individual profile to view personal details, partner
//               preferences, and other available information.
//             </p>

//             <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
//               <Link
//                 href={`/dashboard/matrimonial/profile/${profile.id}/buyprofile`}
//                 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 text-sm font-semibold text-white transition hover:bg-orange-700"
//               >
//                 <LockKeyhole className="h-4 w-4" />
//                 Buy Full Profile
//               </Link>

//               <Link
//                 href="/dashboard/matrimonial/subscription"
//                 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-6 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
//               >
//                 <Crown className="h-4 w-4" />
//                 Explore Membership
//               </Link>
//             </div>
//           </section>
//         )}

//         <p className="mt-6 text-center text-xs text-gray-400">
//           Profile created on {formatDate(profile.createdAt)}
//         </p>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  Heart,
  Sparkles,
  Users,
  ShieldCheck,
  Eye,
  FileText,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "My Matrimonial Profiles",
  description: "View and manage all your matrimonial profiles.",
};

function getAge(dateOfBirth: Date) {
  const today = new Date();
  let age = today.getFullYear() - dateOfBirth.getFullYear();

  if (
    today.getMonth() < dateOfBirth.getMonth() ||
    (today.getMonth() === dateOfBirth.getMonth() &&
      today.getDate() < dateOfBirth.getDate())
  ) {
    age--;
  }

  return age;
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ACTIVE: "border-emerald-200 bg-emerald-50 text-emerald-700",
    DRAFT: "border-amber-200 bg-amber-50 text-amber-700",
    HIDDEN: "border-[#e9e5dc] bg-[#f7f6f2] text-[#77766f]",
    BLOCKED: "border-red-200 bg-red-50 text-red-700",
  };

  const labels: Record<string, string> = {
    ACTIVE: "Published",
    DRAFT: "Draft",
    HIDDEN: "Hidden",
    BLOCKED: "Blocked",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] shadow-sm ${
        styles[status] || styles.HIDDEN
      }`}
    >
      {status === "ACTIVE" ? (
        <CheckCircle2 className="size-3.5" />
      ) : (
        <Clock className="size-3.5" />
      )}
      {labels[status] || status}
    </span>
  );
}

function ProfileDetail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f7f5ef] text-[#9b865c]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#a09b90]">
          {label}
        </p>
        <p className="mt-0.5 truncate text-sm font-medium text-[#424957]">
          {value}
        </p>
      </div>
    </div>
  );
}

function OverviewCard({
  label,
  value,
  description,
  icon,
}: {
  label: string;
  value: number;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-[0_3px_14px_rgba(37,43,56,0.025)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#85847e]">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#252b38]">
            {value}
          </p>
        </div>
        <div className="flex size-11 items-center justify-center rounded-xl bg-[#f5f1e8] text-[#9b865c]">
          {icon}
        </div>
      </div>
      <p className="mt-3 text-xs text-[#a09b90]">{description}</p>
    </div>
  );
}

export default async function MyMatrimonialProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const profiles = await prisma.matrimonialProfile.findMany({
    where: {
      userId: user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const publishedCount = profiles.filter(
    (profile) => profile.status === "ACTIVE",
  ).length;

  const draftCount = profiles.filter(
    (profile) => profile.status === "DRAFT",
  ).length;

  return (
    <main className="min-h-screen bg-[#f7f6f2] pb-16">
      {/* Top navigation */}
      <header className="sticky top-0 z-30 border-b border-[#e9e5dc] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="/dashboard/matrimonial"
            className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#777b83] transition hover:text-[#252b38]"
          >
            <span className="flex size-9 items-center justify-center rounded-xl border border-[#e9e5dc] transition group-hover:border-[#c7ad79] group-hover:bg-[#f8f5ed]">
              <ArrowLeft className="size-4" />
            </span>
            <span>Matrimonial</span>
          </Link>

          <Link
            href="/dashboard/matrimonial/profile/create"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#252b38] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#353d4d]"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">Create New Profile</span>
            <span className="sm:hidden">Create Profile</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[28px] bg-[#252b38] px-6 py-8 text-white shadow-[0_15px_45px_rgba(37,43,56,0.12)] sm:px-9 sm:py-10 lg:px-11">
          <div className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-4 -top-16 size-72 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute bottom-[-130px] right-[20%] size-64 rounded-full bg-[#b59a65]/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5">
                <Sparkles className="size-3.5 text-[#d4bb88]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#e2d5b9]">
                  Your matrimonial space
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px]">
                My Matrimonial
                <span className="block text-[#d5bd8d]">Profiles</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                Everything about your matrimonial profiles, organized in one
                place. Manage your profiles and keep your information up to
                date.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/dashboard/matrimonial/profile/create"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#d2b77e] px-5 text-xs font-bold text-[#252b38] transition hover:bg-[#e0c995]"
                >
                  <Plus className="size-4" />
                  Create a Profile
                </Link>

                <Link
                  href="/dashboard/matrimonial"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Matrimonial
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="relative hidden min-w-[190px] items-center justify-center lg:flex">
              <div className="flex size-44 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                <div className="flex size-32 items-center justify-center rounded-full border border-[#d2b77e]/30 bg-[#d2b77e]/10">
                  <Heart
                    className="size-14 fill-[#d2b77e]/15 text-[#d2b77e]"
                    strokeWidth={1.2}
                  />
                </div>
              </div>
              <Sparkles className="absolute right-5 top-5 size-5 text-[#d2b77e]" />
              <Sparkles className="absolute bottom-7 left-4 size-4 text-white/40" />
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <OverviewCard
            label="Total profiles"
            value={profiles.length}
            description="All profiles created by you"
            icon={<Users className="size-5" />}
          />

          <OverviewCard
            label="Published profiles"
            value={publishedCount}
            description="Visible in the matrimonial marketplace"
            icon={<Eye className="size-5" />}
          />

          <OverviewCard
            label="Draft profiles"
            value={draftCount}
            description="Profiles that are not yet published"
            icon={<FileText className="size-5" />}
          />
        </section>

        {/* Section heading */}
        <div className="mb-5 mt-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <div className="size-1.5 rounded-full bg-[#b59a65]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9b865c]">
                Profile management
              </p>
            </div>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#252b38]">
              Your Profiles
            </h2>

            <p className="mt-1 text-sm text-[#8d8b84]">
              {profiles.length > 0
                ? "Review your profile information and publication status."
                : "Your matrimonial profiles will appear here."}
            </p>
          </div>

          {profiles.length > 0 && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e9e5dc] bg-white px-3.5 py-2 text-xs font-semibold text-[#77766f]">
              <Users className="size-3.5 text-[#9b865c]" />
              {profiles.length} {profiles.length === 1 ? "Profile" : "Profiles"}
            </span>
          )}
        </div>

        {/* Empty state */}
        {profiles.length === 0 ? (
          <section className="overflow-hidden rounded-3xl border border-[#e9e5dc] bg-white shadow-[0_8px_30px_rgba(37,43,56,0.025)]">
            <div className="px-6 py-16 text-center sm:py-20">
              <div className="mx-auto flex size-20 items-center justify-center rounded-3xl border border-[#e9e1d0] bg-[#f8f5ed] text-[#9b865c]">
                <UserRound className="size-9" strokeWidth={1.5} />
              </div>

              <h2 className="mt-6 text-xl font-bold text-[#252b38]">
                Your journey starts here
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#8d8b84]">
                You haven&apos;t created a matrimonial profile yet. Add your
                first profile to introduce yourself and start exploring
                meaningful connections.
              </p>

              <Link
                href="/dashboard/matrimonial/profile/create"
                className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-6 text-xs font-bold text-white shadow-sm transition hover:bg-[#353d4d]"
              >
                Create Your First Profile
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid border-t border-[#eeeae2] bg-[#faf9f6] sm:grid-cols-3">
              <div className="flex items-center justify-center gap-2 px-4 py-4 text-xs font-medium text-[#77766f]">
                <ShieldCheck className="size-4 text-[#9b865c]" />
                Manage your information
              </div>
              <div className="flex items-center justify-center gap-2 border-t border-[#eeeae2] px-4 py-4 text-xs font-medium text-[#77766f] sm:border-l sm:border-t-0">
                <Heart className="size-4 text-[#9b865c]" />
                Create meaningful connections
              </div>
              <div className="flex items-center justify-center gap-2 border-t border-[#eeeae2] px-4 py-4 text-xs font-medium text-[#77766f] sm:border-l sm:border-t-0">
                <Users className="size-4 text-[#9b865c]" />
                Manage multiple profiles
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* Profile cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {profiles.map((profile) => {
                const age = getAge(profile.dateOfBirth);

                const location = [profile.city, profile.state, profile.country]
                  .filter(Boolean)
                  .join(", ");

                return (
                  <article
                    key={profile.id}
                    className="group overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-[0_4px_18px_rgba(37,43,56,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#c7ad79] hover:shadow-[0_16px_38px_rgba(37,43,56,0.09)]"
                  >
                    {/* Profile image */}
                    <div className="relative h-72 overflow-hidden bg-[#f2eee5]">
                      {profile.profileImage ? (
                        <img
                          src={profile.profileImage}
                          alt={profile.fullName}
                          loading="lazy"
                          className="size-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center">
                          <div className="flex size-24 items-center justify-center rounded-full border border-[#d8c8a6]/50 bg-white/60 text-[#b4a27e]">
                            <UserRound className="size-12" strokeWidth={1.2} />
                          </div>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#171b25]/90 via-[#171b25]/10 to-[#171b25]/10" />

                      <div className="absolute left-4 top-4">
                        <StatusBadge status={profile.status} />
                      </div>

                      {profile.status === "ACTIVE" && (
                        <div className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md">
                          <CheckCircle2 className="size-4" />
                        </div>
                      )}

                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#e3c991]">
                          {profile.gender}
                        </p>

                        <h3 className="text-2xl font-bold tracking-tight text-white">
                          {profile.fullName}
                        </h3>

                        <div className="mt-2 flex items-center gap-2 text-sm font-medium text-white/85">
                          <span>{age} years old</span>
                          <span className="size-1 rounded-full bg-white/60" />
                          <span>
                            {profile.maritalStatus ||
                              "Marital status not specified"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Profile details */}
                    <div className="p-5">
                      <div className="grid grid-cols-1 gap-4">
                        <ProfileDetail
                          icon={<MapPin className="size-4" />}
                          label="Location"
                          value={location || "Location not provided"}
                        />

                        <ProfileDetail
                          icon={<GraduationCap className="size-4" />}
                          label="Education"
                          value={profile.education || "Education not provided"}
                        />

                        <ProfileDetail
                          icon={<BriefcaseBusiness className="size-4" />}
                          label="Occupation"
                          value={
                            profile.occupation || "Occupation not provided"
                          }
                        />

                        <ProfileDetail
                          icon={<Heart className="size-4" />}
                          label="Marital status"
                          value={
                            profile.maritalStatus ||
                            "Marital status not provided"
                          }
                        />
                      </div>

                      {/* Footer */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#eeeae2] pt-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#929087]">
                          <CalendarDays className="size-3.5 text-[#a18b5e]" />
                          Created {formatDate(profile.createdAt)}
                        </div>

                        <span
                          className={`text-[10px] font-bold ${
                            profile.status === "ACTIVE"
                              ? "text-emerald-700"
                              : "text-[#929087]"
                          }`}
                        >
                          {profile.status === "ACTIVE"
                            ? "Marketplace visible"
                            : "Not published"}
                        </span>
                      </div>

                      <Link
                        href={`/dashboard/matrimonial/profile/${profile.id}/edit`}
                        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#252b38] text-xs font-bold text-white transition hover:bg-[#353d4d]"
                      >
                        Manage Profile
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Add another profile */}
            <section className="relative mt-8 overflow-hidden rounded-3xl border border-[#e5dac2] bg-[#f8f5ed] p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-16 size-56 rounded-full border border-[#d8c8a6]/40" />
              <div className="pointer-events-none absolute -right-1 -top-8 size-40 rounded-full border border-[#d8c8a6]/40" />

              <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#eae0ca] text-[#92794b]">
                    <Plus className="size-6" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9b865c]">
                      More possibilities
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#252b38]">
                      Want to add another profile?
                    </h3>
                    <p className="mt-1 max-w-xl text-sm leading-6 text-[#77766f]">
                      Create another matrimonial profile without affecting your
                      existing profiles.
                    </p>
                  </div>
                </div>

                <Link
                  href="/dashboard/matrimonial/profile/create"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-6 text-xs font-bold text-white transition hover:bg-[#353d4d]"
                >
                  <Plus className="size-4" />
                  Add New Profile
                </Link>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
