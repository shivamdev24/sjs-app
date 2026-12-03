// import Link from "next/link";
// import { notFound, redirect } from "next/navigation";
// import { ArrowLeft } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";
// import { parsePartnerPreferences } from "@/lib/matrimonial/profile-fields";
// import { DeleteProfileSection, type ProfileFormValues } from "./profileEdit";

// import ProfileEditForm from "./profileEdit";

// export const metadata = {
//   title: "Edit Matrimonial Profile",
//   description: "Update or delete your matrimonial profile.",
// };

// type PageProps = {
//   params: Promise<{ id: string }>;
// };

// export default async function EditMatrimonialProfilePage({
//   params,
// }: PageProps) {
//   const { id } = await params;

//   const user = await getCurrentUser();
//   if (!user) redirect("/login");

//   const profile = await prisma.matrimonialProfile.findUnique({
//     where: { id },
//   });

//   // Only the owner can edit. Everyone else gets a 404.
//   if (!profile || profile.userId !== user.id) notFound();

//   const prefs = parsePartnerPreferences(profile.partnerPreferences);

//   const defaultValues: ProfileFormValues = {
//     fullName: profile.fullName ?? "",
//     gender: profile.gender ?? "",
//     dateOfBirth: profile.dateOfBirth.toISOString().slice(0, 10),
//     heightCm: profile.heightCm ? String(profile.heightCm) : "",
//     maritalStatus: profile.maritalStatus ?? "",
//     religion: profile.religion ?? "",
//     caste: profile.caste ?? "",
//     motherTongue: profile.motherTongue ?? "",
//     education: profile.education ?? "",
//     occupation: profile.occupation ?? "",
//     annualIncome: profile.annualIncome ?? "",
//     city: profile.city ?? "",
//     state: profile.state ?? "",
//     country: profile.country ?? "",
//     aboutMe: profile.aboutMe ?? "",
//     preferredAgeRange: prefs.preferredAgeRange ?? "",
//     preferredCity: prefs.preferredCity ?? "",
//     preferredEducation: prefs.preferredEducation ?? "",
//     notes: prefs.notes ?? "",
//   };

//   return (
//     <main className="min-h-screen bg-gray-50">
//       <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
//         <Link
//           href={`/dashboard/matrimonial/profile/${profile.id}`}
//           className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-orange-600"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to profile
//         </Link>

//         <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
//           Update your profile
//         </h1>
//         <p className="mt-2 text-sm text-gray-500">
//           Changes are saved to your matrimonial profile right away.
//         </p>

//         <div className="mt-8">
//           <ProfileEditForm
//             profileId={profile.id}
//             defaultValues={defaultValues}
//           />
//         </div>

//         <div className="mt-10">
//           <DeleteProfileSection profileId={profile.id} />
//         </div>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Heart, ShieldCheck, Sparkles } from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { parsePartnerPreferences } from "@/lib/matrimonial/profile-fields";
import { DeleteProfileSection, type ProfileFormValues } from "./profileEdit";
import ProfileEditForm from "./profileEdit";

export const metadata = {
  title: "Edit Matrimonial Profile",
  description: "Update or delete your matrimonial profile.",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMatrimonialProfilePage({
  params,
}: PageProps) {
  const { id } = await params;

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const profile = await prisma.matrimonialProfile.findUnique({
    where: { id },
  });

  if (!profile || profile.userId !== user.id) notFound();

  const prefs = parsePartnerPreferences(profile.partnerPreferences);

  const defaultValues: ProfileFormValues = {
    fullName: profile.fullName ?? "",
    gender: profile.gender ?? "",
    dateOfBirth: profile.dateOfBirth.toISOString().slice(0, 10),
    heightCm: profile.heightCm ? String(profile.heightCm) : "",
    maritalStatus: profile.maritalStatus ?? "",
    religion: profile.religion ?? "",
    caste: profile.caste ?? "",
    motherTongue: profile.motherTongue ?? "",
    education: profile.education ?? "",
    occupation: profile.occupation ?? "",
    annualIncome: profile.annualIncome ?? "",
    city: profile.city ?? "",
    state: profile.state ?? "",
    country: profile.country ?? "",
    aboutMe: profile.aboutMe ?? "",
    preferredAgeRange: prefs.preferredAgeRange ?? "",
    preferredCity: prefs.preferredCity ?? "",
    preferredEducation: prefs.preferredEducation ?? "",
    notes: prefs.notes ?? "",
    profileImage: profile.profileImage ?? "",
  };

  return (
    <main className="min-h-screen bg-[#f7f6f2]">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <Link
          href={`/dashboard/matrimonial/profile/${profile.id}`}
          className="group inline-flex items-center gap-2 rounded-full border border-[#e9e5dc] bg-white px-4 py-2.5 text-sm font-semibold text-[#555b66] shadow-sm transition hover:border-[#c7ad79] hover:text-[#8c7549]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to profile
        </Link>

        <section className="relative mt-6 overflow-hidden rounded-[28px] bg-[#252b38] px-6 py-8 text-white shadow-xl shadow-[#252b38]/10 sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-12 h-48 w-48 rounded-full border border-[#c7ad79]/20" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-[#c7ad79]/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c7ad79]/30 bg-[#c7ad79]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#e1c995]">
              <Sparkles className="h-3.5 w-3.5" />
              YOUR MATRIMONIAL PROFILE
            </div>

            <div className="mt-5 flex items-start gap-4">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#c7ad79]/30 bg-white/5 sm:flex">
                <Heart className="h-7 w-7 text-[#d5bc89]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Update your profile
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Keep your details current and make your matrimonial profile
                  more meaningful. Your changes will be saved to your profile.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white/75">
                <ShieldCheck className="h-4 w-4 text-[#d5bc89]" />
                Private and secure
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white/75">
                <Heart className="h-4 w-4 text-[#d5bc89]" />
                Your preferences matter
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_270px] lg:items-start">
          <div className="min-w-0">
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b865c]">
                Profile settings
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#252b38]">
                Your information
              </h2>
              <p className="mt-1 text-sm text-[#777b84]">
                Review and update the details below.
              </p>
            </div>

            <ProfileEditForm
              profileId={profile.id}
              defaultValues={defaultValues}
            />

            <div className="mt-8">
              <DeleteProfileSection profileId={profile.id} />
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-8">
            <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4efe4] text-[#9b865c]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-bold text-[#252b38]">
                Your privacy matters
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777b84]">
                Your profile information is managed securely. Only share
                information you are comfortable including in your matrimonial
                profile.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4efe4] text-[#9b865c]">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-bold text-[#252b38]">
                Make a good impression
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777b84]">
                Complete and accurate details help other members understand your
                background, interests, and partner preferences.
              </p>
            </div>

            <div className="rounded-2xl bg-[#252b38] p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#d5bc89]">
                A little reminder
              </p>
              <p className="mt-3 text-sm leading-6 text-white/75">
                Take a moment to review your information before saving your
                changes.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
