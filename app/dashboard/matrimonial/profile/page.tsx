// import Link from "next/link";
// import { redirect } from "next/navigation";
// import {
//   ArrowLeft,
//   ArrowRight,
//   CalendarDays,
//   Camera,
//   CheckCircle2,
//   Clock,
//   GraduationCap,
//   Heart,
//   MapPin,
//   Pencil,
//   Ruler,
//   ShieldCheck,
//   UserRound,
//   BriefcaseBusiness,
//   Wallet,
//   Languages,
//   Users,
//   AlertCircle,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// export const metadata = {
//   title: "My Matrimonial Profile",
//   description: "View and manage your matrimonial profile.",
// };

// function getAge(dateOfBirth: Date) {
//   const today = new Date();
//   let age = today.getFullYear() - dateOfBirth.getFullYear();

//   const hasBirthdayPassed =
//     today.getMonth() > dateOfBirth.getMonth() ||
//     (today.getMonth() === dateOfBirth.getMonth() &&
//       today.getDate() >= dateOfBirth.getDate());

//   if (!hasBirthdayPassed) age--;

//   return age;
// }

// function formatHeight(heightCm: number | null) {
//   if (!heightCm) return "Not provided";

//   const feet = Math.floor(heightCm / 30.48);
//   const inches = Math.round((heightCm / 2.54) % 12);

//   return `${heightCm} cm (${feet}'${inches}")`;
// }

// function formatDate(date: Date) {
//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//   }).format(date);
// }

// function StatusBadge({ status }: { status: string }) {
//   const styles: Record<string, string> = {
//     ACTIVE: "bg-green-500/10 text-green-700 border-green-500/20",
//     DRAFT: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
//     PENDING: "bg-blue-500/10 text-blue-700 border-blue-500/20",
//     REJECTED: "bg-red-500/10 text-red-700 border-red-500/20",
//     INACTIVE: "bg-muted text-muted-foreground border-border",
//   };

//   const labels: Record<string, string> = {
//     ACTIVE: "Published",
//     DRAFT: "Draft",
//     PENDING: "Under Review",
//     REJECTED: "Rejected",
//     INACTIVE: "Inactive",
//   };

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
//         styles[status] || styles.INACTIVE
//       }`}
//     >
//       {status === "ACTIVE" ? (
//         <CheckCircle2 className="size-3.5" />
//       ) : (
//         <Clock className="size-3.5" />
//       )}
//       {labels[status] || status}
//     </span>
//   );
// }

// function Detail({
//   icon: Icon,
//   label,
//   value,
// }: {
//   icon: React.ElementType;
//   label: string;
//   value?: string | number | null;
// }) {
//   return (
//     <div className="flex items-start gap-3">
//       <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
//         <Icon className="size-4" />
//       </div>

//       <div className="min-w-0">
//         <p className="text-xs text-muted-foreground">{label}</p>
//         <p className="mt-1 break-words text-sm font-medium">
//           {value || "Not provided"}
//         </p>
//       </div>
//     </div>
//   );
// }

// function Section({
//   title,
//   description,
//   children,
// }: {
//   title: string;
//   description?: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
//       <div className="mb-6">
//         <h2 className="font-semibold">{title}</h2>
//         {description && (
//           <p className="mt-1 text-sm text-muted-foreground">{description}</p>
//         )}
//       </div>

//       {children}
//     </section>
//   );
// }

// export default async function MyMatrimonialProfilePage() {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   const profile = await prisma.matrimonialProfile.findUnique({
//     where: {
//       userId: user.id,
//     },
//   });

//   if (!profile) {
//     return (
//       <main className="flex min-h-[80vh] items-center justify-center bg-muted/30 px-4">
//         <div className="w-full max-w-md rounded-3xl border bg-card p-8 text-center shadow-sm">
//           <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
//             <UserRound className="size-8" />
//           </div>

//           <h1 className="text-2xl font-bold">
//             Create your matrimonial profile
//           </h1>

//           <p className="mt-3 text-sm leading-6 text-muted-foreground">
//             You haven't created your matrimonial profile yet. Complete your
//             profile to get started.
//           </p>

//           <Link
//             href="/dashboard/matrimonial/profile/create"
//             className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
//           >
//             Create My Profile
//             <ArrowRight className="size-4" />
//           </Link>

//           <Link
//             href="/dashboard/matrimonial"
//             className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
//           >
//             <ArrowLeft className="size-4" />
//             Back to Matrimonial
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   const preferences =
//     profile.partnerPreferences &&
//     typeof profile.partnerPreferences === "object" &&
//     !Array.isArray(profile.partnerPreferences)
//       ? (profile.partnerPreferences as Record<string, unknown>)
//       : {};

//   const preference = (key: string) => {
//     const value = preferences[key];
//     return typeof value === "string" && value.trim() ? value : "Not specified";
//   };

//   const location = [profile.city, profile.state, profile.country]
//     .filter(Boolean)
//     .join(", ");

//   const statusMessage: Record<string, string> = {
//     DRAFT:
//       "Your profile is saved as a draft. Complete your details and submit it for review.",
//     PENDING:
//       "Your profile is waiting for review. You will be able to see it in the matrimonial feed after approval.",
//     ACTIVE: "Your profile is approved and published.",
//     REJECTED:
//       "Your profile needs attention. Please review your details and contact support.",
//     INACTIVE: "Your profile is currently inactive.",
//   };

//   return (
//     <main className="min-h-screen bg-muted/30 pb-16">
//       {/* Header */}
//       <header className="border-b bg-background">
//         <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
//           <Link
//             href="/dashboard/matrimonial"
//             className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
//           >
//             <ArrowLeft className="size-4" />
//             Matrimonial
//           </Link>

//           <Link
//             href="/dashboard/matrimonial/profile/create"
//             className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
//           >
//             <Pencil className="size-4" />
//             Edit Profile
//           </Link>
//         </div>
//       </header>

//       <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
//         {/* Page heading */}
//         <div className="mb-7">
//           <p className="text-sm font-medium text-primary">My Account</p>
//           <h1 className="mt-1 text-3xl font-bold tracking-tight">
//             My Matrimonial Profile
//           </h1>
//           <p className="mt-2 text-sm text-muted-foreground">
//             Manage your personal information and matrimonial preferences.
//           </p>
//         </div>

//         {/* Profile hero */}
//         <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
//           <div className="h-28 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent sm:h-36" />

//           <div className="px-5 pb-6 sm:px-8">
//             <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
//               <div className="flex items-end gap-4">
//                 <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-card bg-muted sm:size-28">
//                   {profile.profileImage ? (
//                     <img
//                       src={profile.profileImage}
//                       alt={profile.fullName}
//                       className="size-full object-cover"
//                     />
//                   ) : (
//                     <UserRound className="size-12 text-muted-foreground" />
//                   )}
//                 </div>

//                 <div className="pb-1">
//                   <h2 className="text-xl font-bold sm:text-2xl">
//                     {profile.fullName}
//                   </h2>

//                   <p className="mt-1 text-sm text-muted-foreground">
//                     {profile.gender}
//                     {profile.dateOfBirth
//                       ? ` • ${getAge(profile.dateOfBirth)} years`
//                       : ""}
//                   </p>

//                   {location && (
//                     <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
//                       <MapPin className="size-3.5" />
//                       {location}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <StatusBadge status={profile.status} />
//               </div>
//             </div>

//             <div className="mt-6 border-t pt-5">
//               <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-4">
//                 <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
//                 <div>
//                   <p className="text-sm font-semibold">Profile status</p>
//                   <p className="mt-1 text-sm leading-5 text-muted-foreground">
//                     {statusMessage[profile.status] ||
//                       "Your profile status is being updated."}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Profile information */}
//         <div className="mt-7 grid gap-6 lg:grid-cols-3">
//           <div className="space-y-6 lg:col-span-2">
//             <Section
//               title="Personal information"
//               description="Your basic personal and background details."
//             >
//               <div className="grid gap-6 sm:grid-cols-2">
//                 <Detail
//                   icon={CalendarDays}
//                   label="Date of birth"
//                   value={formatDate(profile.dateOfBirth)}
//                 />

//                 <Detail
//                   icon={Heart}
//                   label="Marital status"
//                   value={profile.maritalStatus}
//                 />

//                 <Detail
//                   icon={Ruler}
//                   label="Height"
//                   value={formatHeight(profile.heightCm)}
//                 />

//                 <Detail
//                   icon={Users}
//                   label="Religion"
//                   value={profile.religion}
//                 />

//                 <Detail
//                   icon={Users}
//                   label="Caste / Community"
//                   value={profile.caste}
//                 />

//                 <Detail
//                   icon={Languages}
//                   label="Mother tongue"
//                   value={profile.motherTongue}
//                 />
//               </div>
//             </Section>

//             <Section
//               title="Education & career"
//               description="Your educational and professional background."
//             >
//               <div className="grid gap-6 sm:grid-cols-2">
//                 <Detail
//                   icon={GraduationCap}
//                   label="Education"
//                   value={profile.education}
//                 />

//                 <Detail
//                   icon={BriefcaseBusiness}
//                   label="Occupation"
//                   value={profile.occupation}
//                 />

//                 <Detail
//                   icon={Wallet}
//                   label="Annual income"
//                   value={profile.annualIncome}
//                 />
//               </div>
//             </Section>

//             <Section title="Location" description="Your current location.">
//               <div className="grid gap-6 sm:grid-cols-2">
//                 <Detail icon={MapPin} label="City" value={profile.city} />

//                 <Detail icon={MapPin} label="State" value={profile.state} />

//                 <Detail icon={MapPin} label="Country" value={profile.country} />
//               </div>
//             </Section>

//             <Section
//               title="About me"
//               description="A little introduction about yourself."
//             >
//               {profile.aboutMe ? (
//                 <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
//                   {profile.aboutMe}
//                 </p>
//               ) : (
//                 <p className="text-sm text-muted-foreground">
//                   You haven&apos;t added an introduction yet.
//                 </p>
//               )}
//             </Section>

//             <Section
//               title="Partner preferences"
//               description="Your expectations from a potential partner."
//             >
//               <div className="grid gap-6 sm:grid-cols-2">
//                 <Detail
//                   icon={CalendarDays}
//                   label="Preferred age range"
//                   value={preference("preferredAgeRange")}
//                 />

//                 <Detail
//                   icon={MapPin}
//                   label="Preferred city"
//                   value={preference("preferredCity")}
//                 />

//                 <Detail
//                   icon={GraduationCap}
//                   label="Preferred education"
//                   value={preference("preferredEducation")}
//                 />
//               </div>

//               <div className="mt-6 border-t pt-5">
//                 <p className="text-xs text-muted-foreground">
//                   Additional preferences
//                 </p>
//                 <p className="mt-2 whitespace-pre-wrap text-sm leading-6">
//                   {preference("notes")}
//                 </p>
//               </div>
//             </Section>
//           </div>

//           {/* Sidebar */}
//           <aside className="space-y-6">
//             <section className="rounded-2xl border bg-card p-5 shadow-sm">
//               <h3 className="font-semibold">Profile overview</h3>

//               <div className="mt-5 space-y-4">
//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-muted-foreground">Profile status</span>
//                   <StatusBadge status={profile.status} />
//                 </div>

//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-muted-foreground">Created on</span>
//                   <span className="font-medium">
//                     {formatDate(profile.createdAt)}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-muted-foreground">Last updated</span>
//                   <span className="font-medium">
//                     {formatDate(profile.updatedAt)}
//                   </span>
//                 </div>
//               </div>

//               <Link
//                 href="/dashboard/matrimonial/profile/create"
//                 className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
//               >
//                 <Pencil className="size-4" />
//                 Edit My Profile
//               </Link>
//             </section>

//             <section className="rounded-2xl border bg-card p-5 shadow-sm">
//               <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                 <Camera className="size-5" />
//               </div>

//               <h3 className="mt-4 font-semibold">Profile photo</h3>

//               <p className="mt-2 text-sm leading-6 text-muted-foreground">
//                 A clear profile photo helps make your matrimonial profile more
//                 complete.
//               </p>

//               <Link
//                 href="/dashboard/matrimonial/profile/create"
//                 className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
//               >
//                 Update photo
//                 <ArrowRight className="size-4" />
//               </Link>
//             </section>

//             <section className="rounded-2xl border bg-primary/[0.04] p-5">
//               <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                 <Heart className="size-5" />
//               </div>

//               <h3 className="mt-4 font-semibold">Looking for your match?</h3>

//               <p className="mt-2 text-sm leading-6 text-muted-foreground">
//                 Explore matrimonial profiles and discover potential matches.
//               </p>

//               <Link
//                 href="/dashboard/matrimonial"
//                 className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
//               >
//                 Explore profiles
//                 <ArrowRight className="size-4" />
//               </Link>
//             </section>

//             {profile.status === "DRAFT" && (
//               <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4">
//                 <div className="flex items-start gap-2">
//                   <AlertCircle className="mt-0.5 size-4 shrink-0 text-yellow-600" />
//                   <div>
//                     <p className="text-sm font-semibold">
//                       Complete your profile
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-muted-foreground">
//                       Review your information and submit it for administrative
//                       approval.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </aside>
//         </div>

//         {/* Bottom navigation */}
//         <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center">
//           <div>
//             <h3 className="font-semibold">Want to make changes?</h3>
//             <p className="mt-1 text-sm text-muted-foreground">
//               Keep your information accurate and up to date.
//             </p>
//           </div>

//           <Link
//             href="/dashboard/matrimonial/profile/create"
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
//           >
//             Edit Profile
//             <ArrowRight className="size-4" />
//           </Link>
//         </div>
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
    ACTIVE: "border-green-200 bg-green-50 text-green-700",
    DRAFT: "border-yellow-200 bg-yellow-50 text-yellow-700",
    HIDDEN: "border-gray-200 bg-gray-50 text-gray-600",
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
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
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

  return (
    <main className="min-h-screen bg-muted/30 pb-16">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/dashboard/matrimonial"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Matrimonial
          </Link>

          <Link
            href="/dashboard/matrimonial/profile/create"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            <Plus className="size-4" />
            Create New Profile
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-primary">My Account</p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              My Matrimonial Profiles
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Manage all your matrimonial profiles from one place.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3">
            <UserRound className="size-5 text-primary" />

            <div>
              <p className="text-xl font-bold leading-none">
                {profiles.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Total profiles
              </p>
            </div>
          </div>
        </div>

        {/* Empty state */}
        {profiles.length === 0 ? (
          <section className="rounded-3xl border border-dashed bg-card px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UserRound className="size-8" />
            </div>

            <h2 className="mt-5 text-xl font-bold">
              No matrimonial profiles yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Create your first matrimonial profile to get started. You can
              create and manage multiple profiles from this page.
            </p>

            <Link
              href="/dashboard/matrimonial/profile/create"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Create Your First Profile
              <ArrowRight className="size-4" />
            </Link>
          </section>
        ) : (
          <>
            {/* Profile cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {profiles.map((profile) => {
                const age = getAge(profile.dateOfBirth);

                const location = [profile.city, profile.state, profile.country]
                  .filter(Boolean)
                  .join(", ");

                return (
                  <article
                    key={profile.id}
                    className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden bg-muted">
                      {profile.profileImage ? (
                        <img
                          src={profile.profileImage}
                          alt={profile.fullName}
                          className="size-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center">
                          <UserRound className="size-20 text-muted-foreground/30" />
                        </div>
                      )}

                      <div className="absolute left-3 top-3">
                        <StatusBadge status={profile.status} />
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-white">
                        <h2 className="text-xl font-bold">
                          {profile.fullName}
                        </h2>

                        <p className="mt-1 text-sm text-white/90">
                          {profile.gender} · {age} years old
                        </p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-4 p-5">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <MapPin className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {location || "Location not provided"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <GraduationCap className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {profile.education || "Education not provided"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <BriefcaseBusiness className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {profile.occupation || "Occupation not provided"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <Heart className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {profile.maritalStatus ||
                              "Marital status not provided"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t pt-4">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays className="size-3.5" />
                          {formatDate(profile.createdAt)}
                        </div>

                        <span className="text-xs font-medium text-muted-foreground">
                          {profile.status === "ACTIVE"
                            ? "Visible in marketplace"
                            : "Not published"}
                        </span>
                      </div>

                      <Link
                        href={`/dashboard/matrimonial/profile/${profile.id}`}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                      >
                        View Profile
                        <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Add another profile */}
            <section className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-dashed bg-card p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold">Want to add another profile?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Create another matrimonial profile without affecting your
                  existing profiles.
                </p>
              </div>

              <Link
                href="/dashboard/matrimonial/profile/create"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                <Plus className="size-4" />
                Add New Profile
              </Link>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
