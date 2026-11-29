"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  LoaderCircle,
  Save,
  UserRound,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { updateProfileAction, type ProfileActionState } from "./actions";

type ProfileFormValues = {
  name: string;
  username: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

const initialState: ProfileActionState = {
  success: false,
  message: "",
};

export default function ProfileEditForm({
  profile,
}: {
  profile: ProfileFormValues;
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileAction,
    initialState,
  );

  const fields = [
    {
      name: "name",
      label: "Full name",
      placeholder: "Enter your full name",
      icon: UserRound,
      required: true,
      value: profile.name,
    },
    {
      name: "username",
      label: "Username",
      placeholder: "Enter your username",
      icon: UserRound,
      value: profile.username,
    },
    {
      name: "phone",
      label: "Phone number",
      placeholder: "Enter your phone number",
      icon: Phone,
      value: profile.phone,
    },
    {
      name: "city",
      label: "City",
      placeholder: "Enter your city",
      icon: MapPin,
      value: profile.city,
    },
    {
      name: "state",
      label: "State",
      placeholder: "Enter your state",
      icon: MapPin,
      value: profile.state,
    },
    {
      name: "country",
      label: "Country",
      placeholder: "Enter your country",
      icon: MapPin,
      value: profile.country,
    },
    {
      name: "postalCode",
      label: "Postal code",
      placeholder: "Enter your postal code",
      icon: MapPin,
      value: profile.postalCode,
    },
  ] as const;

  return (
    <form action={formAction} className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
            <UserRound className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">Personal Information</h2>
            <p className="text-sm text-slate-500">
              Update your basic account details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.slice(0, 3).map((field) => {
            const Icon = field.icon;
            const error =
              state.fieldErrors?.[
                field.name as keyof NonNullable<
                  ProfileActionState["fieldErrors"]
                >
              ];

            return (
              <div key={field.name} className="space-y-2">
                <label
                  htmlFor={field.name}
                  className="text-sm font-medium text-slate-700"
                >
                  {field.label}
                  {"required" in field && field.required && (
                    <span className="ml-1 text-red-500">*</span>
                  )}
                </label>

                <div className="relative">
                  <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    id={field.name}
                    name={field.name}
                    defaultValue={field.value}
                    placeholder={field.placeholder}
                    required={"required" in field && field.required}
                    maxLength={field.name === "name" ? 100 : 100}
                    className="min-h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                  />
                </div>

                {error?.map((message) => (
                  <p key={message} className="text-xs text-red-600">
                    {message}
                  </p>
                ))}
              </div>
            );
          })}

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Email address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                id="email"
                type="email"
                value={profile.email}
                readOnly
                className="min-h-12 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-500 outline-none"
              />
            </div>

            <p className="text-xs text-slate-400">
              Email address cannot be changed here.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
            <MapPin className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">Contact & Location</h2>
            <p className="text-sm text-slate-500">
              Add your contact number and location details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.slice(3).map((field) => {
            const error =
              state.fieldErrors?.[
                field.name as keyof NonNullable<
                  ProfileActionState["fieldErrors"]
                >
              ];

            return (
              <div key={field.name} className="space-y-2">
                <label
                  htmlFor={field.name}
                  className="text-sm font-medium text-slate-700"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  defaultValue={field.value}
                  placeholder={field.placeholder}
                  className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />

                {error?.map((message) => (
                  <p key={message} className="text-xs text-red-600">
                    {message}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {state.message && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl px-4 py-3 text-sm ${
            state.success
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/dashboard/profile"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Cancel
        </Link>

        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Saving changes...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save changes
            </>
          )}
        </button>
      </div>
    </form>
  );
}
