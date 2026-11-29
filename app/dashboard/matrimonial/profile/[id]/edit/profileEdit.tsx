"use client";

import { useActionState, useState, useTransition, type ReactNode } from "react";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { Save, Trash2 } from "lucide-react";

import {
  deleteProfileAction,
  updateProfileAction,
} from "@/actions/matrimonial/profile";
import {
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
} from "@/lib/matrimonial/profile-fields";

export type ProfileFormValues = {
  fullName: string;
  gender: string;
  dateOfBirth: string; // YYYY-MM-DD
  heightCm: string;
  maritalStatus: string;
  religion: string;
  caste: string;
  motherTongue: string;
  education: string;
  occupation: string;
  annualIncome: string;
  city: string;
  state: string;
  country: string;
  aboutMe: string;
  preferredAgeRange: string;
  preferredCity: string;
  preferredEducation: string;
  notes: string;
};

const inputClass =
  "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({
  label,
  wide = false,
  children,
}: {
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <label
      className={`block text-sm font-medium text-gray-700 ${wide ? "sm:col-span-2" : ""}`}
    >
      {label}
      {children}
    </label>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
    >
      <Save className="h-4 w-4" />
      {pending ? "Saving..." : "Update profile"}
    </button>
  );
}

export default function ProfileEditForm({
  profileId,
  defaultValues,
}: {
  profileId: string;
  defaultValues: ProfileFormValues;
}) {
  const updateWithId = updateProfileAction.bind(null, profileId);
  const [state, formAction] = useActionState(updateWithId, {});

  // After a failed submit, show what the user typed instead of the saved values.
  const v = { ...defaultValues, ...state.fields };

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </div>
      )}

      <Card title="Basic information">
        <Field label="Full name *">
          <input
            name="fullName"
            required
            maxLength={100}
            defaultValue={v.fullName}
            className={inputClass}
          />
        </Field>

        <Field label="Gender *">
          <select
            name="gender"
            required
            defaultValue={v.gender}
            className={inputClass}
          >
            <option value="">Select gender</option>
            {GENDER_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Date of birth *">
          <input
            type="date"
            name="dateOfBirth"
            required
            defaultValue={v.dateOfBirth}
            className={inputClass}
          />
        </Field>

        <Field label="Height (cm)">
          <input
            type="number"
            name="heightCm"
            min={100}
            max={250}
            step={1}
            defaultValue={v.heightCm}
            className={inputClass}
          />
        </Field>

        <Field label="Marital status">
          <select
            name="maritalStatus"
            defaultValue={v.maritalStatus}
            className={inputClass}
          >
            <option value="">Select status</option>
            {MARITAL_STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </Card>

      <Card title="Background">
        <Field label="Religion">
          <input
            name="religion"
            defaultValue={v.religion}
            className={inputClass}
          />
        </Field>
        <Field label="Caste / Community">
          <input name="caste" defaultValue={v.caste} className={inputClass} />
        </Field>
        <Field label="Mother tongue">
          <input
            name="motherTongue"
            defaultValue={v.motherTongue}
            className={inputClass}
          />
        </Field>
        <Field label="Education">
          <input
            name="education"
            defaultValue={v.education}
            className={inputClass}
          />
        </Field>
        <Field label="Occupation">
          <input
            name="occupation"
            defaultValue={v.occupation}
            className={inputClass}
          />
        </Field>
        <Field label="Annual income">
          <input
            name="annualIncome"
            defaultValue={v.annualIncome}
            className={inputClass}
          />
        </Field>
      </Card>

      <Card title="Location">
        <Field label="City">
          <input name="city" defaultValue={v.city} className={inputClass} />
        </Field>
        <Field label="State">
          <input name="state" defaultValue={v.state} className={inputClass} />
        </Field>
        <Field label="Country">
          <input
            name="country"
            defaultValue={v.country}
            className={inputClass}
          />
        </Field>
      </Card>

      <Card title="About me">
        <Field label="Introduction" wide>
          <textarea
            name="aboutMe"
            rows={5}
            maxLength={2000}
            defaultValue={v.aboutMe}
            className={inputClass}
          />
        </Field>
      </Card>

      <Card title="Partner preferences">
        <Field label="Preferred age range">
          <input
            name="preferredAgeRange"
            defaultValue={v.preferredAgeRange}
            className={inputClass}
          />
        </Field>
        <Field label="Preferred city">
          <input
            name="preferredCity"
            defaultValue={v.preferredCity}
            className={inputClass}
          />
        </Field>
        <Field label="Preferred education">
          <input
            name="preferredEducation"
            defaultValue={v.preferredEducation}
            className={inputClass}
          />
        </Field>
        <Field label="Additional preferences" wide>
          <textarea
            name="notes"
            rows={4}
            defaultValue={v.notes}
            className={inputClass}
          />
        </Field>
      </Card>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href={`/dashboard/matrimonial/profile/${profileId}`}
          className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </Link>
        <SubmitButton />
      </div>
    </form>
  );
}

export function DeleteProfileSection({ profileId }: { profileId: string }) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, startDeleting] = useTransition();

  function handleDelete() {
    setError(null);
    startDeleting(async () => {
      const result = await deleteProfileAction(profileId);
      // On success the action redirects, so this only runs on failure.
      if (result.error) setError(result.error);
    });
  }

  return (
    <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-lg font-bold text-red-700">Delete profile</h2>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        This permanently removes your matrimonial profile. It cannot be undone.
      </p>

      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

      {confirming ? (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            {isDeleting ? "Deleting..." : "Yes, delete permanently"}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            disabled={isDeleting}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-60"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl border border-red-200 px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" />
          Delete profile
        </button>
      )}
    </section>
  );
}
