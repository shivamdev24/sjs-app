import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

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

  // Only the owner can edit. Everyone else gets a 404.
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
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
        <Link
          href={`/dashboard/matrimonial/profile/${profile.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-orange-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to profile
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
          Update your profile
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Changes are saved to your matrimonial profile right away.
        </p>

        <div className="mt-8">
          <ProfileEditForm
            profileId={profile.id}
            defaultValues={defaultValues}
          />
        </div>

        <div className="mt-10">
          <DeleteProfileSection profileId={profile.id} />
        </div>
      </div>
    </main>
  );
}
