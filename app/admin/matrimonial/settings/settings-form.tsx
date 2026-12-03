// "use client";

// import { useActionState } from "react";
// import { useFormStatus } from "react-dom";
// import {
//   AlertCircle,
//   CalendarDays,
//   CheckCircle2,
//   Heart,
//   IndianRupee,
//   Loader2,
//   Save,
//   ShieldCheck,
//   Users,
// } from "lucide-react";

// export type SettingsActionState = {
//   success: boolean;
//   message: string;
// };

// const initialState: SettingsActionState = {
//   success: false,
//   message: "",
// };

// function SaveButton() {
//   const { pending } = useFormStatus();

//   return (
//     <button
//       type="submit"
//       disabled={pending}
//       className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
//     >
//       {pending ? (
//         <>
//           <Loader2 className="h-4 w-4 animate-spin" />
//           Saving...
//         </>
//       ) : (
//         <>
//           <Save className="h-4 w-4" />
//           Save Settings
//         </>
//       )}
//     </button>
//   );
// }

// export function SettingsForm({
//   action,
//   settings,
// }: {
//   action: (
//     state: SettingsActionState,
//     formData: FormData,
//   ) => Promise<SettingsActionState>;
//   settings: {
//     profilePurchasePrice: string;
//     subscriptionPrice: string;
//     subscriptionDurationDays: number;
//     profilePurchasesEnabled: boolean;
//     subscriptionsEnabled: boolean;
//   };
// }) {
//   const [state, formAction] = useActionState(action, initialState);

//   return (
//     <form action={formAction} className="space-y-6">
//       <div className="grid gap-5 md:grid-cols-2">
//         {/* Profile Purchase */}
//         <div className="rounded-xl border bg-card p-5">
//           <div className="mb-5 flex items-center gap-3">
//             <div className="rounded-lg bg-primary/10 p-2">
//               <Users className="h-5 w-5 text-primary" />
//             </div>

//             <div>
//               <h2 className="font-semibold">Profile Purchase</h2>
//               <p className="text-sm text-muted-foreground">
//                 Individual profile unlocking price.
//               </p>
//             </div>
//           </div>

//           <label htmlFor="profilePurchasePrice" className="text-sm font-medium">
//             Purchase price (₹)
//           </label>

//           <div className="relative mt-2">
//             <IndianRupee className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
//             <input
//               id="profilePurchasePrice"
//               name="profilePurchasePrice"
//               type="number"
//               min="0"
//               step="0.01"
//               required
//               defaultValue={settings.profilePurchasePrice}
//               className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
//             />
//           </div>

//           <p className="mt-2 text-xs text-muted-foreground">
//             This price applies to every individual profile.
//           </p>

//           <div className="mt-6 flex items-center justify-between border-t pt-4">
//             <div>
//               <p className="text-sm font-medium">Enable profile purchases</p>
//               <p className="text-xs text-muted-foreground">
//                 Allow users to unlock profiles.
//               </p>
//             </div>

//             <input
//               type="checkbox"
//               name="profilePurchasesEnabled"
//               defaultChecked={settings.profilePurchasesEnabled}
//               className="h-4 w-4 accent-primary"
//             />
//           </div>
//         </div>

//         {/* Subscription */}
//         <div className="rounded-xl border bg-card p-5">
//           <div className="mb-5 flex items-center gap-3">
//             <div className="rounded-lg bg-primary/10 p-2">
//               <Heart className="h-5 w-5 text-primary" />
//             </div>

//             <div>
//               <h2 className="font-semibold">Subscription</h2>
//               <p className="text-sm text-muted-foreground">
//                 Common subscription pricing.
//               </p>
//             </div>
//           </div>

//           <label htmlFor="subscriptionPrice" className="text-sm font-medium">
//             Subscription price (₹)
//           </label>

//           <div className="relative mt-2">
//             <IndianRupee className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
//             <input
//               id="subscriptionPrice"
//               name="subscriptionPrice"
//               type="number"
//               min="0"
//               step="0.01"
//               required
//               defaultValue={settings.subscriptionPrice}
//               className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
//             />
//           </div>

//           <div className="mt-4">
//             <label
//               htmlFor="subscriptionDurationDays"
//               className="text-sm font-medium"
//             >
//               Subscription duration
//             </label>

//             <div className="relative mt-2">
//               <CalendarDays className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
//               <input
//                 id="subscriptionDurationDays"
//                 name="subscriptionDurationDays"
//                 type="number"
//                 min="1"
//                 step="1"
//                 required
//                 defaultValue={settings.subscriptionDurationDays}
//                 className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
//               />
//             </div>

//             <p className="mt-2 text-xs text-muted-foreground">
//               Duration in days.
//             </p>
//           </div>

//           <div className="mt-6 flex items-center justify-between border-t pt-4">
//             <div>
//               <p className="text-sm font-medium">Enable subscriptions</p>
//               <p className="text-xs text-muted-foreground">
//                 Allow users to subscribe.
//               </p>
//             </div>

//             <input
//               type="checkbox"
//               name="subscriptionsEnabled"
//               defaultChecked={settings.subscriptionsEnabled}
//               className="h-4 w-4 accent-primary"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Information */}
//       <div className="rounded-xl border bg-card p-5">
//         <div className="flex items-start gap-3">
//           <ShieldCheck className="mt-0.5 h-5 w-5 text-muted-foreground" />

//           <div>
//             <h2 className="font-semibold">Pricing information</h2>
//             <p className="mt-1 text-sm text-muted-foreground">
//               Updated prices apply only to future purchases. Existing purchases
//               and subscriptions retain their original amounts and expiry dates.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Success / Error Message */}
//       {state.message && (
//         <div
//           role="status"
//           aria-live="polite"
//           className={`flex items-center gap-2 rounded-lg border p-3 text-sm ${
//             state.success
//               ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
//               : "border-destructive/30 bg-destructive/10 text-destructive"
//           }`}
//         >
//           {state.success ? (
//             <CheckCircle2 className="h-4 w-4 shrink-0" />
//           ) : (
//             <AlertCircle className="h-4 w-4 shrink-0" />
//           )}

//           {state.message}
//         </div>
//       )}

//       <div className="flex justify-end">
//         <SaveButton />
//       </div>
//     </form>
//   );
// }

"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Heart,
  IndianRupee,
  Loader2,
  Save,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  ToggleLeft,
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
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#811d1d] to-[#a80707] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#a80707]/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#a80707]/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:from-[#e0a637] dark:to-[#f2b84b] dark:text-[#35100d]"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Saving Settings...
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

function SectionHeading({
  icon: Icon,
  title,
  description,
  color = "maroon",
}: {
  icon: typeof Users;
  title: string;
  description: string;
  color?: "maroon" | "gold";
}) {
  const iconClass =
    color === "gold"
      ? "bg-[#c89222]/15 text-[#a87512] dark:bg-[#f2b84b]/15 dark:text-[#f2b84b]"
      : "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]";

  return (
    <div className="mb-6 flex items-center gap-3">
      <div className={`rounded-xl p-3 ${iconClass}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h2 className="font-semibold text-[#5c201d] dark:text-[#fff4df]">
          {title}
        </h2>
        <p className="mt-1 text-xs text-[#856b5e] dark:text-[#c7a99b]">
          {description}
        </p>
      </div>
    </div>
  );
}

function PriceInput({
  id,
  name,
  label,
  value,
  description,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-semibold text-[#5c201d] dark:text-[#fff4df]"
      >
        {label}
      </label>

      <div className="relative mt-2">
        <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a87512] dark:text-[#f2b84b]" />
        <input
          id={id}
          name={name}
          type="number"
          min="0"
          step="0.01"
          required
          defaultValue={value}
          className="h-12 w-full rounded-xl border border-[#e5d7c0] bg-[#fffdf8] pl-10 pr-4 text-sm font-semibold text-[#5c201d] outline-none transition placeholder:text-[#b59d89] focus:border-[#a80707] focus:ring-4 focus:ring-[#a80707]/10 dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#fff4df] dark:focus:border-[#f2b84b] dark:focus:ring-[#f2b84b]/10"
        />
      </div>

      <p className="mt-2 text-xs text-[#917969] dark:text-[#bda394]">
        {description}
      </p>
    </div>
  );
}

function ToggleSetting({
  name,
  title,
  description,
  defaultChecked,
  color = "maroon",
}: {
  name: string;
  title: string;
  description: string;
  defaultChecked: boolean;
  color?: "maroon" | "gold";
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#eadcc5] bg-[#faf6ed] p-4 transition hover:border-[#c89222]/60 dark:border-[#57302b] dark:bg-[#1b0909]">
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 rounded-lg p-2 ${
            color === "gold"
              ? "bg-[#c89222]/15 text-[#a87512] dark:text-[#f2b84b]"
              : "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]"
          }`}
        >
          <ToggleLeft className="h-5 w-5" />
        </div>

        <div>
          <p className="text-sm font-semibold text-[#5c201d] dark:text-[#fff4df]">
            {title}
          </p>
          <p className="mt-1 text-xs text-[#917969] dark:text-[#bda394]">
            {description}
          </p>
        </div>
      </div>

      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-5 w-5 shrink-0 cursor-pointer accent-[#a80707] dark:accent-[#f2b84b]"
      />
    </label>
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
      <div className="grid gap-6 xl:grid-cols-2">
        {/* Profile Purchase */}
        <section className="overflow-hidden rounded-2xl border border-[#e8d8b9] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="h-1.5 bg-gradient-to-r from-[#811d1d] via-[#a80707] to-[#e5a33c]" />

          <div className="p-5 md:p-6">
            <SectionHeading
              icon={Users}
              title="Profile Purchase"
              description="Configure individual matrimonial profile unlocking."
            />

            <div className="space-y-5">
              <PriceInput
                id="profilePurchasePrice"
                name="profilePurchasePrice"
                label="Profile purchase price"
                value={settings.profilePurchasePrice}
                description="Amount charged when a user unlocks an individual profile."
              />

              <div className="rounded-xl border border-[#eadcc5] bg-[#faf6ed] p-4 dark:border-[#57302b] dark:bg-[#1b0909]">
                <div className="mb-3 flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-[#a87512] dark:text-[#f2b84b]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#917969] dark:text-[#c7a99b]">
                    Purchase configuration
                  </span>
                </div>

                <p className="text-sm text-[#5c201d] dark:text-[#fff4df]">
                  This price applies to every individual profile purchase.
                </p>
              </div>

              <ToggleSetting
                name="profilePurchasesEnabled"
                title="Enable profile purchases"
                description="Allow users to unlock individual matrimonial profiles."
                defaultChecked={settings.profilePurchasesEnabled}
              />
            </div>
          </div>
        </section>

        {/* Subscription */}
        <section className="overflow-hidden rounded-2xl border border-[#e8d8b9] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="h-1.5 bg-gradient-to-r from-[#c89222] via-[#e5a33c] to-[#f2d28c]" />

          <div className="p-5 md:p-6">
            <SectionHeading
              icon={Heart}
              title="Subscription"
              description="Configure subscription pricing and validity."
              color="gold"
            />

            <div className="space-y-5">
              <PriceInput
                id="subscriptionPrice"
                name="subscriptionPrice"
                label="Subscription price"
                value={settings.subscriptionPrice}
                description="Amount charged for a matrimonial subscription."
              />

              <div>
                <label
                  htmlFor="subscriptionDurationDays"
                  className="text-sm font-semibold text-[#5c201d] dark:text-[#fff4df]"
                >
                  Subscription duration
                </label>

                <div className="relative mt-2">
                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a87512] dark:text-[#f2b84b]" />
                  <input
                    id="subscriptionDurationDays"
                    name="subscriptionDurationDays"
                    type="number"
                    min="1"
                    step="1"
                    required
                    defaultValue={settings.subscriptionDurationDays}
                    className="h-12 w-full rounded-xl border border-[#e5d7c0] bg-[#fffdf8] pl-10 pr-4 text-sm font-semibold text-[#5c201d] outline-none transition focus:border-[#c89222] focus:ring-4 focus:ring-[#c89222]/10 dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#fff4df] dark:focus:border-[#f2b84b] dark:focus:ring-[#f2b84b]/10"
                  />
                </div>

                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#917969] dark:text-[#bda394]">
                  <Clock3 className="h-3.5 w-3.5" />
                  Duration of each subscription in days.
                </p>
              </div>

              <ToggleSetting
                name="subscriptionsEnabled"
                title="Enable subscriptions"
                description="Allow users to purchase matrimonial subscriptions."
                defaultChecked={settings.subscriptionsEnabled}
                color="gold"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Pricing information */}
      <section className="overflow-hidden rounded-2xl border border-[#e8d8b9] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:p-6">
          <div className="rounded-xl bg-[#c89222]/15 p-3 text-[#a87512] dark:text-[#f2b84b]">
            <ShieldCheck className="h-6 w-6" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-[#5c201d] dark:text-[#fff4df]">
                Important pricing information
              </h2>
              <Sparkles className="h-4 w-4 text-[#c89222]" />
            </div>

            <p className="mt-2 text-sm leading-6 text-[#856b5e] dark:text-[#c7a99b]">
              Updated prices apply only to future purchases. Existing purchases
              and subscriptions retain their original amounts and expiry dates.
              Disabling a purchase option prevents new purchases but does not
              automatically cancel existing subscriptions or unlocks.
            </p>
          </div>
        </div>
      </section>

      {/* Feedback */}
      {state.message && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            state.success
              ? "border-green-500/30 bg-green-500/10 text-green-800 dark:text-green-400"
              : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400"
          }`}
        >
          {state.success ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          )}

          <div>
            <p className="font-semibold">
              {state.success ? "Settings updated" : "Unable to update settings"}
            </p>
            <p className="mt-1 opacity-90">{state.message}</p>
          </div>
        </div>
      )}

      {/* Save */}
      <div className="flex flex-col-reverse gap-3 rounded-2xl border border-[#e8d8b9] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110] sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <p className="text-xs text-[#917969] dark:text-[#bda394]">
          <ShieldCheck className="mr-1 inline h-4 w-4 text-[#c89222]" />
          Only administrators can modify these settings.
        </p>

        <SaveButton />
      </div>
    </form>
  );
}
