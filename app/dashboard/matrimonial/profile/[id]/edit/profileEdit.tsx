// "use client";

// import { useActionState, useState, useTransition, type ReactNode } from "react";
// import Link from "next/link";
// import { useFormStatus } from "react-dom";
// import { Save, Trash2 } from "lucide-react";

// import {
//   deleteProfileAction,
//   updateProfileAction,
// } from "@/actions/matrimonial/profile";
// import {
//   GENDER_OPTIONS,
//   MARITAL_STATUS_OPTIONS,
// } from "@/lib/matrimonial/profile-fields";

// export type ProfileFormValues = {
//   fullName: string;
//   gender: string;
//   dateOfBirth: string; // YYYY-MM-DD
//   heightCm: string;
//   maritalStatus: string;
//   religion: string;
//   caste: string;
//   motherTongue: string;
//   education: string;
//   occupation: string;
//   annualIncome: string;
//   city: string;
//   state: string;
//   country: string;
//   aboutMe: string;
//   preferredAgeRange: string;
//   preferredCity: string;
//   preferredEducation: string;
//   notes: string;
// };

// const inputClass =
//   "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

// function Card({ title, children }: { title: string; children: ReactNode }) {
//   return (
//     <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
//       <h2 className="text-lg font-bold text-gray-900">{title}</h2>
//       <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
//     </section>
//   );
// }

// function Field({
//   label,
//   wide = false,
//   children,
// }: {
//   label: string;
//   wide?: boolean;
//   children: ReactNode;
// }) {
//   return (
//     <label
//       className={`block text-sm font-medium text-gray-700 ${wide ? "sm:col-span-2" : ""}`}
//     >
//       {label}
//       {children}
//     </label>
//   );
// }

// function SubmitButton() {
//   const { pending } = useFormStatus();

//   return (
//     <button
//       type="submit"
//       disabled={pending}
//       className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
//     >
//       <Save className="h-4 w-4" />
//       {pending ? "Saving..." : "Update profile"}
//     </button>
//   );
// }

// export default function ProfileEditForm({
//   profileId,
//   defaultValues,
// }: {
//   profileId: string;
//   defaultValues: ProfileFormValues;
// }) {
//   const updateWithId = updateProfileAction.bind(null, profileId);
//   const [state, formAction] = useActionState(updateWithId, {});

//   // After a failed submit, show what the user typed instead of the saved values.
//   const v = { ...defaultValues, ...state.fields };

//   return (
//     <form action={formAction} className="space-y-6">
//       {state.error && (
//         <div
//           role="alert"
//           className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
//         >
//           {state.error}
//         </div>
//       )}

//       <Card title="Basic information">
//         <Field label="Full name *">
//           <input
//             name="fullName"
//             required
//             maxLength={100}
//             defaultValue={v.fullName}
//             className={inputClass}
//           />
//         </Field>

//         <Field label="Gender *">
//           <select
//             name="gender"
//             required
//             defaultValue={v.gender}
//             className={inputClass}
//           >
//             <option value="">Select gender</option>
//             {GENDER_OPTIONS.map((g) => (
//               <option key={g} value={g}>
//                 {g}
//               </option>
//             ))}
//           </select>
//         </Field>

//         <Field label="Date of birth *">
//           <input
//             type="date"
//             name="dateOfBirth"
//             required
//             defaultValue={v.dateOfBirth}
//             className={inputClass}
//           />
//         </Field>

//         <Field label="Height (cm)">
//           <input
//             type="number"
//             name="heightCm"
//             min={100}
//             max={250}
//             step={1}
//             defaultValue={v.heightCm}
//             className={inputClass}
//           />
//         </Field>

//         <Field label="Marital status">
//           <select
//             name="maritalStatus"
//             defaultValue={v.maritalStatus}
//             className={inputClass}
//           >
//             <option value="">Select status</option>
//             {MARITAL_STATUS_OPTIONS.map((s) => (
//               <option key={s} value={s}>
//                 {s}
//               </option>
//             ))}
//           </select>
//         </Field>
//       </Card>

//       <Card title="Background">
//         <Field label="Religion">
//           <input
//             name="religion"
//             defaultValue={v.religion}
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Caste / Community">
//           <input name="caste" defaultValue={v.caste} className={inputClass} />
//         </Field>
//         <Field label="Mother tongue">
//           <input
//             name="motherTongue"
//             defaultValue={v.motherTongue}
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Education">
//           <input
//             name="education"
//             defaultValue={v.education}
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Occupation">
//           <input
//             name="occupation"
//             defaultValue={v.occupation}
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Annual income">
//           <input
//             name="annualIncome"
//             defaultValue={v.annualIncome}
//             className={inputClass}
//           />
//         </Field>
//       </Card>

//       <Card title="Location">
//         <Field label="City">
//           <input name="city" defaultValue={v.city} className={inputClass} />
//         </Field>
//         <Field label="State">
//           <input name="state" defaultValue={v.state} className={inputClass} />
//         </Field>
//         <Field label="Country">
//           <input
//             name="country"
//             defaultValue={v.country}
//             className={inputClass}
//           />
//         </Field>
//       </Card>

//       <Card title="About me">
//         <Field label="Introduction" wide>
//           <textarea
//             name="aboutMe"
//             rows={5}
//             maxLength={2000}
//             defaultValue={v.aboutMe}
//             className={inputClass}
//           />
//         </Field>
//       </Card>

//       <Card title="Partner preferences">
//         <Field label="Preferred age range">
//           <input
//             name="preferredAgeRange"
//             defaultValue={v.preferredAgeRange}
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Preferred city">
//           <input
//             name="preferredCity"
//             defaultValue={v.preferredCity}
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Preferred education">
//           <input
//             name="preferredEducation"
//             defaultValue={v.preferredEducation}
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Additional preferences" wide>
//           <textarea
//             name="notes"
//             rows={4}
//             defaultValue={v.notes}
//             className={inputClass}
//           />
//         </Field>
//       </Card>

//       <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//         <Link
//           href={`/dashboard/matrimonial/profile/${profileId}`}
//           className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700 hover:bg-gray-50"
//         >
//           Cancel
//         </Link>
//         <SubmitButton />
//       </div>
//     </form>
//   );
// }

// export function DeleteProfileSection({ profileId }: { profileId: string }) {
//   const [confirming, setConfirming] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [isDeleting, startDeleting] = useTransition();

//   function handleDelete() {
//     setError(null);
//     startDeleting(async () => {
//       const result = await deleteProfileAction(profileId);
//       // On success the action redirects, so this only runs on failure.
//       if (result.error) setError(result.error);
//     });
//   }

//   return (
//     <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-7">
//       <h2 className="text-lg font-bold text-red-700">Delete profile</h2>
//       <p className="mt-2 text-sm leading-6 text-gray-600">
//         This permanently removes your matrimonial profile. It cannot be undone.
//       </p>

//       {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

//       {confirming ? (
//         <div className="mt-5 flex flex-col gap-3 sm:flex-row">
//           <button
//             type="button"
//             onClick={handleDelete}
//             disabled={isDeleting}
//             className="inline-flex h-11 items-center justify-center rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
//           >
//             {isDeleting ? "Deleting..." : "Yes, delete permanently"}
//           </button>
//           <button
//             type="button"
//             onClick={() => setConfirming(false)}
//             disabled={isDeleting}
//             className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-60"
//           >
//             Cancel
//           </button>
//         </div>
//       ) : (
//         <button
//           type="button"
//           onClick={() => setConfirming(true)}
//           className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl border border-red-200 px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
//         >
//           <Trash2 className="h-4 w-4" />
//           Delete profile
//         </button>
//       )}
//     </section>
//   );
// }

"use client";

import { useActionState, useState, useTransition, type ReactNode } from "react";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Heart,
  LoaderCircle,
  MapPin,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserRound,
  GraduationCap,
  Users,
} from "lucide-react";

import {
  deleteProfileAction,
  updateProfileAction,
} from "@/actions/matrimonial/profile";
import {
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
} from "@/lib/matrimonial/profile-fields";

import Image from "next/image";
import { Camera, UploadCloud, X } from "lucide-react";

export type ProfileFormValues = {
  fullName: string;
  gender: string;
  dateOfBirth: string;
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
  profileImage: string;
};

const inputClass =
  "mt-2 w-full rounded-xl border border-[#e8e5de] bg-[#fdfdfc] px-4 py-3 text-sm font-medium text-[#252b38] outline-none transition placeholder:text-[#a5a5a1] hover:border-[#d4c8ae] focus:border-[#ad9566] focus:bg-white focus:ring-4 focus:ring-[#c7ad79]/10";

function Card({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: typeof UserRound;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-[#f0eee9] px-5 py-5 sm:px-7">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4efe4] text-[#9b865c]">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-bold text-[#252b38]">{title}</h2>
          <p className="mt-1 text-xs leading-5 text-[#92939a]">{description}</p>
        </div>
      </div>
      <div className="grid gap-x-5 gap-y-5 p-5 sm:grid-cols-2 sm:p-7">
        {children}
      </div>
    </section>
  );
}

function Field({
  label,
  hint,
  wide = false,
  children,
}: {
  label: string;
  hint?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <label
      className={`block min-w-0 text-sm font-semibold text-[#444a55] ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      {label}
      {children}
      {hint && (
        <span className="mt-1.5 block text-xs font-normal leading-5 text-[#999aa0]">
          {hint}
        </span>
      )}
    </label>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-7 text-sm font-bold text-white shadow-lg shadow-[#252b38]/10 transition hover:bg-[#343c4c] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <LoaderCircle className="h-4 w-4 animate-spin" />
      ) : (
        <Save className="h-4 w-4" />
      )}
      {pending ? "Saving changes..." : "Save changes"}
      {!pending && <ArrowRight className="h-4 w-4" />}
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
  const [imagePreview, setImagePreview] = useState(
    defaultValues.profileImage || "",
  );

  function handleImageChange(file: File | undefined) {
    if (!file) return;

    if (
      !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
        file.type,
      )
    ) {
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      return;
    }

    setImagePreview(URL.createObjectURL(file));
  }

  const v = { ...defaultValues, ...state.fields };

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-bold">Unable to save your changes</p>
            <p className="mt-1 leading-6">{state.error}</p>
          </div>
        </div>
      )}

      <Card
        title="Basic information"
        description="Tell others about yourself with accurate personal details."
        icon={UserRound}
      >
        <Field label="Full name *">
          <input
            name="fullName"
            required
            maxLength={100}
            defaultValue={v.fullName}
            placeholder="Enter your full name"
            autoComplete="name"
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

        <Field label="Height" hint="Enter your height in centimetres.">
          <div className="relative">
            <input
              type="number"
              name="heightCm"
              min={100}
              max={250}
              step={1}
              defaultValue={v.heightCm}
              placeholder="e.g. 170"
              className={`${inputClass} pr-16`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-[#999aa0]">
              cm
            </span>
          </div>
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

      <section className="overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-sm">
        <div className="border-b border-[#f0eee9] px-5 py-5 sm:px-7">
          <h2 className="font-bold text-[#252b38]">Profile photograph</h2>
          <p className="mt-1 text-xs text-[#92939a]">
            Choose a clear photograph for your matrimonial profile.
          </p>
        </div>

        <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-7">
          <div className="relative flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e9e5dc] bg-[#f7f6f2]">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Profile photograph preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-[#a5a5a1]">
                <Camera className="h-8 w-8" />
                <span className="mt-2 text-xs">No photo</span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <label
              htmlFor="profileImage"
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#d8c9aa] bg-[#f8f5ee] px-5 text-sm font-semibold text-[#806b43] transition hover:bg-[#f0eadf]"
            >
              <UploadCloud className="h-4 w-4" />
              Choose photograph
            </label>

            <input
              id="profileImage"
              name="profileImage"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              onChange={(e) => handleImageChange(e.target.files?.[0])}
            />

            <p className="mt-3 text-xs leading-5 text-[#92939a]">
              JPEG, PNG, WebP or AVIF. Maximum file size: 5 MB. Leave empty to
              keep your current photograph.
            </p>

            {imagePreview && (
              <button
                type="button"
                onClick={() => {
                  setImagePreview("");
                  const input = document.getElementById(
                    "profileImage",
                  ) as HTMLInputElement | null;
                  if (input) input.value = "";
                }}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
              >
                <X className="h-3.5 w-3.5" />
                Remove selection
              </button>
            )}
          </div>
        </div>
      </section>
      <Card
        title="Background and lifestyle"
        description="Share your cultural background, education, and profession."
        icon={GraduationCap}
      >
        <Field label="Religion">
          <input
            name="religion"
            defaultValue={v.religion}
            placeholder="Enter religion"
            className={inputClass}
          />
        </Field>

        <Field label="Caste / Community">
          <input
            name="caste"
            defaultValue={v.caste}
            placeholder="Enter caste or community"
            className={inputClass}
          />
        </Field>

        <Field label="Mother tongue">
          <input
            name="motherTongue"
            defaultValue={v.motherTongue}
            placeholder="Enter mother tongue"
            className={inputClass}
          />
        </Field>

        <Field label="Education">
          <input
            name="education"
            defaultValue={v.education}
            placeholder="e.g. MBA, B.Tech"
            className={inputClass}
          />
        </Field>

        <Field label="Occupation">
          <input
            name="occupation"
            defaultValue={v.occupation}
            placeholder="Enter your profession"
            className={inputClass}
          />
        </Field>

        <Field label="Annual income">
          <input
            name="annualIncome"
            defaultValue={v.annualIncome}
            placeholder="e.g. ₹5–10 LPA"
            className={inputClass}
          />
        </Field>
      </Card>

      <Card
        title="Location"
        description="Where you currently live."
        icon={MapPin}
      >
        <Field label="City">
          <input
            name="city"
            defaultValue={v.city}
            placeholder="Enter city"
            autoComplete="address-level2"
            className={inputClass}
          />
        </Field>

        <Field label="State">
          <input
            name="state"
            defaultValue={v.state}
            placeholder="Enter state"
            autoComplete="address-level1"
            className={inputClass}
          />
        </Field>

        <Field label="Country" wide>
          <input
            name="country"
            defaultValue={v.country}
            placeholder="Enter country"
            autoComplete="country-name"
            className={inputClass}
          />
        </Field>
      </Card>

      <Card
        title="About me"
        description="Introduce yourself and share what makes you unique."
        icon={Heart}
      >
        <Field
          label="Your introduction"
          hint="Maximum 2,000 characters. Keep it genuine and informative."
          wide
        >
          <textarea
            name="aboutMe"
            rows={6}
            maxLength={2000}
            defaultValue={v.aboutMe}
            placeholder="Write a little about your personality, interests, values, family, and aspirations..."
            className={`${inputClass} resize-y leading-7`}
          />
        </Field>
      </Card>

      <Card
        title="Partner preferences"
        description="Describe the qualities and preferences that matter to you."
        icon={Users}
      >
        <Field label="Preferred age range">
          <input
            name="preferredAgeRange"
            defaultValue={v.preferredAgeRange}
            placeholder="e.g. 25–30 years"
            className={inputClass}
          />
        </Field>

        <Field label="Preferred city">
          <input
            name="preferredCity"
            defaultValue={v.preferredCity}
            placeholder="Enter preferred location"
            className={inputClass}
          />
        </Field>

        <Field label="Preferred education" wide>
          <input
            name="preferredEducation"
            defaultValue={v.preferredEducation}
            placeholder="e.g. Graduate, Postgraduate, Professional degree"
            className={inputClass}
          />
        </Field>

        <Field
          label="Additional preferences"
          hint="Mention any other qualities or expectations you would like to share."
          wide
        >
          <textarea
            name="notes"
            rows={5}
            defaultValue={v.notes}
            placeholder="Describe your additional partner preferences..."
            className={`${inputClass} resize-y leading-7`}
          />
        </Field>
      </Card>

      <div className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4efe4] text-[#9b865c]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#252b38]">
              Review before saving
            </h3>
            <p className="mt-1 text-xs leading-5 text-[#858791]">
              Make sure your information and partner preferences are accurate.
              You can update your profile again whenever needed.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-3 border-t border-[#f0eee9] pt-5 sm:flex-row sm:items-center sm:justify-end">
          <Link
            href={`/dashboard/matrimonial/profile/${profileId}`}
            className="inline-flex h-12 items-center justify-center rounded-xl border border-[#e9e5dc] bg-white px-6 text-sm font-semibold text-[#626773] transition hover:bg-[#f7f6f2]"
          >
            Cancel
          </Link>
          <SubmitButton />
        </div>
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
      if (result.error) setError(result.error);
    });
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 p-5 sm:p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <Trash2 className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h2 className="font-bold text-[#252b38]">
            Delete matrimonial profile
          </h2>
          <p className="mt-1 text-sm leading-6 text-[#858791]">
            Permanently remove your matrimonial profile and its information.
            This action cannot be undone.
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mx-5 mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:mx-6"
        >
          {error}
        </div>
      )}

      <div className="border-t border-red-100 bg-red-50/40 px-5 py-4 sm:px-6">
        {confirming ? (
          <div>
            <div className="flex items-start gap-2 text-sm font-semibold text-red-700">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              Are you sure you want to permanently delete this profile?
            </div>
            <p className="mt-1 pl-6 text-xs leading-5 text-red-600/80">
              This cannot be reversed once completed.
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
                {isDeleting ? "Deleting..." : "Yes, delete permanently"}
              </button>

              <button
                type="button"
                onClick={() => setConfirming(false)}
                disabled={isDeleting}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#e9e5dc] bg-white px-5 text-sm font-semibold text-[#626773] transition hover:bg-[#f7f6f2] disabled:opacity-60"
              >
                Keep my profile
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-[#858791]">
              You can keep your profile and simply update its information
              instead.
            </p>
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              Delete profile
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
