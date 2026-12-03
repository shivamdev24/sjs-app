// "use client";

// import { useState, useTransition, type FormEvent, type ReactNode } from "react";
// import { useRouter } from "next/navigation";

// import { updateStaffAction } from "@/actions/Staff";

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { Button } from "@/components/ui/button";

// import type { Role } from "@/generated/prisma/client";

// const MIN_PASSWORD_LENGTH = 8;

// // Mirrors the API response. Never include password fields here.
// export type StaffData = {
//   id: string;
//   username: string | null;
//   email: string;
//   role: Role;
//   isActive: boolean;
//   emailVerified: string | null;
//   image: string | null;
//   mustChangePassword: boolean;
//   createdAt: string;
//   updatedAt: string;
//   phone: string | null;
// };

// interface StaffEditFormProps {
//   staff: StaffData;
//   currentUserRole: Role;
// }

// type FormValues = {
//   username: string;
//   email: string;
//   phone: string;
//   role: Role;
//   isActive: boolean;
//   emailVerified: boolean;
//   mustChangePassword: boolean;
// };

// function formatDate(value: string) {
//   return new Date(value).toLocaleString("en-IN", {
//     dateStyle: "medium",
//     timeStyle: "short",
//   });
// }

// function DetailRow({
//   label,
//   children,
// }: {
//   label: string;
//   children: ReactNode;
// }) {
//   return (
//     <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
//       <span className="text-sm text-muted-foreground">{label}</span>
//       <div className="text-sm font-medium">{children}</div>
//     </div>
//   );
// }

// function BooleanSelect({
//   id,
//   value,
//   onChange,
//   trueLabel,
//   falseLabel,
// }: {
//   id: string;
//   value: boolean;
//   onChange: (value: boolean) => void;
//   trueLabel: string;
//   falseLabel: string;
// }) {
//   return (
//     <Select
//       value={value ? "true" : "false"}
//       onValueChange={(next) => onChange(next === "true")}
//     >
//       <SelectTrigger id={id}>
//         <SelectValue />
//       </SelectTrigger>

//       <SelectContent>
//         <SelectItem value="true">{trueLabel}</SelectItem>
//         <SelectItem value="false">{falseLabel}</SelectItem>
//       </SelectContent>
//     </Select>
//   );
// }

// export default function StaffEditForm({
//   staff,
//   currentUserRole,
// }: StaffEditFormProps) {
//   const router = useRouter();
//   const [isPending, startTransition] = useTransition();

//   const [values, setValues] = useState<FormValues>({
//     username: staff.username ?? "",
//     email: staff.email,
//     phone: staff.phone ?? "",
//     role: staff.role,
//     isActive: staff.isActive,
//     emailVerified: staff.emailVerified !== null,
//     mustChangePassword: staff.mustChangePassword,
//   });

//   const [generatePassword, setGeneratePassword] = useState(false);
//   const [customPassword, setCustomPassword] = useState("");

//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const [newPassword, setNewPassword] = useState<string | null>(null);
//   const [copied, setCopied] = useState(false);

//   const canChangeRole = currentUserRole === "SUPER_ADMIN";

//   function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
//     setValues((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   }

//   // Password generation happens on the server.
//   function handleGenerateToggle(checked: boolean) {
//     setGeneratePassword(checked);

//     if (checked) {
//       setCustomPassword("");
//       setField("mustChangePassword", true);
//     }
//   }

//   function handleCustomPasswordChange(value: string) {
//     setCustomPassword(value);

//     if (value.length > 0) {
//       setField("mustChangePassword", true);
//       setGeneratePassword(false);
//     }
//   }

//   async function handleCopy(password: string) {
//     try {
//       await navigator.clipboard.writeText(password);
//       setCopied(true);
//     } catch {
//       setError(
//         "Could not copy automatically. Select the password and copy it manually.",
//       );
//     }
//   }

//   function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     setMessage("");
//     setError("");
//     setNewPassword(null);
//     setCopied(false);

//     const formData = new FormData();

//     formData.set("id", staff.id);
//     formData.set("username", values.username);
//     formData.set("email", values.email);
//     formData.set("phone", values.phone);

//     formData.set("role", canChangeRole ? values.role : "STAFF");

//     formData.set("isActive", String(values.isActive));
//     formData.set("emailVerified", String(values.emailVerified));

//     formData.set("mustChangePassword", String(values.mustChangePassword));

//     formData.set("generatePassword", String(generatePassword));
//     formData.set("password", generatePassword ? "" : customPassword);

//     startTransition(async () => {
//       try {
//         const result = await updateStaffAction(formData);

//         if (!result.success) {
//           setError(result.message);
//           return;
//         }

//         setMessage(result.message);

//         // Display the server-generated password only after success.
//         if (result.temporaryPassword) {
//           setNewPassword(result.temporaryPassword);
//         }

//         setGeneratePassword(false);
//         setCustomPassword("");

//         router.refresh();
//       } catch (err) {
//         setError(
//           err instanceof Error ? err.message : "Failed to update staff.",
//         );
//       }
//     });
//   }

//   return (
//     <div className="space-y-6">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Staff Information */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Staff Information</CardTitle>
//             <CardDescription>
//               Update the account information below.
//             </CardDescription>
//           </CardHeader>

//           <CardContent className="space-y-6">
//             <div className="space-y-2">
//               <Label htmlFor="username">Username</Label>

//               <Input
//                 id="username"
//                 value={values.username}
//                 onChange={(event) => setField("username", event.target.value)}
//                 placeholder="Enter username"
//                 required
//                 minLength={2}
//                 maxLength={50}
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="email">Email</Label>

//               <Input
//                 id="email"
//                 type="email"
//                 value={values.email}
//                 onChange={(event) => setField("email", event.target.value)}
//                 placeholder="Enter email address"
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="phone">Phone Number</Label>

//               <Input
//                 id="phone"
//                 type="tel"
//                 value={values.phone}
//                 onChange={(event) => setField("phone", event.target.value)}
//                 placeholder="Enter phone number"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="role">Role</Label>

//               {canChangeRole ? (
//                 <Select
//                   value={values.role}
//                   onValueChange={(value) => setField("role", value as Role)}
//                 >
//                   <SelectTrigger id="role">
//                     <SelectValue placeholder="Select role" />
//                   </SelectTrigger>

//                   <SelectContent>
//                     <SelectItem value="STAFF">Staff</SelectItem>

//                     <SelectItem value="ADMIN">Admin</SelectItem>
//                   </SelectContent>
//                 </Select>
//               ) : (
//                 <Input id="role" value="Staff" disabled />
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Access and Security */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Access and Security</CardTitle>
//             <CardDescription>
//               Control sign-in access and account security.
//             </CardDescription>
//           </CardHeader>

//           <CardContent className="space-y-6">
//             <div className="grid gap-6 sm:grid-cols-3">
//               <div className="space-y-2">
//                 <Label htmlFor="isActive">Account Status</Label>

//                 <BooleanSelect
//                   id="isActive"
//                   value={values.isActive}
//                   onChange={(value) => setField("isActive", value)}
//                   trueLabel="Active"
//                   falseLabel="Inactive"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="emailVerified">Email Verification</Label>

//                 <BooleanSelect
//                   id="emailVerified"
//                   value={values.emailVerified}
//                   onChange={(value) => setField("emailVerified", value)}
//                   trueLabel="Verified"
//                   falseLabel="Unverified"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="mustChangePassword">Password Change</Label>

//                 <BooleanSelect
//                   id="mustChangePassword"
//                   value={values.mustChangePassword}
//                   onChange={(value) => setField("mustChangePassword", value)}
//                   trueLabel="Required at next login"
//                   falseLabel="Not required"
//                 />
//               </div>
//             </div>

//             {/* Password Management */}
//             <div className="space-y-4 rounded-lg border p-4">
//               <div>
//                 <h3 className="text-sm font-semibold">Password Management</h3>

//                 <p className="text-sm text-muted-foreground">
//                   Leave the password options unchanged to keep the current
//                   password.
//                 </p>
//               </div>

//               <div className="flex items-start gap-3">
//                 <input
//                   id="generatePassword"
//                   type="checkbox"
//                   className="mt-1 h-4 w-4 rounded"
//                   checked={generatePassword}
//                   onChange={(event) =>
//                     handleGenerateToggle(event.target.checked)
//                   }
//                 />

//                 <div className="space-y-1">
//                   <Label htmlFor="generatePassword">
//                     Generate a temporary password
//                   </Label>

//                   <p className="text-xs text-muted-foreground">
//                     A secure temporary password will be generated when you save
//                     the changes.
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="password">Or set a custom password</Label>

//                 <Input
//                   id="password"
//                   type="password"
//                   autoComplete="new-password"
//                   value={customPassword}
//                   onChange={(event) =>
//                     handleCustomPasswordChange(event.target.value)
//                   }
//                   disabled={generatePassword}
//                   minLength={MIN_PASSWORD_LENGTH}
//                   maxLength={128}
//                   placeholder={
//                     generatePassword
//                       ? "A temporary password will be generated"
//                       : `At least ${MIN_PASSWORD_LENGTH} characters`
//                   }
//                 />

//                 <p className="text-xs text-muted-foreground">
//                   Setting a new password will require the staff member to change
//                   it at their next login.
//                 </p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Error Message */}
//         {error && (
//           <div
//             role="alert"
//             className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600"
//           >
//             {error}
//           </div>
//         )}

//         {/* Success Message */}
//         {message && (
//           <div
//             role="status"
//             className="rounded-md border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-600"
//           >
//             {message}
//           </div>
//         )}

//         {/* Generated Password */}
//         {newPassword && (
//           <Card className="border-amber-500/40">
//             <CardHeader>
//               <CardTitle>Temporary Password</CardTitle>

//               <CardDescription>
//                 Copy this password and share it securely with the staff member.
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-3">
//               <div className="flex flex-col gap-2 sm:flex-row">
//                 <Input
//                   value={newPassword}
//                   readOnly
//                   className="font-mono"
//                   aria-label="Generated temporary password"
//                 />

//                 <Button
//                   type="button"
//                   variant="outline"
//                   onClick={() => handleCopy(newPassword)}
//                 >
//                   {copied ? "Copied" : "Copy Password"}
//                 </Button>
//               </div>

//               <p className="text-xs text-muted-foreground">
//                 The staff member must change this password at their next login.
//               </p>
//             </CardContent>
//           </Card>
//         )}

//         {/* Actions */}
//         <div className="flex flex-wrap justify-end gap-3">
//           <Button
//             type="button"
//             variant="outline"
//             disabled={isPending}
//             onClick={() =>
//               newPassword ? router.push("/admin/staff") : router.back()
//             }
//           >
//             {newPassword ? "Back to Staff" : "Cancel"}
//           </Button>

//           <Button type="submit" disabled={isPending}>
//             {isPending ? "Updating..." : "Update Staff"}
//           </Button>
//         </div>
//       </form>

//       {/* Read-only Account Details */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Account Details</CardTitle>

//           <CardDescription>
//             System-managed information about this account.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-4">
//           <DetailRow label="Account ID">
//             <span className="break-all font-mono text-xs">{staff.id}</span>
//           </DetailRow>

//           <DetailRow label="Current Status">
//             {staff.isActive ? "Active" : "Inactive"}
//           </DetailRow>

//           <DetailRow label="Email Verified">
//             {staff.emailVerified
//               ? formatDate(staff.emailVerified)
//               : "Not verified"}
//           </DetailRow>

//           <DetailRow label="Password Status">
//             {staff.mustChangePassword
//               ? "Change required at next login"
//               : "No change required"}
//           </DetailRow>

//           <DetailRow label="Profile Image">
//             {staff.image ? (
//               <span className="break-all font-mono text-xs">{staff.image}</span>
//             ) : (
//               <span className="text-muted-foreground">None</span>
//             )}
//           </DetailRow>

//           <DetailRow label="Created">{formatDate(staff.createdAt)}</DetailRow>

//           <DetailRow label="Last Updated">
//             {formatDate(staff.updatedAt)}
//           </DetailRow>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

"use client";

import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BadgeCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleUserRound,
  Clock3,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
  UserRoundCog,
  X,
} from "lucide-react";

import { updateStaffAction } from "@/actions/Staff";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";

import type { Role } from "@/generated/prisma/client";

const MIN_PASSWORD_LENGTH = 8;

export type StaffData = {
  id: string;
  username: string | null;
  email: string;
  role: Role;
  isActive: boolean;
  emailVerified: string | null;
  image: string | null;
  mustChangePassword: boolean;
  createdAt: string;
  updatedAt: string;
  phone: string | null;
};

interface StaffEditFormProps {
  staff: StaffData;
  currentUserRole: Role;
}

type FormValues = {
  username: string;
  email: string;
  phone: string;
  role: Role;
  isActive: boolean;
  emailVerified: boolean;
  mustChangePassword: boolean;
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
}

function FormSection({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children: ReactNode;
}) {
  return (
    <Card className="overflow-hidden rounded-2xl border-[#e8d9c5] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
      <CardHeader className="border-b border-[#eee2d3] bg-gradient-to-r from-[#fffaf0] to-white px-5 py-5 sm:px-6 dark:border-[#57302b] dark:from-[#351817] dark:to-[#2b1110]">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0d5] text-[#a66a16] dark:bg-[#4b2b19] dark:text-[#f2b84b]">
            <Icon className="size-5" />
          </div>

          <div>
            <CardTitle className="text-base font-bold text-[#5c201d] dark:text-[#f8e9d0]">
              {title}
            </CardTitle>

            <CardDescription className="mt-1 text-xs leading-5 text-[#9b8175] dark:text-[#c9a99b]">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-5 sm:p-6">{children}</CardContent>
    </Card>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon?: React.ElementType;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2 text-sm font-semibold text-[#70443a] dark:text-[#e6b99a]">
        {Icon && (
          <Icon className="size-3.5 text-[#b17a27] dark:text-[#f2b84b]" />
        )}
        {label}
      </Label>
      {children}
    </div>
  );
}

function DetailRow({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ElementType;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-[#f0e5d8] py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between dark:border-[#57302b]">
      <span className="flex items-center gap-2 text-sm text-[#967b6e] dark:text-[#c9a99b]">
        <Icon className="size-4 text-[#b17a27] dark:text-[#f2b84b]" />
        {label}
      </span>

      <div className="text-sm font-medium text-[#5c201d] dark:text-[#f8e9d0] sm:text-right">
        {children}
      </div>
    </div>
  );
}

function BooleanSelect({
  id,
  value,
  onChange,
  trueLabel,
  falseLabel,
}: {
  id: string;
  value: boolean;
  onChange: (value: boolean) => void;
  trueLabel: string;
  falseLabel: string;
}) {
  return (
    <Select
      value={value ? "true" : "false"}
      onValueChange={(next) => onChange(next === "true")}
    >
      <SelectTrigger
        id={id}
        className="h-11 rounded-xl border-[#e5d5c2] bg-[#fdfaf5] text-[#5c201d] dark:border-[#65413a] dark:bg-[#21100f] dark:text-[#f8e9d0]"
      >
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="true">{trueLabel}</SelectItem>
        <SelectItem value="false">{falseLabel}</SelectItem>
      </SelectContent>
    </Select>
  );
}

export default function StaffEditForm({
  staff,
  currentUserRole,
}: StaffEditFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [values, setValues] = useState<FormValues>({
    username: staff.username ?? "",
    email: staff.email,
    phone: staff.phone ?? "",
    role: staff.role,
    isActive: staff.isActive,
    emailVerified: staff.emailVerified !== null,
    mustChangePassword: staff.mustChangePassword,
  });

  const [generatePassword, setGeneratePassword] = useState(false);
  const [customPassword, setCustomPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [newPassword, setNewPassword] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const canChangeRole = currentUserRole === "SUPER_ADMIN";

  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleGenerateToggle(checked: boolean) {
    setGeneratePassword(checked);

    if (checked) {
      setCustomPassword("");
      setShowPassword(false);
      setField("mustChangePassword", true);
    }
  }

  function handleCustomPasswordChange(value: string) {
    setCustomPassword(value);

    if (value.length > 0) {
      setField("mustChangePassword", true);
      setGeneratePassword(false);
    }
  }

  async function handleCopy(password: string) {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
    } catch {
      setError(
        "Could not copy automatically. Select the password and copy it manually.",
      );
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setError("");
    setNewPassword(null);
    setCopied(false);

    if (customPassword && customPassword.length < MIN_PASSWORD_LENGTH) {
      setError(
        `Password must contain at least ${MIN_PASSWORD_LENGTH} characters.`,
      );
      return;
    }

    const formData = new FormData();

    formData.set("id", staff.id);
    formData.set("username", values.username);
    formData.set("email", values.email);
    formData.set("phone", values.phone);

    formData.set("role", canChangeRole ? values.role : "STAFF");

    formData.set("isActive", String(values.isActive));
    formData.set("emailVerified", String(values.emailVerified));
    formData.set("mustChangePassword", String(values.mustChangePassword));

    formData.set("generatePassword", String(generatePassword));
    formData.set("password", generatePassword ? "" : customPassword);

    startTransition(async () => {
      try {
        const result = await updateStaffAction(formData);

        if (!result.success) {
          setError(result.message);
          return;
        }

        setMessage(result.message);

        if (result.temporaryPassword) {
          setNewPassword(result.temporaryPassword);
        }

        setGeneratePassword(false);
        setCustomPassword("");
        setShowPassword(false);

        router.refresh();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update staff.",
        );
      }
    });
  }

  const inputClass =
    "h-11 rounded-xl border-[#e5d5c2] bg-[#fdfaf5] text-[#5c201d] placeholder:text-[#b9a394] focus-visible:ring-[#a80707]/30 dark:border-[#65413a] dark:bg-[#21100f] dark:text-[#f8e9d0] dark:placeholder:text-[#9b796d]";

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Staff Information */}
        <FormSection
          title="Staff Information"
          description="Manage the personal and contact information associated with this account."
          icon={CircleUserRound}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Username" icon={UserRound}>
              <Input
                id="username"
                className={inputClass}
                value={values.username}
                onChange={(event) => setField("username", event.target.value)}
                placeholder="Enter username"
                required
                minLength={2}
                maxLength={50}
              />
            </Field>

            <Field label="Email Address" icon={Mail}>
              <Input
                id="email"
                type="email"
                className={inputClass}
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                placeholder="Enter email address"
                required
              />
            </Field>

            <Field label="Phone Number" icon={Phone}>
              <Input
                id="phone"
                type="tel"
                className={inputClass}
                value={values.phone}
                onChange={(event) => setField("phone", event.target.value)}
                placeholder="Enter phone number"
              />
            </Field>

            <Field label="Staff Role" icon={ShieldCheck}>
              {canChangeRole ? (
                <Select
                  value={values.role}
                  onValueChange={(value) => setField("role", value as Role)}
                >
                  <SelectTrigger id="role" className={inputClass}>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="STAFF">Staff</SelectItem>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id="role"
                  className={inputClass}
                  value="Staff"
                  disabled
                />
              )}
              {!canChangeRole && (
                <p className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
                  Only a Super Admin can change staff roles.
                </p>
              )}
            </Field>
          </div>
        </FormSection>

        {/* Access and Security */}
        <FormSection
          title="Access & Security"
          description="Configure account availability, email verification, and sign-in requirements."
          icon={ShieldCheck}
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Account Status">
              <BooleanSelect
                id="isActive"
                value={values.isActive}
                onChange={(value) => setField("isActive", value)}
                trueLabel="Active"
                falseLabel="Inactive"
              />
              <p className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
                Control whether the account is active.
              </p>
            </Field>

            <Field label="Email Verification">
              <BooleanSelect
                id="emailVerified"
                value={values.emailVerified}
                onChange={(value) => setField("emailVerified", value)}
                trueLabel="Verified"
                falseLabel="Unverified"
              />
              <p className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
                Manage the email verification state.
              </p>
            </Field>

            <Field label="Password Change">
              <BooleanSelect
                id="mustChangePassword"
                value={values.mustChangePassword}
                onChange={(value) => setField("mustChangePassword", value)}
                trueLabel="Required at next login"
                falseLabel="Not required"
              />
              <p className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
                Require a password update at sign-in.
              </p>
            </Field>
          </div>
        </FormSection>

        {/* Password Management */}
        <FormSection
          title="Password Management"
          description="Keep the existing password or create a new secure password for this staff member."
          icon={KeyRound}
        >
          <div className="rounded-2xl border border-[#ead8b8] bg-[#fff9eb] p-4 dark:border-[#65451f] dark:bg-[#352414]">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f9e8c4] text-[#a66a16] dark:bg-[#4b351b] dark:text-[#f2b84b]">
                <LockKeyhole className="size-5" />
              </div>

              <div>
                <p className="text-sm font-bold text-[#70451c] dark:text-[#f2d49b]">
                  Existing password is protected
                </p>
                <p className="mt-1 text-xs leading-5 text-[#98764c] dark:text-[#d5b982]">
                  Leave both password options unchanged to keep the current
                  password. A new password will only be set when you choose one
                  of the options below.
                </p>
              </div>
            </div>
          </div>

          <label
            htmlFor="generatePassword"
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e8d9c5] p-4 transition hover:border-[#c89222] dark:border-[#57302b] dark:hover:border-[#a66a16]"
          >
            <input
              id="generatePassword"
              type="checkbox"
              className="mt-1 size-4 accent-[#a80707]"
              checked={generatePassword}
              onChange={(event) => handleGenerateToggle(event.target.checked)}
            />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                Generate a temporary password
              </p>
              <p className="mt-1 text-xs leading-5 text-[#9b8175] dark:text-[#c9a99b]">
                The server will generate a secure temporary password when you
                save the changes.
              </p>
            </div>

            <BadgeCheck className="size-5 shrink-0 text-[#b17a27] dark:text-[#f2b84b]" />
          </label>

          <Field label="Or Set a Custom Password" icon={KeyRound}>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                className={`${inputClass} pr-12`}
                value={customPassword}
                onChange={(event) =>
                  handleCustomPasswordChange(event.target.value)
                }
                disabled={generatePassword}
                minLength={MIN_PASSWORD_LENGTH}
                maxLength={128}
                placeholder={
                  generatePassword
                    ? "A temporary password will be generated"
                    : `At least ${MIN_PASSWORD_LENGTH} characters`
                }
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={generatePassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9b8175] transition hover:text-[#a80707] disabled:opacity-40 dark:text-[#c9a99b] dark:hover:text-[#f2b84b]"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>

            <p className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
              Minimum {MIN_PASSWORD_LENGTH} characters. Setting a new password
              automatically requires a password change at the next login.
            </p>
          </Field>
        </FormSection>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
          >
            <AlertCircle className="mt-0.5 size-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Success Message */}
        {message && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
            <p>{message}</p>
          </div>
        )}

        {/* Generated Password */}
        {newPassword && (
          <Card className="overflow-hidden rounded-2xl border border-amber-300 bg-white shadow-sm dark:border-amber-700/60 dark:bg-[#2b1110]">
            <CardHeader className="border-b border-amber-100 bg-amber-50 px-5 py-5 dark:border-amber-900/50 dark:bg-[#352414]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                  <KeyRound className="size-5" />
                </div>

                <div>
                  <CardTitle className="text-base text-amber-900 dark:text-amber-200">
                    Temporary Password Generated
                  </CardTitle>
                  <CardDescription className="mt-1 text-amber-700/80 dark:text-amber-300/70">
                    Copy this password and share it securely with the staff
                    member.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 p-5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  value={newPassword}
                  readOnly
                  className="h-11 rounded-xl border-amber-200 bg-amber-50 font-mono text-amber-950 dark:border-amber-900/60 dark:bg-[#21100f] dark:text-amber-100"
                  aria-label="Generated temporary password"
                />

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleCopy(newPassword)}
                  className="h-11 shrink-0 rounded-xl border-amber-300 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:text-amber-200 dark:hover:bg-amber-900/30"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2 size-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 size-4" />
                      Copy Password
                    </>
                  )}
                </Button>
              </div>

              <p className="text-xs leading-5 text-amber-800/80 dark:text-amber-200/70">
                This password is displayed after the successful update. Make
                sure to share it securely. The staff member must change it at
                their next login.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-between gap-3 rounded-2xl border border-[#e8d9c5] bg-white p-4 sm:flex-row sm:items-center dark:border-[#57302b] dark:bg-[#2b1110]">
          <p className="hidden items-center gap-2 text-xs text-[#a58c7c] sm:flex dark:text-[#a98a7c]">
            <ShieldCheck className="size-4 text-[#b17a27] dark:text-[#f2b84b]" />
            Changes are saved securely.
          </p>

          <div className="flex flex-wrap justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() =>
                newPassword ? router.push("/admin/staff") : router.back()
              }
              className="h-11 rounded-xl border-[#e5d5c2] px-5 text-[#70443a] hover:bg-[#fdf7ee] dark:border-[#65413a] dark:text-[#e6b99a] dark:hover:bg-[#351817]"
            >
              <X className="mr-2 size-4" />
              {newPassword ? "Back to Staff" : "Cancel"}
            </Button>

            <Button
              type="submit"
              disabled={isPending}
              className="h-11 rounded-xl bg-[#a80707] px-6 font-bold text-white shadow-md shadow-[#a80707]/15 hover:bg-[#870505] dark:bg-[#f2b84b] dark:text-[#32130e] dark:hover:bg-[#ffca69]"
            >
              {isPending ? (
                <>
                  <LoaderCircle className="mr-2 size-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="mr-2 size-4" />
                  Update Staff
                </>
              )}
            </Button>
          </div>
        </div>
      </form>

      {/* Account Details */}
      <FormSection
        title="Account Details"
        description="System-managed information about this staff account."
        icon={CalendarDays}
      >
        <div className="divide-y divide-[#f0e5d8] dark:divide-[#57302b]">
          <DetailRow label="Account ID" icon={CircleUserRound}>
            <span className="break-all font-mono text-xs">{staff.id}</span>
          </DetailRow>

          <DetailRow label="Current Status" icon={BadgeCheck}>
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${
                staff.isActive
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${
                  staff.isActive ? "bg-emerald-500" : "bg-red-500"
                }`}
              />
              {staff.isActive ? "Active" : "Inactive"}
            </span>
          </DetailRow>

          <DetailRow label="Email Verification" icon={Mail}>
            {staff.emailVerified ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="size-4" />
                {formatDate(staff.emailVerified)}
              </span>
            ) : (
              <span className="text-amber-700 dark:text-amber-300">
                Not verified
              </span>
            )}
          </DetailRow>

          <DetailRow label="Password Status" icon={LockKeyhole}>
            {staff.mustChangePassword
              ? "Change required at next login"
              : "No change required"}
          </DetailRow>

          <DetailRow label="Profile Image" icon={UserRound}>
            {staff.image ? (
              <span className="break-all font-mono text-xs">{staff.image}</span>
            ) : (
              <span className="text-[#a58c7c] dark:text-[#a98a7c]">
                No profile image
              </span>
            )}
          </DetailRow>

          <DetailRow label="Created" icon={CalendarDays}>
            {formatDate(staff.createdAt)}
          </DetailRow>

          <DetailRow label="Last Updated" icon={Clock3}>
            {formatDate(staff.updatedAt)}
          </DetailRow>
        </div>
      </FormSection>
    </div>
  );
}
