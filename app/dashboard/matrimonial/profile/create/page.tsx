import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  UserRound,
  GraduationCap,
  MapPin,
  Heart,
  Camera,
  ShieldCheck,
  CheckCircle2,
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
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

const labelClass = "mb-2 block text-sm font-medium";

function Section({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>

        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>

      {children}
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
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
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
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </label>

      <select
        id={name}
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        className={inputClass}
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
    <main className="min-h-screen bg-muted/30 pb-16">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/dashboard/matrimonial"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Matrimonial
          </Link>

          <span className="text-sm font-semibold">Matrimonial Profile</span>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        {/* Introduction */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
            <Heart className="size-3.5" />
            Your journey starts here
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {profile ? "Update your profile" : "Create your profile"}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Share information about yourself, your background and the partner
            you are looking for.
          </p>
        </div>

        {/* Privacy notice */}
        <div className="mb-8 rounded-2xl border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-green-500/10 text-green-600">
              <ShieldCheck className="size-5" />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Your information is protected
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Your profile will remain a draft until it is reviewed and
                approved.
              </p>
            </div>
          </div>
        </div>

        <form action={saveMatrimonialProfile} className="space-y-6">
          {/* Personal details */}
          <Section
            icon={UserRound}
            title="Personal information"
            description="Start with your basic details."
          >
            <div className="grid gap-5 sm:grid-cols-2">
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
            description="Tell us about your professional background."
          >
            <div className="grid gap-5 sm:grid-cols-2">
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
            description="Where are you currently based?"
          >
            <div className="grid gap-5 sm:grid-cols-2">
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
            description="Introduce yourself to potential matches."
          >
            <div>
              <label className={labelClass} htmlFor="aboutMe">
                About me
              </label>

              <textarea
                id="aboutMe"
                name="aboutMe"
                rows={5}
                maxLength={1500}
                placeholder="Tell us about your personality, interests, family and lifestyle..."
                defaultValue={profile?.aboutMe ?? ""}
                className={`${inputClass} resize-y`}
              />
            </div>
          </Section>

          {/* Partner preferences */}
          <Section
            icon={Heart}
            title="Partner preferences"
            description="Describe the kind of partner you are looking for."
          >
            <div className="grid gap-5 sm:grid-cols-2">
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

            <div className="mt-5">
              <label className={labelClass} htmlFor="partnerNotes">
                Additional preferences
              </label>

              <textarea
                id="partnerNotes"
                name="partnerNotes"
                rows={4}
                placeholder="Any other preferences you would like to mention..."
                defaultValue={getPreference("notes")}
                className={`${inputClass} resize-y`}
              />
            </div>
          </Section>

          {/* Photo */}
          <Section
            icon={Camera}
            title="Profile photo"
            description="Add a photo to make your profile more personal."
          >
            <Field
              label="Profile image URL"
              name="profileImage"
              type="url"
              placeholder="https://example.com/your-photo.jpg"
              defaultValue={profile?.profileImage}
            />

            {profile?.profileImage && (
              <div className="mt-4 flex items-center gap-3">
                <img
                  src={profile.profileImage}
                  alt="Current profile"
                  className="size-16 rounded-xl border object-cover"
                />

                <span className="text-sm text-muted-foreground">
                  Current profile photo
                </span>
              </div>
            )}

            <p className="mt-2 text-xs text-muted-foreground">
              This version accepts an image URL. Direct image uploads can be
              integrated with your storage provider.
            </p>
          </Section>

          {/* Submit */}
          <section className="rounded-2xl border bg-card p-5 sm:p-6">
            <div className="mb-5 flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" />

              <div>
                <p className="text-sm font-semibold">
                  Ready to save your profile?
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  You can update your information later. Your profile will not
                  become publicly active automatically.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Link
                href="/dashboard/matrimonial"
                className="inline-flex items-center justify-center rounded-xl border px-5 py-3 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                {profile ? "New profile" : "Save profile"}
              </button>
            </div>
          </section>
        </form>
      </div>
    </main>
  );
}
