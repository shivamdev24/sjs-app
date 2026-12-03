// import Link from "next/link";
// import type { ReactNode } from "react";
// import type { LucideIcon } from "lucide-react";
// import {
//   ArrowLeft,
//   UserRound,
//   GraduationCap,
//   MapPin,
//   Heart,
//   Camera,
//   ShieldCheck,
//   CheckCircle2,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { redirect } from "next/navigation";
// import { saveMatrimonialProfile } from "@/actions/matrimonial/profile";

// export const metadata = {
//   title: "Create Matrimonial Profile",
//   description: "Create your matrimonial profile.",
// };

// const inputClass =
//   "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

// const labelClass = "mb-2 block text-sm font-medium";

// function Section({
//   icon: Icon,
//   title,
//   description,
//   children,
// }: {
//   icon: LucideIcon;
//   title: string;
//   description: string;
//   children: ReactNode;
// }) {
//   return (
//     <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
//       <div className="mb-6 flex items-start gap-3">
//         <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
//           <Icon className="size-5" />
//         </div>

//         <div>
//           <h2 className="font-semibold">{title}</h2>
//           <p className="mt-1 text-sm text-muted-foreground">{description}</p>
//         </div>
//       </div>

//       {children}
//     </section>
//   );
// }

// function Field({
//   label,
//   name,
//   placeholder,
//   required,
//   type = "text",
//   defaultValue,
// }: {
//   label: string;
//   name: string;
//   placeholder?: string;
//   required?: boolean;
//   type?: string;
//   defaultValue?: string | number | null;
// }) {
//   return (
//     <div>
//       <label className={labelClass} htmlFor={name}>
//         {label}
//         {required && <span className="ml-1 text-destructive">*</span>}
//       </label>

//       <input
//         id={name}
//         name={name}
//         type={type}
//         required={required}
//         placeholder={placeholder}
//         defaultValue={defaultValue ?? ""}
//         className={inputClass}
//       />
//     </div>
//   );
// }

// function SelectField({
//   label,
//   name,
//   options,
//   required,
//   defaultValue,
// }: {
//   label: string;
//   name: string;
//   options: string[];
//   required?: boolean;
//   defaultValue?: string | null;
// }) {
//   return (
//     <div>
//       <label className={labelClass} htmlFor={name}>
//         {label}
//         {required && <span className="ml-1 text-destructive">*</span>}
//       </label>

//       <select
//         id={name}
//         name={name}
//         required={required}
//         defaultValue={defaultValue ?? ""}
//         className={inputClass}
//       >
//         <option value="">Select {label.toLowerCase()}</option>

//         {options.map((option) => (
//           <option key={option} value={option}>
//             {option}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// }

// export default async function CreateMatrimonialProfilePage() {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }
//   const profile = await prisma.matrimonialProfile.findFirst({
//     where: {
//       userId: user.id,
//     },
//   });

//   const preferences =
//     profile?.partnerPreferences &&
//     typeof profile.partnerPreferences === "object" &&
//     !Array.isArray(profile.partnerPreferences)
//       ? profile.partnerPreferences
//       : {};

//   const getPreference = (key: string) => {
//     const value = (preferences as Record<string, unknown>)[key];
//     return typeof value === "string" ? value : "";
//   };

//   return (
//     <main className="min-h-screen bg-muted/30 pb-16">
//       {/* Header */}
//       <header className="border-b bg-background">
//         <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
//           <Link
//             href="/dashboard/matrimonial"
//             className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
//           >
//             <ArrowLeft className="size-4" />
//             Back to Matrimonial
//           </Link>

//           <span className="text-sm font-semibold">Matrimonial Profile</span>
//         </div>
//       </header>

//       <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
//         {/* Introduction */}
//         <div className="mb-8">
//           <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
//             <Heart className="size-3.5" />
//             Your journey starts here
//           </div>

//           <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
//             {profile ? "Update your profile" : "Create your profile"}
//           </h1>

//           <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
//             Share information about yourself, your background and the partner
//             you are looking for.
//           </p>
//         </div>

//         {/* Privacy notice */}
//         <div className="mb-8 rounded-2xl border bg-card p-5">
//           <div className="flex items-center gap-3">
//             <div className="flex size-10 items-center justify-center rounded-xl bg-green-500/10 text-green-600">
//               <ShieldCheck className="size-5" />
//             </div>

//             <div>
//               <p className="text-sm font-semibold">
//                 Your information is protected
//               </p>
//               <p className="mt-1 text-xs text-muted-foreground">
//                 Your profile will remain a draft until it is reviewed and
//                 approved.
//               </p>
//             </div>
//           </div>
//         </div>

//         <form action={saveMatrimonialProfile} className="space-y-6">
//           {/* Personal details */}
//           <Section
//             icon={UserRound}
//             title="Personal information"
//             description="Start with your basic details."
//           >
//             <div className="grid gap-5 sm:grid-cols-2">
//               <Field
//                 label="Full name"
//                 name="fullName"
//                 placeholder="Enter your full name"
//                 required
//                 defaultValue={profile?.fullName}
//               />

//               <SelectField
//                 label="Gender"
//                 name="gender"
//                 required
//                 options={["Male", "Female", "Other"]}
//                 defaultValue={profile?.gender}
//               />

//               <Field
//                 label="Date of birth"
//                 name="dateOfBirth"
//                 type="date"
//                 required
//                 defaultValue={
//                   profile?.dateOfBirth
//                     ? profile.dateOfBirth.toISOString().slice(0, 10)
//                     : ""
//                 }
//               />

//               <SelectField
//                 label="Marital status"
//                 name="maritalStatus"
//                 options={[
//                   "Never Married",
//                   "Divorced",
//                   "Widowed",
//                   "Awaiting Divorce",
//                 ]}
//                 defaultValue={profile?.maritalStatus}
//               />

//               <Field
//                 label="Height (cm)"
//                 name="heightCm"
//                 type="number"
//                 placeholder="e.g. 175"
//                 defaultValue={profile?.heightCm}
//               />

//               <Field
//                 label="Mother tongue"
//                 name="motherTongue"
//                 placeholder="e.g. Hindi"
//                 defaultValue={profile?.motherTongue}
//               />

//               <Field
//                 label="Religion"
//                 name="religion"
//                 placeholder="Enter religion"
//                 defaultValue={profile?.religion}
//               />

//               <Field
//                 label="Caste / Community"
//                 name="caste"
//                 placeholder="Enter caste or community"
//                 defaultValue={profile?.caste}
//               />
//             </div>
//           </Section>

//           {/* Education */}
//           <Section
//             icon={GraduationCap}
//             title="Education & career"
//             description="Tell us about your professional background."
//           >
//             <div className="grid gap-5 sm:grid-cols-2">
//               <Field
//                 label="Highest education"
//                 name="education"
//                 placeholder="e.g. B.Tech, MBA, Graduation"
//                 defaultValue={profile?.education}
//               />

//               <Field
//                 label="Occupation"
//                 name="occupation"
//                 placeholder="e.g. Software Engineer"
//                 defaultValue={profile?.occupation}
//               />

//               <Field
//                 label="Annual income"
//                 name="annualIncome"
//                 placeholder="e.g. ₹5–10 LPA"
//                 defaultValue={profile?.annualIncome}
//               />
//             </div>
//           </Section>

//           {/* Location */}
//           <Section
//             icon={MapPin}
//             title="Location"
//             description="Where are you currently based?"
//           >
//             <div className="grid gap-5 sm:grid-cols-2">
//               <Field
//                 label="City"
//                 name="city"
//                 placeholder="Enter city"
//                 defaultValue={profile?.city}
//               />

//               <Field
//                 label="State"
//                 name="state"
//                 placeholder="Enter state"
//                 defaultValue={profile?.state}
//               />

//               <Field
//                 label="Country"
//                 name="country"
//                 placeholder="Enter country"
//                 defaultValue={profile?.country}
//               />
//             </div>
//           </Section>

//           {/* About */}
//           <Section
//             icon={UserRound}
//             title="About yourself"
//             description="Introduce yourself to potential matches."
//           >
//             <div>
//               <label className={labelClass} htmlFor="aboutMe">
//                 About me
//               </label>

//               <textarea
//                 id="aboutMe"
//                 name="aboutMe"
//                 rows={5}
//                 maxLength={1500}
//                 placeholder="Tell us about your personality, interests, family and lifestyle..."
//                 defaultValue={profile?.aboutMe ?? ""}
//                 className={`${inputClass} resize-y`}
//               />
//             </div>
//           </Section>

//           {/* Partner preferences */}
//           <Section
//             icon={Heart}
//             title="Partner preferences"
//             description="Describe the kind of partner you are looking for."
//           >
//             <div className="grid gap-5 sm:grid-cols-2">
//               <Field
//                 label="Preferred age range"
//                 name="preferredAgeRange"
//                 placeholder="e.g. 25–30"
//                 defaultValue={getPreference("preferredAgeRange")}
//               />

//               <Field
//                 label="Preferred city"
//                 name="preferredCity"
//                 placeholder="e.g. Delhi, Mumbai"
//                 defaultValue={getPreference("preferredCity")}
//               />

//               <Field
//                 label="Preferred education"
//                 name="preferredEducation"
//                 placeholder="e.g. Graduate or above"
//                 defaultValue={getPreference("preferredEducation")}
//               />
//             </div>

//             <div className="mt-5">
//               <label className={labelClass} htmlFor="partnerNotes">
//                 Additional preferences
//               </label>

//               <textarea
//                 id="partnerNotes"
//                 name="partnerNotes"
//                 rows={4}
//                 placeholder="Any other preferences you would like to mention..."
//                 defaultValue={getPreference("notes")}
//                 className={`${inputClass} resize-y`}
//               />
//             </div>
//           </Section>

//           {/* Photo */}
//           <Section
//             icon={Camera}
//             title="Profile photo"
//             description="Add a photo to make your profile more personal."
//           >
//             <Field
//               label="Profile image URL"
//               name="profileImage"
//               type="url"
//               placeholder="https://example.com/your-photo.jpg"
//               defaultValue={profile?.profileImage}
//             />

//             {profile?.profileImage && (
//               <div className="mt-4 flex items-center gap-3">
//                 <img
//                   src={profile.profileImage}
//                   alt="Current profile"
//                   className="size-16 rounded-xl border object-cover"
//                 />

//                 <span className="text-sm text-muted-foreground">
//                   Current profile photo
//                 </span>
//               </div>
//             )}

//             <p className="mt-2 text-xs text-muted-foreground">
//               This version accepts an image URL. Direct image uploads can be
//               integrated with your storage provider.
//             </p>
//           </Section>

//           {/* Submit */}
//           <section className="rounded-2xl border bg-card p-5 sm:p-6">
//             <div className="mb-5 flex items-start gap-3">
//               <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" />

//               <div>
//                 <p className="text-sm font-semibold">
//                   Ready to save your profile?
//                 </p>
//                 <p className="mt-1 text-xs leading-5 text-muted-foreground">
//                   You can update your information later. Your profile will not
//                   become publicly active automatically.
//                 </p>
//               </div>
//             </div>

//             <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//               <Link
//                 href="/dashboard/matrimonial"
//                 className="inline-flex items-center justify-center rounded-xl border px-5 py-3 text-sm font-medium hover:bg-muted"
//               >
//                 Cancel
//               </Link>

//               <button
//                 type="submit"
//                 className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
//               >
//                 {profile ? "New profile" : "Save profile"}
//               </button>
//             </div>
//           </section>
//         </form>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  UserRound,
  GraduationCap,
  MapPin,
  Heart,
  Camera,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  BriefcaseBusiness,
  LockKeyhole,
  Info,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { saveMatrimonialProfile } from "@/actions/matrimonial/profile";

export const metadata = {
  title: "Create Matrimonial Profile",
  description: "Create your matrimonial profile.",
};

const inputClass =
  "w-full rounded-xl border border-[#e9e5dc] bg-white px-4 py-3 text-sm text-[#252b38] outline-none transition placeholder:text-[#aaa69d] hover:border-[#d2c9b7] focus:border-[#9b865c] focus:ring-4 focus:ring-[#9b865c]/10";

const labelClass = "mb-2 block text-sm font-semibold text-[#41434a]";

function Section({
  icon: Icon,
  title,
  description,
  step,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  step: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#e9e5dc] bg-white shadow-[0_8px_30px_rgba(37,43,56,0.035)]">
      <div className="border-b border-[#f0ede7] px-5 py-5 sm:px-7">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#f5f1e8] text-[#9b865c]">
            <Icon className="size-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-[#252b38] sm:text-lg">
                {title}
              </h2>
              <span className="rounded-full bg-[#f7f6f2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9b865c]">
                {step}
              </span>
            </div>
            <p className="text-sm leading-6 text-[#85847f]">{description}</p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">{children}</div>
    </section>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
  type = "text",
  defaultValue,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  type?: string;
  defaultValue?: string | number | null;
}) {
  return (
    <div className="min-w-0">
      <label className={labelClass} htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue ?? ""}
        className={inputClass}
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  defaultValue?: string | null;
}) {
  return (
    <div className="min-w-0">
      <label className={labelClass} htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <select
        id={name}
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        className={`${inputClass} appearance-none`}
      >
        <option value="">Select {label.toLowerCase()}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({
  label,
  name,
  placeholder,
  defaultValue,
  rows = 4,
  maxLength,
}: {
  label: string;
  name: string;
  placeholder: string;
  defaultValue?: string;
  rows?: number;
  maxLength?: number;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        defaultValue={defaultValue ?? ""}
        className={`${inputClass} resize-y leading-6`}
      />
    </div>
  );
}

export default async function CreateMatrimonialProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await prisma.matrimonialProfile.findFirst({
    where: {
      userId: user.id,
    },
  });

  const preferences =
    profile?.partnerPreferences &&
    typeof profile.partnerPreferences === "object" &&
    !Array.isArray(profile.partnerPreferences)
      ? profile.partnerPreferences
      : {};

  const getPreference = (key: string) => {
    const value = (preferences as Record<string, unknown>)[key];
    return typeof value === "string" ? value : "";
  };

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
            <span className="hidden sm:inline">Back to Matrimonial</span>
            <span className="sm:hidden">Back</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-[#252b38] text-[#d2b77e]">
              <Heart className="size-4" />
            </div>
            <span className="text-sm font-bold tracking-tight text-[#252b38]">
              Matrimonial
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-[2rem] bg-[#252b38] px-6 py-8 text-white shadow-[0_18px_45px_rgba(37,43,56,0.12)] sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-28 size-80 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-4 -top-16 size-56 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-32 right-36 size-64 rounded-full bg-[#c7ad79]/[0.07] blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d2b77e]/25 bg-[#d2b77e]/10 px-3 py-1.5 text-xs font-semibold text-[#e3cc9d]">
              <Sparkles className="size-3.5" />
              {profile
                ? "Keep your profile up to date"
                : "Your journey starts here"}
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px]">
              {profile
                ? "Update your profile"
                : "Create your matrimonial profile"}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Share your story, background and preferences to help discover
              meaningful connections with the right people.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-white/65">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-[#d2b77e]" />
                Privacy-conscious
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#d2b77e]" />
                Easy to update
              </span>
              <span className="inline-flex items-center gap-2">
                <Heart className="size-4 text-[#d2b77e]" />
                Meaningful matches
              </span>
            </div>
          </div>
        </section>

        {/* Form introduction and privacy */}
        <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#f5f1e8] text-[#9b865c]">
                <UserRound className="size-5" />
              </div>
              <div>
                <p className="font-bold text-[#252b38]">Your profile details</p>
                <p className="mt-1 text-xs text-[#85847f]">
                  Complete the sections below to build your profile.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#dfe9df] bg-[#f5faf4] p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-green-700" />
              <div>
                <p className="text-sm font-bold text-[#315b3b]">
                  Your information is protected
                </p>
                <p className="mt-1 text-xs leading-5 text-[#66806b]">
                  Your profile remains a draft until it is reviewed and
                  approved.
                </p>
              </div>
            </div>
          </div>
        </div>

        <form action={saveMatrimonialProfile} className="space-y-6">
          {/* Personal details */}
          <Section
            icon={UserRound}
            title="Personal information"
            description="Start with your basic details and identity."
            step="01"
          >
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <Field
                label="Full name"
                name="fullName"
                placeholder="Enter your full name"
                required
                defaultValue={profile?.fullName}
              />

              <SelectField
                label="Gender"
                name="gender"
                required
                options={["Male", "Female", "Other"]}
                defaultValue={profile?.gender}
              />

              <Field
                label="Date of birth"
                name="dateOfBirth"
                type="date"
                required
                defaultValue={
                  profile?.dateOfBirth
                    ? profile.dateOfBirth.toISOString().slice(0, 10)
                    : ""
                }
              />

              <SelectField
                label="Marital status"
                name="maritalStatus"
                options={[
                  "Never Married",
                  "Divorced",
                  "Widowed",
                  "Awaiting Divorce",
                ]}
                defaultValue={profile?.maritalStatus}
              />

              <Field
                label="Height (cm)"
                name="heightCm"
                type="number"
                placeholder="e.g. 175"
                defaultValue={profile?.heightCm}
              />

              <Field
                label="Mother tongue"
                name="motherTongue"
                placeholder="e.g. Hindi"
                defaultValue={profile?.motherTongue}
              />

              <Field
                label="Religion"
                name="religion"
                placeholder="Enter religion"
                defaultValue={profile?.religion}
              />

              <Field
                label="Caste / Community"
                name="caste"
                placeholder="Enter caste or community"
                defaultValue={profile?.caste}
              />
            </div>
          </Section>

          {/* Education */}
          <Section
            icon={GraduationCap}
            title="Education & career"
            description="Give potential matches an idea of your educational and professional background."
            step="02"
          >
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <Field
                label="Highest education"
                name="education"
                placeholder="e.g. B.Tech, MBA, Graduation"
                defaultValue={profile?.education}
              />

              <Field
                label="Occupation"
                name="occupation"
                placeholder="e.g. Software Engineer"
                defaultValue={profile?.occupation}
              />

              <Field
                label="Annual income"
                name="annualIncome"
                placeholder="e.g. ₹5–10 LPA"
                defaultValue={profile?.annualIncome}
              />
            </div>
          </Section>

          {/* Location */}
          <Section
            icon={MapPin}
            title="Location"
            description="Add your current residential location."
            step="03"
          >
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <Field
                label="City"
                name="city"
                placeholder="Enter city"
                defaultValue={profile?.city}
              />

              <Field
                label="State"
                name="state"
                placeholder="Enter state"
                defaultValue={profile?.state}
              />

              <Field
                label="Country"
                name="country"
                placeholder="Enter country"
                defaultValue={profile?.country}
              />
            </div>
          </Section>

          {/* About */}
          <Section
            icon={UserRound}
            title="About yourself"
            description="A genuine introduction helps others understand who you are."
            step="04"
          >
            <TextAreaField
              label="About me"
              name="aboutMe"
              rows={6}
              maxLength={1500}
              placeholder="Tell us about your personality, interests, family and lifestyle..."
              defaultValue={profile?.aboutMe ?? ""}
            />
            <p className="mt-2 text-xs text-[#99968e]">
              Maximum 1,500 characters. Keep it authentic and meaningful.
            </p>
          </Section>

          {/* Partner preferences */}
          <Section
            icon={Heart}
            title="Partner preferences"
            description="Share what you value in a life partner."
            step="05"
          >
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <Field
                label="Preferred age range"
                name="preferredAgeRange"
                placeholder="e.g. 25–30"
                defaultValue={getPreference("preferredAgeRange")}
              />

              <Field
                label="Preferred city"
                name="preferredCity"
                placeholder="e.g. Delhi, Mumbai"
                defaultValue={getPreference("preferredCity")}
              />

              <Field
                label="Preferred education"
                name="preferredEducation"
                placeholder="e.g. Graduate or above"
                defaultValue={getPreference("preferredEducation")}
              />
            </div>

            <div className="mt-6">
              <TextAreaField
                label="Additional preferences"
                name="partnerNotes"
                rows={4}
                placeholder="Any other preferences you would like to mention..."
                defaultValue={getPreference("notes")}
              />
            </div>
          </Section>

          {/* Photo */}
          {/* <Section
            icon={Camera}
            title="Profile photo"
            description="A profile photo makes your introduction more personal."
            step="06"
          >
            <div className="grid gap-5 md:grid-cols-[1fr_220px]">
              <div>
                <Field
                  label="Profile image URL"
                  name="profileImage"
                  type="url"
                  placeholder="https://example.com/your-photo.jpg"
                  defaultValue={profile?.profileImage}
                />

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f7f6f2] p-3">
                  <Info className="mt-0.5 size-4 shrink-0 text-[#9b865c]" />
                  <p className="text-xs leading-5 text-[#85847f]">
                    This version accepts an image URL. Direct image uploads can
                    be integrated with your storage provider.
                  </p>
                </div>
              </div>

              <div className="flex min-h-36 flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9d2c4] bg-[#faf9f6] p-4 text-center">
                {profile?.profileImage ? (
                  <>
                    <img
                      src={profile.profileImage}
                      alt="Current profile"
                      className="size-20 rounded-2xl border border-[#e9e5dc] object-cover shadow-sm"
                    />
                    <span className="mt-3 text-xs font-semibold text-[#77766f]">
                      Current profile photo
                    </span>
                  </>
                ) : (
                  <>
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f0eadf] text-[#9b865c]">
                      <Camera className="size-5" />
                    </div>
                    <p className="mt-3 text-xs font-semibold text-[#77766f]">
                      Add your photo URL
                    </p>
                    <p className="mt-1 text-[11px] text-[#aaa69d]">
                      A clear photo is recommended
                    </p>
                  </>
                )}
              </div>
            </div>
          </Section> */}

          <Section
            icon={Camera}
            title="Profile photo"
            description="Upload a clear photo to make your matrimonial profile more personal."
            step="06"
          >
            <div className="grid gap-5 md:grid-cols-[1fr_220px]">
              <div>
                <label className={labelClass} htmlFor="profileImage">
                  Upload profile photo
                </label>

                <input
                  id="profileImage"
                  name="profileImage"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-[#f0eadf] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#806b43]`}
                />

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f7f6f2] p-3">
                  <Info className="mt-0.5 size-4 shrink-0 text-[#9b865c]" />
                  <p className="text-xs leading-5 text-[#85847f]">
                    JPEG, PNG, WebP and AVIF formats are supported. Maximum file
                    size is 5 MB.
                  </p>
                </div>
              </div>

              <div className="flex min-h-36 flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9d2c4] bg-[#faf9f6] p-4 text-center">
                {profile?.profileImage ? (
                  <>
                    <img
                      src={profile.profileImage}
                      alt="Current profile"
                      className="size-20 rounded-2xl border border-[#e9e5dc] object-cover shadow-sm"
                    />
                    <span className="mt-3 text-xs font-semibold text-[#77766f]">
                      Current profile photo
                    </span>
                  </>
                ) : (
                  <>
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f0eadf] text-[#9b865c]">
                      <Camera className="size-5" />
                    </div>
                    <p className="mt-3 text-xs font-semibold text-[#77766f]">
                      No photo uploaded
                    </p>
                    <p className="mt-1 text-[11px] text-[#aaa69d]">
                      Choose a photo above
                    </p>
                  </>
                )}
              </div>
            </div>
          </Section>

          {/* Submit */}
          <section className="overflow-hidden rounded-3xl border border-[#e9e5dc] bg-white shadow-[0_8px_30px_rgba(37,43,56,0.035)]">
            <div className="p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <CheckCircle2 className="size-5" />
                </div>

                <div>
                  <h2 className="font-bold text-[#252b38]">
                    Ready to save your profile?
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-[#85847f]">
                    You can update your information later. Your profile will not
                    become publicly active automatically.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#f0ede7] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/dashboard/matrimonial"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e9e5dc] px-5 py-3 text-sm font-semibold text-[#77766f] transition hover:border-[#c7ad79] hover:bg-[#faf9f6] hover:text-[#252b38]"
                >
                  <ArrowLeft className="size-4" />
                  Cancel
                </Link>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#252b38] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#252b38]/10 transition hover:bg-[#343c4d] focus:outline-none focus:ring-4 focus:ring-[#9b865c]/20"
                >
                  {profile ? "Save changes" : "Save profile"}
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </section>
        </form>

        <div className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-[#99968e]">
          <LockKeyhole className="size-3.5" />
          Your information is handled securely.
        </div>
      </div>
    </main>
  );
}
