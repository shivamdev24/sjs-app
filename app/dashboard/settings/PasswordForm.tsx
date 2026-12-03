// "use client";

// import { useActionState, useState } from "react";
// import { Eye, EyeOff, LockKeyhole, LoaderCircle } from "lucide-react";

// import {
//   changePasswordAction,
//   type PasswordActionState,
// } from "@/actions/settings/actions";

// const initialState: PasswordActionState = {
//   success: false,
//   message: "",
// };

// function PasswordInput({
//   name,
//   label,
//   error,
// }: {
//   name: string;
//   label: string;
//   error?: string[];
// }) {
//   const [visible, setVisible] = useState(false);

//   return (
//     <div className="space-y-2">
//       <label htmlFor={name} className="text-sm font-medium text-slate-700">
//         {label}
//       </label>

//       <div className="relative">
//         <input
//           id={name}
//           name={name}
//           type={visible ? "text" : "password"}
//           required
//           autoComplete={
//             name === "currentPassword" ? "current-password" : "new-password"
//           }
//           className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
//           placeholder={`Enter ${label.toLowerCase()}`}
//         />

//         <button
//           type="button"
//           onClick={() => setVisible((value) => !value)}
//           aria-label={visible ? "Hide password" : "Show password"}
//           className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 transition hover:text-slate-700"
//         >
//           {visible ? (
//             <EyeOff className="h-4 w-4" />
//           ) : (
//             <Eye className="h-4 w-4" />
//           )}
//         </button>
//       </div>

//       {error?.map((message) => (
//         <p key={message} className="text-xs text-red-600">
//           {message}
//         </p>
//       ))}
//     </div>
//   );
// }

// export default function PasswordForm() {
//   const [state, formAction, pending] = useActionState(
//     changePasswordAction,
//     initialState,
//   );

//   return (
//     <form action={formAction} className="space-y-5">
//       <PasswordInput
//         name="currentPassword"
//         label="Current password"
//         error={state.fieldErrors?.currentPassword}
//       />

//       <PasswordInput
//         name="newPassword"
//         label="New password"
//         error={state.fieldErrors?.newPassword}
//       />

//       <PasswordInput
//         name="confirmPassword"
//         label="Confirm new password"
//         error={state.fieldErrors?.confirmPassword}
//       />

//       {state.message && (
//         <div
//           role="status"
//           aria-live="polite"
//           className={`rounded-xl px-4 py-3 text-sm ${
//             state.success
//               ? "bg-emerald-50 text-emerald-700"
//               : "bg-red-50 text-red-700"
//           }`}
//         >
//           {state.message}
//         </div>
//       )}

//       <button
//         type="submit"
//         disabled={pending}
//         className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
//       >
//         {pending ? (
//           <>
//             <LoaderCircle className="h-4 w-4 animate-spin" />
//             Updating password...
//           </>
//         ) : (
//           <>
//             <LockKeyhole className="h-4 w-4" />
//             Update password
//           </>
//         )}
//       </button>
//     </form>
//   );
// }

"use client";

import { useActionState, useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import {
  changePasswordAction,
  type PasswordActionState,
} from "@/actions/settings/actions";

const initialState: PasswordActionState = {
  success: false,
  message: "",
};

function PasswordInput({
  name,
  label,
  error,
}: {
  name: string;
  label: string;
  error?: string[];
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-xs font-bold uppercase tracking-wide text-gray-600"
      >
        {label}
      </label>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
          <LockKeyhole className="h-4 w-4" />
        </div>

        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          required
          autoComplete={
            name === "currentPassword" ? "current-password" : "new-password"
          }
          className={`min-h-12 w-full rounded-xl border bg-[#faf9f6] py-3 pl-11 pr-12 text-sm text-[#252b38] outline-none transition placeholder:text-gray-400 focus:bg-white focus:ring-4 ${
            error?.length
              ? "border-red-300 focus:border-red-400 focus:ring-red-100"
              : "border-[#e9e5dc] focus:border-[#741010]/50 focus:ring-[#741010]/[0.07]"
          }`}
          placeholder={`Enter ${label.toLowerCase()}`}
          aria-invalid={Boolean(error?.length)}
          aria-describedby={error?.length ? `${name}-error` : undefined}
        />

        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 transition hover:text-[#741010]"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>

      {error?.length ? (
        <div id={`${name}-error`} className="space-y-1">
          {error.map((message) => (
            <p key={message} className="text-xs font-medium text-red-600">
              {message}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function PasswordForm() {
  const [state, formAction, pending] = useActionState(
    changePasswordAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <PasswordInput
        name="currentPassword"
        label="Current Password"
        error={state.fieldErrors?.currentPassword}
      />

      <PasswordInput
        name="newPassword"
        label="New Password"
        error={state.fieldErrors?.newPassword}
      />

      <PasswordInput
        name="confirmPassword"
        label="Confirm New Password"
        error={state.fieldErrors?.confirmPassword}
      />

      {state.message && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
            state.success
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.success && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{state.message}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-[#eeeae3] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-gray-400">
          Your current password is required to confirm this change.
        </p>

        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#741010] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#741010]/10 transition hover:-translate-y-0.5 hover:bg-[#5d0d0d] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {pending ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Updating Password...
            </>
          ) : (
            <>
              <LockKeyhole className="h-4 w-4" />
              Update Password
            </>
          )}
        </button>
      </div>
    </form>
  );
}
