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
// import { randomInt } from "crypto";

// const MIN_PASSWORD_LENGTH = 8;

// function generateTemporaryPassword() {
//   const digits = randomInt(100000, 999999);

//   return `SJSTeam${digits}`;
// }

// // Mirrors the API response. Existing passwords are never loaded into this form.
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
//     setValues((prev) => ({ ...prev, [key]: value }));
//   }

//   function handleGenerateToggle(checked: boolean) {
//     setGeneratePassword(checked);

//     if (checked) {
//       setCustomPassword("");
//       setField("mustChangePassword", true);
//       setCustomPassword(generateTemporaryPassword());
//     } else {
//       setCustomPassword("");
//     }
//   }

//   function handleCustomPasswordChange(value: string) {
//     setCustomPassword(value);

//     if (value) {
//       setField("mustChangePassword", true);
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

//     // Built from state so every field is sent explicitly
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
//     formData.set("password", customPassword);

//     startTransition(async () => {
//       try {
//         const result = await updateStaffAction(formData);

//         if (!result.success) {
//           setError(result.message);
//           return;
//         }
//         console.log("StaffEditForm update result:", result);
//         setMessage(result.message);
//         setGeneratePassword(false);
//         setCustomPassword("");
//         router.refresh();

//         // if (result.temporaryPassword) {
//         //   // Stay on the page so the admin can copy the password
//         //   setNewPassword(result.temporaryPassword);
//         // } else {
//         //   router.push("/admin/staff");
//         // }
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

//         <Card>
//           <CardHeader>
//             <CardTitle>Access and Security</CardTitle>
//             <CardDescription>
//               Control sign-in access and the account password.
//             </CardDescription>
//           </CardHeader>

//           <CardContent className="space-y-6">
//             <div className="grid gap-6 sm:grid-cols-3">
//               <div className="space-y-2">
//                 <Label htmlFor="isActive">Status</Label>
//                 <BooleanSelect
//                   id="isActive"
//                   value={values.isActive}
//                   onChange={(value) => setField("isActive", value)}
//                   trueLabel="Active"
//                   falseLabel="Inactive"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="emailVerified">Email verified</Label>
//                 <BooleanSelect
//                   id="emailVerified"
//                   value={values.emailVerified}
//                   onChange={(value) => setField("emailVerified", value)}
//                   trueLabel="Verified"
//                   falseLabel="Unverified"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="mustChangePassword">Password change</Label>
//                 <BooleanSelect
//                   id="mustChangePassword"
//                   value={values.mustChangePassword}
//                   onChange={(value) => setField("mustChangePassword", value)}
//                   trueLabel="Required at next login"
//                   falseLabel="Not required"
//                 />
//               </div>
//             </div>

//             <div className="space-y-4 rounded-md border p-4">
//               <div>
//                 <h3 className="text-sm font-semibold">Password</h3>
//                 <p className="text-sm text-muted-foreground">
//                   Leave these empty to keep the current password.
//                 </p>
//               </div>

//               <div className="flex items-center gap-2">
//                 <input
//                   id="generatePassword"
//                   type="checkbox"
//                   className="h-4 w-4"
//                   checked={generatePassword}
//                   onChange={(event) =>
//                     handleGenerateToggle(event.target.checked)
//                   }
//                 />
//                 <Label htmlFor="generatePassword">
//                   Generate a new random password
//                 </Label>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="password">Or set a password</Label>
//                 <Input
//                   id="password"
//                   type="text"
//                   autoComplete="off"
//                   value={customPassword}
//                   onChange={(event) =>
//                     handleCustomPasswordChange(event.target.value)
//                   }
//                   minLength={MIN_PASSWORD_LENGTH}
//                   placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
//                 />
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {error && (
//           <div className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600">
//             {error}
//           </div>
//         )}

//         {message && (
//           <div className="rounded-md border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-600">
//             {message}
//           </div>
//         )}

//         {newPassword && (
//           <div className="space-y-3 rounded-md border border-amber-500/30 bg-amber-500/10 p-4">
//             <p className="text-sm font-medium">New password</p>
//             <div className="flex items-center gap-2">
//               <code className="flex-1 break-all rounded-md bg-background px-3 py-2 font-mono text-sm">
//                 {newPassword}
//               </code>
//               <Button
//                 type="button"
//                 variant="outline"
//                 size="sm"
//                 onClick={() => handleCopy(newPassword)}
//               >
//                 {copied ? "Copied" : "Copy"}
//               </Button>
//             </div>
//             <p className="text-xs text-muted-foreground">
//               Share this with the staff member now. You can also find it later
//               in the staff list.
//             </p>
//           </div>
//         )}

//         <div className="flex justify-end gap-3">
//           <Button
//             type="button"
//             variant="outline"
//             disabled={isPending}
//             onClick={() =>
//               newPassword ? router.push("/admin/staff") : router.back()
//             }
//           >
//             {newPassword ? "Back to staff list" : "Cancel"}
//           </Button>
//           <Button type="submit" disabled={isPending}>
//             {isPending ? "Updating..." : "Update Staff"}
//           </Button>
//         </div>
//       </form>

//       <Card>
//         <CardHeader>
//           <CardTitle>Account Details</CardTitle>
//           <CardDescription>System-managed information.</CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-4">
//           <DetailRow label="Account ID">
//             <span className="font-mono text-xs">{staff.id}</span>
//           </DetailRow>

//           <DetailRow label="Email verified on">
//             {staff.emailVerified
//               ? formatDate(staff.emailVerified)
//               : "Not verified"}
//           </DetailRow>

//           <DetailRow label="Profile image">
//             {staff.image ? (
//               <span className="break-all font-mono text-xs">{staff.image}</span>
//             ) : (
//               <span className="text-muted-foreground">None</span>
//             )}
//           </DetailRow>

//           <DetailRow label="Created">{formatDate(staff.createdAt)}</DetailRow>
//           <DetailRow label="Last updated">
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

// Mirrors the API response. Never include password fields here.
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
  });
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="text-sm font-medium">{children}</div>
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
      <SelectTrigger id={id}>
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

  // Password generation happens on the server.
  function handleGenerateToggle(checked: boolean) {
    setGeneratePassword(checked);

    if (checked) {
      setCustomPassword("");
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

        // Display the server-generated password only after success.
        if (result.temporaryPassword) {
          setNewPassword(result.temporaryPassword);
        }

        setGeneratePassword(false);
        setCustomPassword("");

        router.refresh();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update staff.",
        );
      }
    });
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Staff Information */}
        <Card>
          <CardHeader>
            <CardTitle>Staff Information</CardTitle>
            <CardDescription>
              Update the account information below.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>

              <Input
                id="username"
                value={values.username}
                onChange={(event) => setField("username", event.target.value)}
                placeholder="Enter username"
                required
                minLength={2}
                maxLength={50}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>

              <Input
                id="email"
                type="email"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>

              <Input
                id="phone"
                type="tel"
                value={values.phone}
                onChange={(event) => setField("phone", event.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>

              {canChangeRole ? (
                <Select
                  value={values.role}
                  onValueChange={(value) => setField("role", value as Role)}
                >
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="STAFF">Staff</SelectItem>

                    <SelectItem value="ADMIN">Admin</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Input id="role" value="Staff" disabled />
              )}
            </div>
          </CardContent>
        </Card>

        {/* Access and Security */}
        <Card>
          <CardHeader>
            <CardTitle>Access and Security</CardTitle>
            <CardDescription>
              Control sign-in access and account security.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="isActive">Account Status</Label>

                <BooleanSelect
                  id="isActive"
                  value={values.isActive}
                  onChange={(value) => setField("isActive", value)}
                  trueLabel="Active"
                  falseLabel="Inactive"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emailVerified">Email Verification</Label>

                <BooleanSelect
                  id="emailVerified"
                  value={values.emailVerified}
                  onChange={(value) => setField("emailVerified", value)}
                  trueLabel="Verified"
                  falseLabel="Unverified"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mustChangePassword">Password Change</Label>

                <BooleanSelect
                  id="mustChangePassword"
                  value={values.mustChangePassword}
                  onChange={(value) => setField("mustChangePassword", value)}
                  trueLabel="Required at next login"
                  falseLabel="Not required"
                />
              </div>
            </div>

            {/* Password Management */}
            <div className="space-y-4 rounded-lg border p-4">
              <div>
                <h3 className="text-sm font-semibold">Password Management</h3>

                <p className="text-sm text-muted-foreground">
                  Leave the password options unchanged to keep the current
                  password.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="generatePassword"
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded"
                  checked={generatePassword}
                  onChange={(event) =>
                    handleGenerateToggle(event.target.checked)
                  }
                />

                <div className="space-y-1">
                  <Label htmlFor="generatePassword">
                    Generate a temporary password
                  </Label>

                  <p className="text-xs text-muted-foreground">
                    A secure temporary password will be generated when you save
                    the changes.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Or set a custom password</Label>

                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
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

                <p className="text-xs text-muted-foreground">
                  Setting a new password will require the staff member to change
                  it at their next login.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600"
          >
            {error}
          </div>
        )}

        {/* Success Message */}
        {message && (
          <div
            role="status"
            className="rounded-md border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-600"
          >
            {message}
          </div>
        )}

        {/* Generated Password */}
        {newPassword && (
          <Card className="border-amber-500/40">
            <CardHeader>
              <CardTitle>Temporary Password</CardTitle>

              <CardDescription>
                Copy this password and share it securely with the staff member.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  value={newPassword}
                  readOnly
                  className="font-mono"
                  aria-label="Generated temporary password"
                />

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleCopy(newPassword)}
                >
                  {copied ? "Copied" : "Copy Password"}
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                The staff member must change this password at their next login.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() =>
              newPassword ? router.push("/admin/staff") : router.back()
            }
          >
            {newPassword ? "Back to Staff" : "Cancel"}
          </Button>

          <Button type="submit" disabled={isPending}>
            {isPending ? "Updating..." : "Update Staff"}
          </Button>
        </div>
      </form>

      {/* Read-only Account Details */}
      <Card>
        <CardHeader>
          <CardTitle>Account Details</CardTitle>

          <CardDescription>
            System-managed information about this account.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <DetailRow label="Account ID">
            <span className="break-all font-mono text-xs">{staff.id}</span>
          </DetailRow>

          <DetailRow label="Current Status">
            {staff.isActive ? "Active" : "Inactive"}
          </DetailRow>

          <DetailRow label="Email Verified">
            {staff.emailVerified
              ? formatDate(staff.emailVerified)
              : "Not verified"}
          </DetailRow>

          <DetailRow label="Password Status">
            {staff.mustChangePassword
              ? "Change required at next login"
              : "No change required"}
          </DetailRow>

          <DetailRow label="Profile Image">
            {staff.image ? (
              <span className="break-all font-mono text-xs">{staff.image}</span>
            ) : (
              <span className="text-muted-foreground">None</span>
            )}
          </DetailRow>

          <DetailRow label="Created">{formatDate(staff.createdAt)}</DetailRow>

          <DetailRow label="Last Updated">
            {formatDate(staff.updatedAt)}
          </DetailRow>
        </CardContent>
      </Card>
    </div>
  );
}
