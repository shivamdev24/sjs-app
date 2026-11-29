"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Heart,
  IndianRupee,
  Loader2,
  Save,
  ShieldCheck,
  Users,
} from "lucide-react";

export type SettingsActionState = {
  success: boolean;
  message: string;
};

const initialState: SettingsActionState = {
  success: false,
  message: "",
};

function SaveButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Saving...
        </>
      ) : (
        <>
          <Save className="h-4 w-4" />
          Save Settings
        </>
      )}
    </button>
  );
}

export function SettingsForm({
  action,
  settings,
}: {
  action: (
    state: SettingsActionState,
    formData: FormData,
  ) => Promise<SettingsActionState>;
  settings: {
    profilePurchasePrice: string;
    subscriptionPrice: string;
    subscriptionDurationDays: number;
    profilePurchasesEnabled: boolean;
    subscriptionsEnabled: boolean;
  };
}) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        {/* Profile Purchase */}
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <Users className="h-5 w-5 text-primary" />
            </div>

            <div>
              <h2 className="font-semibold">Profile Purchase</h2>
              <p className="text-sm text-muted-foreground">
                Individual profile unlocking price.
              </p>
            </div>
          </div>

          <label htmlFor="profilePurchasePrice" className="text-sm font-medium">
            Purchase price (₹)
          </label>

          <div className="relative mt-2">
            <IndianRupee className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              id="profilePurchasePrice"
              name="profilePurchasePrice"
              type="number"
              min="0"
              step="0.01"
              required
              defaultValue={settings.profilePurchasePrice}
              className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <p className="mt-2 text-xs text-muted-foreground">
            This price applies to every individual profile.
          </p>

          <div className="mt-6 flex items-center justify-between border-t pt-4">
            <div>
              <p className="text-sm font-medium">Enable profile purchases</p>
              <p className="text-xs text-muted-foreground">
                Allow users to unlock profiles.
              </p>
            </div>

            <input
              type="checkbox"
              name="profilePurchasesEnabled"
              defaultChecked={settings.profilePurchasesEnabled}
              className="h-4 w-4 accent-primary"
            />
          </div>
        </div>

        {/* Subscription */}
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <Heart className="h-5 w-5 text-primary" />
            </div>

            <div>
              <h2 className="font-semibold">Subscription</h2>
              <p className="text-sm text-muted-foreground">
                Common subscription pricing.
              </p>
            </div>
          </div>

          <label htmlFor="subscriptionPrice" className="text-sm font-medium">
            Subscription price (₹)
          </label>

          <div className="relative mt-2">
            <IndianRupee className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              id="subscriptionPrice"
              name="subscriptionPrice"
              type="number"
              min="0"
              step="0.01"
              required
              defaultValue={settings.subscriptionPrice}
              className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="subscriptionDurationDays"
              className="text-sm font-medium"
            >
              Subscription duration
            </label>

            <div className="relative mt-2">
              <CalendarDays className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                id="subscriptionDurationDays"
                name="subscriptionDurationDays"
                type="number"
                min="1"
                step="1"
                required
                defaultValue={settings.subscriptionDurationDays}
                className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              Duration in days.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t pt-4">
            <div>
              <p className="text-sm font-medium">Enable subscriptions</p>
              <p className="text-xs text-muted-foreground">
                Allow users to subscribe.
              </p>
            </div>

            <input
              type="checkbox"
              name="subscriptionsEnabled"
              defaultChecked={settings.subscriptionsEnabled}
              className="h-4 w-4 accent-primary"
            />
          </div>
        </div>
      </div>

      {/* Information */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 text-muted-foreground" />

          <div>
            <h2 className="font-semibold">Pricing information</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Updated prices apply only to future purchases. Existing purchases
              and subscriptions retain their original amounts and expiry dates.
            </p>
          </div>
        </div>
      </div>

      {/* Success / Error Message */}
      {state.message && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-center gap-2 rounded-lg border p-3 text-sm ${
            state.success
              ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
              : "border-destructive/30 bg-destructive/10 text-destructive"
          }`}
        >
          {state.success ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}

          {state.message}
        </div>
      )}

      <div className="flex justify-end">
        <SaveButton />
      </div>
    </form>
  );
}
