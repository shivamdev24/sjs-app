"use client";

import {
  useState,
  useTransition,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import { updateProfileAddress } from "@/actions/profile";

export type ProfileData = {
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

const inputClass = "w-full rounded-md border bg-background px-3 py-2";

const addressFields = [
  { name: "city", label: "City" },
  { name: "state", label: "State" },
  { name: "country", label: "Country" },
  { name: "postalCode", label: "Postal code" },
] as const;

export default function ProfileForm({
  initialData,
}: {
  initialData: ProfileData;
}) {
  const router = useRouter();
  const [values, setValues] = useState<ProfileData>(initialData);
  const [isPending, startTransition] = useTransition();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  // Button 1: put the saved data back into the form
  const handleFillSaved = () => {
    setValues(initialData);
  };

  // Button 2: save the form, then redirect to the next page
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      await updateProfileAddress(formData);
      router.push("/next-page"); // change to your next page
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">
          Full name
        </label>
        <input
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          required
          maxLength={100}
          className={inputClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email address
        </label>
        <input
          id="email"
          type="email"
          value={values.email}
          disabled
          className="w-full rounded-md border bg-muted px-3 py-2"
        />
        <p className="text-xs text-muted-foreground">
          Email address cannot be changed here.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="phone" className="text-sm font-medium">
          Phone number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          maxLength={20}
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {addressFields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label htmlFor={field.name} className="text-sm font-medium">
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              value={values[field.name]}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleFillSaved}
          disabled={isPending}
          className="rounded-md border px-5 py-2"
        >
          Fill with saved data
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-primary px-5 py-2 text-primary-foreground"
        >
          {isPending ? "Saving..." : "Save & continue"}
        </button>
      </div>
    </form>
  );
}
