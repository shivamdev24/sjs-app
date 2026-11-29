import type { ReactNode } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Crown,
  LockKeyhole,
  MapPin,
  Pencil,
  UserRound,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { canViewFull } from "@/lib/matrimonial/access";
import {
  calculateAge,
  formatDate,
  formatHeight,
} from "@/lib/matrimonial/format";
import { parsePartnerPreferences } from "@/lib/matrimonial/profile-fields";

export const metadata = {
  title: "Matrimonial Profile",
  description: "View a matrimonial profile.",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: "bg-green-50 text-green-700 border-green-200",
  DRAFT: "bg-yellow-50 text-yellow-700 border-yellow-200",
  PENDING: "bg-blue-50 text-blue-700 border-blue-200",
  REJECTED: "bg-red-50 text-red-700 border-red-200",
  INACTIVE: "bg-gray-100 text-gray-600 border-gray-200",
};

const STATUS_LABELS: Record<string, string> = {
  ACTIVE: "Published",
  DRAFT: "Draft",
  PENDING: "Under Review",
  REJECTED: "Rejected",
  INACTIVE: "Inactive",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        STATUS_STYLES[status] ?? STATUS_STYLES.INACTIVE
      }`}
    >
      {status === "ACTIVE" ? (
        <CheckCircle2 className="h-3.5 w-3.5" />
      ) : (
        <Clock className="h-3.5 w-3.5" />
      )}
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      {children}
    </section>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  if (value === null || value === undefined || value === "") return null;

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="mt-1 break-words font-semibold text-gray-900">{value}</p>
    </div>
  );
}

export default async function MatrimonialProfileDetailPage({
  params,
}: PageProps) {
  const { id } = await params;

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  // Step 1: public-safe fields only.
  const profile = await prisma.matrimonialProfile.findUnique({
    where: { id },
    select: {
      id: true,
      userId: true,
      fullName: true,
      gender: true,
      dateOfBirth: true,
      city: true,
      state: true,
      country: true,
      education: true,
      occupation: true,
      profileImage: true,
      status: true,
      createdAt: true,
    },
  });

  if (!profile) notFound();

  const isOwner = profile.userId === user.id;

  // Non-owners can only view published profiles.
  if (!isOwner && profile.status !== "ACTIVE") notFound();

  // Owners always see their full profile. Everyone else needs membership access.
  const hasFullAccess = isOwner || (await canViewFull(user.id, profile.id));

  // Step 2: private fields, fetched only after the access check passes.
  const fullProfile = hasFullAccess
    ? await prisma.matrimonialProfile.findUnique({
        where: { id: profile.id },
        select: {
          religion: true,
          caste: true,
          motherTongue: true,
          heightCm: true,
          maritalStatus: true,
          annualIncome: true,
          aboutMe: true,
          partnerPreferences: true,
        },
      })
    : null;

  const age = calculateAge(profile.dateOfBirth);

  const location = [profile.city, profile.state, profile.country]
    .filter(Boolean)
    .join(", ");

  const preferences = parsePartnerPreferences(fullProfile?.partnerPreferences);
  const hasPreferences = Object.values(preferences).some(Boolean);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Top bar: back link, plus Edit for the owner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={
              isOwner
                ? "/dashboard/matrimonial/profile"
                : "/dashboard/matrimonial"
            }
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-orange-600"
          >
            <ArrowLeft className="h-4 w-4" />
            {isOwner ? "My Matrimonial Profile" : "Back to matrimonial"}
          </Link>

          {isOwner && (
            <Link
              href={`/dashboard/matrimonial/profile/${profile.id}/edit`}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              <Pencil className="h-4 w-4" />
              Edit profile
            </Link>
          )}
        </div>

        {/* Header */}
        <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          <div className="h-36 bg-gradient-to-r from-orange-500 to-amber-400 sm:h-48" />

          <div className="px-5 pb-7 sm:px-8">
            <div className="-mt-16 flex flex-col gap-5 sm:-mt-20 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-orange-50 shadow-md sm:h-40 sm:w-40">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={profile.fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound className="h-16 w-16 text-orange-300" />
                  )}
                </div>

                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                      {profile.fullName}
                    </h1>

                    {isOwner && (
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        Your Profile
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    {profile.gender} · {age} years old
                  </p>

                  {location && (
                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4" />
                      {location}
                    </p>
                  )}
                </div>
              </div>

              {/* Status is only shown to the owner. Others only see ACTIVE profiles. */}
              {isOwner && (
                <div className="pb-1">
                  <StatusBadge status={profile.status} />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Basic information */}
        <Section title="Basic Information">
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Detail label="Full name" value={profile.fullName} />
            <Detail label="Gender" value={profile.gender} />
            <Detail label="Age" value={`${age} years`} />
            <Detail
              label="Date of birth"
              value={hasFullAccess ? formatDate(profile.dateOfBirth) : null}
            />
            <Detail label="Location" value={location} />
            <Detail label="Education" value={profile.education} />
            <Detail label="Occupation" value={profile.occupation} />
          </div>
        </Section>

        {/* Private details */}
        {fullProfile ? (
          <>
            <Section title="Personal Details">
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <Detail label="Religion" value={fullProfile.religion} />
                <Detail label="Caste" value={fullProfile.caste} />
                <Detail
                  label="Mother tongue"
                  value={fullProfile.motherTongue}
                />
                <Detail
                  label="Height"
                  value={formatHeight(fullProfile.heightCm)}
                />
                <Detail
                  label="Marital status"
                  value={fullProfile.maritalStatus}
                />
                <Detail
                  label="Annual income"
                  value={fullProfile.annualIncome}
                />
              </div>
            </Section>

            {fullProfile.aboutMe && (
              <Section title="About Me">
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
                  {fullProfile.aboutMe}
                </p>
              </Section>
            )}

            {hasPreferences && (
              <Section title="Partner Preferences">
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Detail
                    label="Preferred age range"
                    value={preferences.preferredAgeRange}
                  />
                  <Detail
                    label="Preferred city"
                    value={preferences.preferredCity}
                  />
                  <Detail
                    label="Preferred education"
                    value={preferences.preferredEducation}
                  />
                </div>

                {preferences.notes && (
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600">
                    {preferences.notes}
                  </p>
                )}
              </Section>
            )}
          </>
        ) : (
          <section className="mt-7 rounded-2xl border border-orange-100 bg-orange-50 p-6 text-center sm:p-9">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100">
              <LockKeyhole className="h-6 w-6 text-orange-600" />
            </div>

            <h2 className="mt-4 text-xl font-bold text-gray-900">
              Unlock Full Profile
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-600">
              Purchase this individual profile to view personal details, partner
              preferences, and other available information.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={`/dashboard/matrimonial/profile/${profile.id}/buyprofile`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 text-sm font-semibold text-white transition hover:bg-orange-700"
              >
                <LockKeyhole className="h-4 w-4" />
                Buy Full Profile
              </Link>

              <Link
                href="/dashboard/matrimonial/subscription"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-6 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
              >
                <Crown className="h-4 w-4" />
                Explore Membership
              </Link>
            </div>
          </section>
        )}

        <p className="mt-6 text-center text-xs text-gray-400">
          Profile created on {formatDate(profile.createdAt)}
        </p>
      </div>
    </main>
  );
}
