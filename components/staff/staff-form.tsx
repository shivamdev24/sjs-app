// "use client";

// import { useState, useTransition, type FormEvent } from "react";
// import { useRouter } from "next/navigation";

// import { createStaffAction } from "@/actions/Staff";
// import type { Role } from "@/generated/prisma/client";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { Alert, AlertDescription } from "@/components/ui/alert";

// type Props = {
//   currentUserRole: Role;
// };

// export function StaffForm({ currentUserRole }: Props) {
//   const router = useRouter();
//   const [isPending, startTransition] = useTransition();

//   // Personal information
//   const [name, setName] = useState("");
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");

//   // Address information
//   const [city, setCity] = useState("");
//   const [state, setState] = useState("");
//   const [country, setCountry] = useState("");
//   const [postalCode, setPostalCode] = useState("");

//   // Account settings
//   const [role, setRole] = useState<"STAFF" | "ADMIN">("STAFF");
//   const [isActive, setIsActive] = useState(true);

//   // Feedback
//   const [error, setError] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");
//   const [temporaryPassword, setTemporaryPassword] = useState("");
//   const [accountCreated, setAccountCreated] = useState(false);
//   const [copied, setCopied] = useState(false);

//   const canCreateAdmin = currentUserRole === "SUPER_ADMIN";

//   function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     setError("");
//     setSuccessMessage("");
//     setTemporaryPassword("");
//     setAccountCreated(false);
//     setCopied(false);

//     const formData = new FormData();

//     // Personal information
//     formData.set("name", name.trim());
//     formData.set("username", username.trim());
//     formData.set("email", email.trim().toLowerCase());
//     formData.set("phone", phone.trim());

//     // Address information
//     formData.set("city", city.trim());
//     formData.set("state", state.trim());
//     formData.set("country", country.trim());
//     formData.set("postalCode", postalCode.trim());

//     // Account settings
//     formData.set("role", role);
//     formData.set("isActive", String(isActive));

//     startTransition(async () => {
//       try {
//         const result = await createStaffAction(formData);

//         if (!result.success) {
//           setError(result.message);
//           return;
//         }

//         setSuccessMessage(result.message);
//         setTemporaryPassword(result.temporaryPassword ?? "");
//         setAccountCreated(true);

//         // Refresh staff data.
//         router.refresh();
//       } catch (err) {
//         console.error("Create staff error:", err);
//         setError("Something went wrong while creating the account.");
//       }
//     });
//   }

//   async function copyPassword() {
//     if (!temporaryPassword) return;

//     try {
//       await navigator.clipboard.writeText(temporaryPassword);
//       setCopied(true);
//     } catch {
//       setError("Unable to copy password. Please copy it manually.");
//     }
//   }

//   function resetForm() {
//     setName("");
//     setUsername("");
//     setEmail("");
//     setPhone("");
//     setCity("");
//     setState("");
//     setCountry("");
//     setPostalCode("");
//     setRole("STAFF");
//     setIsActive(true);

//     setError("");
//     setSuccessMessage("");
//     setTemporaryPassword("");
//     setAccountCreated(false);
//     setCopied(false);
//   }

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>
//           {accountCreated ? "Staff Account Created" : "Create Staff Account"}
//         </CardTitle>
//       </CardHeader>

//       <CardContent className="space-y-6">
//         {error && (
//           <Alert variant="destructive">
//             <AlertDescription>{error}</AlertDescription>
//           </Alert>
//         )}

//         {accountCreated ? (
//           <div className="space-y-5">
//             <Alert>
//               <AlertDescription>
//                 <div className="space-y-2">
//                   <p className="font-semibold">Account created successfully!</p>

//                   <p className="text-sm text-muted-foreground">
//                     {successMessage}
//                   </p>
//                 </div>
//               </AlertDescription>
//             </Alert>

//             {temporaryPassword ? (
//               <div className="space-y-3 rounded-lg border p-4">
//                 <div>
//                   <Label>Temporary Password</Label>
//                   <p className="mt-1 text-sm text-muted-foreground">
//                     Share this password securely with the staff member.
//                   </p>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-2">
//                   <code className="break-all rounded-md bg-muted px-3 py-2 font-mono text-sm">
//                     {temporaryPassword}
//                   </code>

//                   <Button
//                     type="button"
//                     variant="outline"
//                     size="sm"
//                     onClick={copyPassword}
//                   >
//                     {copied ? "Copied!" : "Copy Password"}
//                   </Button>
//                 </div>

//                 <p className="text-xs text-muted-foreground">
//                   This password is displayed only once. The staff member must
//                   change it after their first login.
//                 </p>
//               </div>
//             ) : (
//               <Alert variant="destructive">
//                 <AlertDescription>
//                   The account was created, but no temporary password was
//                   returned. Check the server action response before providing
//                   login credentials.
//                 </AlertDescription>
//               </Alert>
//             )}

//             <div className="flex flex-wrap gap-3">
//               <Button type="button" onClick={() => router.push("/admin/staff")}>
//                 Go to Staff Management
//               </Button>

//               <Button type="button" variant="outline" onClick={resetForm}>
//                 Create Another Account
//               </Button>
//             </div>
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Personal Information */}
//             <section className="space-y-4">
//               <div>
//                 <h3 className="font-semibold">Personal Information</h3>
//                 <p className="text-sm text-muted-foreground">
//                   Basic details of the staff member.
//                 </p>
//               </div>

//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div className="space-y-2">
//                   <Label htmlFor="name">Full Name *</Label>
//                   <Input
//                     id="name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Enter full name"
//                     minLength={2}
//                     maxLength={100}
//                     required
//                     disabled={isPending}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="username">Username *</Label>
//                   <Input
//                     id="username"
//                     value={username}
//                     onChange={(e) => setUsername(e.target.value)}
//                     placeholder="Enter username"
//                     minLength={2}
//                     maxLength={50}
//                     pattern="[a-zA-Z0-9._-]+"
//                     title="Only letters, numbers, dots, underscores and hyphens are allowed."
//                     required
//                     disabled={isPending}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="email">Email Address *</Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="staff@example.com"
//                     maxLength={254}
//                     required
//                     disabled={isPending}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="phone">Phone Number</Label>
//                   <Input
//                     id="phone"
//                     type="tel"
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     placeholder="Enter phone number"
//                     maxLength={20}
//                     disabled={isPending}
//                   />
//                 </div>
//               </div>
//             </section>

//             <div className="border-t" />

//             {/* Address Information */}
//             <section className="space-y-4">
//               <div>
//                 <h3 className="font-semibold">Address Information</h3>
//                 <p className="text-sm text-muted-foreground">
//                   Contact and location details.
//                 </p>
//               </div>

//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div className="space-y-2">
//                   <Label htmlFor="city">City</Label>
//                   <Input
//                     id="city"
//                     value={city}
//                     onChange={(e) => setCity(e.target.value)}
//                     placeholder="Enter city"
//                     disabled={isPending}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="state">State</Label>
//                   <Input
//                     id="state"
//                     value={state}
//                     onChange={(e) => setState(e.target.value)}
//                     placeholder="Enter state"
//                     disabled={isPending}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="country">Country</Label>
//                   <Input
//                     id="country"
//                     value={country}
//                     onChange={(e) => setCountry(e.target.value)}
//                     placeholder="Enter country"
//                     disabled={isPending}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="postalCode">Postal Code</Label>
//                   <Input
//                     id="postalCode"
//                     value={postalCode}
//                     onChange={(e) => setPostalCode(e.target.value)}
//                     placeholder="Enter postal code"
//                     maxLength={20}
//                     disabled={isPending}
//                   />
//                 </div>
//               </div>
//             </section>

//             <div className="border-t" />

//             {/* Account Settings */}
//             <section className="space-y-4">
//               <div>
//                 <h3 className="font-semibold">Account Settings</h3>
//                 <p className="text-sm text-muted-foreground">
//                   Configure account access and permissions.
//                 </p>
//               </div>

//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div className="space-y-2">
//                   <Label htmlFor="role">Account Role *</Label>

//                   <Select
//                     value={role}
//                     onValueChange={(value) =>
//                       setRole(value as "STAFF" | "ADMIN")
//                     }
//                     disabled={isPending}
//                   >
//                     <SelectTrigger id="role">
//                       <SelectValue placeholder="Select role" />
//                     </SelectTrigger>

//                     <SelectContent>
//                       <SelectItem value="STAFF">Staff</SelectItem>

//                       {canCreateAdmin && (
//                         <SelectItem value="ADMIN">Admin</SelectItem>
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="status">Account Status</Label>

//                   <Select
//                     value={isActive ? "active" : "inactive"}
//                     onValueChange={(value) => setIsActive(value === "active")}
//                     disabled={isPending}
//                   >
//                     <SelectTrigger id="status">
//                       <SelectValue />
//                     </SelectTrigger>

//                     <SelectContent>
//                       <SelectItem value="active">Active</SelectItem>
//                       <SelectItem value="inactive">Inactive</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>
//             </section>

//             {/* Password Information */}
//             <div className="rounded-lg border bg-muted/30 p-4">
//               <p className="text-sm font-medium">Password & Security</p>

//               <p className="mt-1 text-sm text-muted-foreground">
//                 A temporary password will be generated securely on the server.
//                 The staff member must change it after their first login.
//               </p>
//             </div>

//             {/* Actions */}
//             <div className="flex flex-wrap gap-3">
//               <Button type="submit" disabled={isPending}>
//                 {isPending ? "Creating Account..." : "Create Staff Account"}
//               </Button>

//               <Button
//                 type="button"
//                 variant="outline"
//                 disabled={isPending}
//                 onClick={() => router.push("/admin/staff")}
//               >
//                 Cancel
//               </Button>
//             </div>
//           </form>
//         )}
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clipboard,
  Copy,
  KeyRound,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  UserPlus,
  Users,
} from "lucide-react";

import { createStaffAction } from "@/actions/Staff";
import type { Role } from "@/generated/prisma/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Card, CardContent } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Alert, AlertDescription } from "@/components/ui/alert";

type Props = {
  currentUserRole: Role;
};

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fce9e3] text-[#a80707] dark:bg-[#4a201c] dark:text-[#ff9b88]">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
          {title}
        </h3>
        <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
          {description}
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor={htmlFor}
        className="text-sm font-semibold text-[#70443b] dark:text-[#e7c7b6]"
      >
        {label}
        {required && <span className="ml-1 text-[#a80707]">*</span>}
      </Label>
      {children}
    </div>
  );
}

const inputClass =
  "h-11 rounded-xl border-[#e6d7c1] bg-[#fffdf9] text-[#5c201d] placeholder:text-[#b49b8c] focus-visible:border-[#a80707] focus-visible:ring-[#a80707]/20 dark:border-[#65413a] dark:bg-[#1f0c0b] dark:text-[#f8e8d0] dark:placeholder:text-[#92766b]";

export function StaffForm({ currentUserRole }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const [role, setRole] = useState<"STAFF" | "ADMIN">("STAFF");
  const [isActive, setIsActive] = useState(true);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [temporaryPassword, setTemporaryPassword] = useState("");
  const [accountCreated, setAccountCreated] = useState(false);
  const [copied, setCopied] = useState(false);

  const canCreateAdmin = currentUserRole === "SUPER_ADMIN";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccessMessage("");
    setTemporaryPassword("");
    setAccountCreated(false);
    setCopied(false);

    const formData = new FormData();

    formData.set("name", name.trim());
    formData.set("username", username.trim());
    formData.set("email", email.trim().toLowerCase());
    formData.set("phone", phone.trim());

    formData.set("city", city.trim());
    formData.set("state", state.trim());
    formData.set("country", country.trim());
    formData.set("postalCode", postalCode.trim());

    formData.set("role", role);
    formData.set("isActive", String(isActive));

    startTransition(async () => {
      try {
        const result = await createStaffAction(formData);

        if (!result.success) {
          setError(result.message);
          return;
        }

        setSuccessMessage(result.message);
        setTemporaryPassword(result.temporaryPassword ?? "");
        setAccountCreated(true);

        router.refresh();
      } catch (err) {
        console.error("Create staff error:", err);
        setError("Something went wrong while creating the account.");
      }
    });
  }

  async function copyPassword() {
    if (!temporaryPassword) return;

    try {
      await navigator.clipboard.writeText(temporaryPassword);
      setCopied(true);
    } catch {
      setError("Unable to copy password. Please copy it manually.");
    }
  }

  function resetForm() {
    setName("");
    setUsername("");
    setEmail("");
    setPhone("");
    setCity("");
    setState("");
    setCountry("");
    setPostalCode("");
    setRole("STAFF");
    setIsActive(true);

    setError("");
    setSuccessMessage("");
    setTemporaryPassword("");
    setAccountCreated(false);
    setCopied(false);
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert
          variant="destructive"
          className="rounded-xl border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {accountCreated ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900 dark:bg-emerald-950/30">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-300">
                  Staff Account Created!
                </h3>
                <p className="mt-1 text-sm leading-6 text-emerald-800 dark:text-emerald-200">
                  {successMessage}
                </p>
              </div>
            </div>
          </div>

          {temporaryPassword ? (
            <Card className="overflow-hidden rounded-2xl border-[#dfc58e] bg-[#fffaf0] shadow-none dark:border-[#80552a] dark:bg-[#30200e]">
              <div className="flex items-center gap-3 border-b border-[#ead9b9] bg-[#fbf0d8] px-5 py-4 dark:border-[#684820] dark:bg-[#493315]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4dfae] text-[#8a5a12] dark:bg-[#62451d] dark:text-[#f2c56c]">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#68451b] dark:text-[#f2d59a]">
                    Temporary Password
                  </h3>
                  <p className="text-xs text-[#947447] dark:text-[#d6b878]">
                    Share this credential securely
                  </p>
                </div>
              </div>

              <CardContent className="space-y-4 p-5">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <code className="flex min-h-12 flex-1 items-center break-all rounded-xl border border-[#e6d3ad] bg-white px-4 py-3 font-mono text-sm font-bold text-[#5c201d] dark:border-[#684820] dark:bg-[#1f0c0b] dark:text-[#f8e8d0]">
                    {temporaryPassword}
                  </code>

                  <Button
                    type="button"
                    onClick={copyPassword}
                    className="h-12 rounded-xl bg-[#a80707] px-5 font-semibold text-white hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#351513] dark:hover:bg-[#e2a333]"
                  >
                    {copied ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Password
                      </>
                    )}
                  </Button>
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-[#f8edda] p-3 text-xs leading-5 text-[#795b35] dark:bg-[#493315] dark:text-[#e3c68d]">
                  <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0" />
                  This password is displayed only once. The staff member must
                  change it after their first login. Share it through a secure
                  channel.
                </div>
              </CardContent>
            </Card>
          ) : (
            <Alert variant="destructive" className="rounded-xl">
              <AlertDescription>
                The account was created, but no temporary password was returned.
                Check the server action response before providing login
                credentials.
              </AlertDescription>
            </Alert>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={() => router.push("/admin/staff")}
              className="h-11 rounded-xl bg-[#a80707] px-5 font-semibold text-white hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#351513] dark:hover:bg-[#e2a333]"
            >
              <Users className="mr-2 h-4 w-4" />
              Go to Staff Management
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              className="h-11 rounded-xl border-[#d9c5a4] bg-white px-5 font-semibold text-[#70443b] hover:bg-[#fff6e8] dark:border-[#65413a] dark:bg-[#1f0c0b] dark:text-[#f2d5c4] dark:hover:bg-[#391715]"
            >
              <UserPlus className="mr-2 h-4 w-4" />
              Create Another Account
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          <section className="space-y-5">
            <SectionHeading
              icon={User}
              title="Personal Information"
              description="Enter the basic identity and contact details of the staff member."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" htmlFor="name" required>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  minLength={2}
                  maxLength={100}
                  required
                  disabled={isPending}
                  className={inputClass}
                />
              </Field>

              <Field label="Username" htmlFor="username" required>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. john.smith"
                  minLength={2}
                  maxLength={50}
                  pattern="[a-zA-Z0-9._-]+"
                  title="Only letters, numbers, dots, underscores and hyphens are allowed."
                  required
                  disabled={isPending}
                  className={inputClass}
                />
              </Field>

              <Field label="Email Address" htmlFor="email" required>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a88c7e]" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="staff@example.com"
                    maxLength={254}
                    required
                    disabled={isPending}
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </Field>

              <Field label="Phone Number" htmlFor="phone">
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a88c7e]" />
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    maxLength={20}
                    disabled={isPending}
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </Field>
            </div>
          </section>

          <div className="h-px bg-[#eee1cd] dark:bg-[#57302b]" />

          <section className="space-y-5">
            <SectionHeading
              icon={MapPin}
              title="Address Information"
              description="Add the staff member's location and postal details."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="City" htmlFor="city">
                <Input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter city"
                  disabled={isPending}
                  className={inputClass}
                />
              </Field>

              <Field label="State" htmlFor="state">
                <Input
                  id="state"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Enter state"
                  disabled={isPending}
                  className={inputClass}
                />
              </Field>

              <Field label="Country" htmlFor="country">
                <Input
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Enter country"
                  disabled={isPending}
                  className={inputClass}
                />
              </Field>

              <Field label="Postal Code" htmlFor="postalCode">
                <Input
                  id="postalCode"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="Enter postal code"
                  maxLength={20}
                  disabled={isPending}
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          <div className="h-px bg-[#eee1cd] dark:bg-[#57302b]" />

          <section className="space-y-5">
            <SectionHeading
              icon={ShieldCheck}
              title="Account Settings"
              description="Choose the account role and control whether the account is active."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Account Role" htmlFor="role" required>
                <Select
                  value={role}
                  onValueChange={(value) => setRole(value as "STAFF" | "ADMIN")}
                  disabled={isPending}
                >
                  <SelectTrigger
                    id="role"
                    className="h-11 rounded-xl border-[#e6d7c1] bg-[#fffdf9] text-[#5c201d] dark:border-[#65413a] dark:bg-[#1f0c0b] dark:text-[#f8e8d0]"
                  >
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="STAFF">Staff</SelectItem>
                    {canCreateAdmin && (
                      <SelectItem value="ADMIN">Admin</SelectItem>
                    )}
                  </SelectContent>
                </Select>
                <p className="text-xs text-[#96766a] dark:text-[#c4a296]">
                  {canCreateAdmin
                    ? "You can assign Staff or Admin permissions."
                    : "Your role allows you to create Staff accounts only."}
                </p>
              </Field>

              <Field label="Account Status" htmlFor="status">
                <Select
                  value={isActive ? "active" : "inactive"}
                  onValueChange={(value) => setIsActive(value === "active")}
                  disabled={isPending}
                >
                  <SelectTrigger
                    id="status"
                    className="h-11 rounded-xl border-[#e6d7c1] bg-[#fffdf9] text-[#5c201d] dark:border-[#65413a] dark:bg-[#1f0c0b] dark:text-[#f8e8d0]"
                  >
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="active">
                      <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    </SelectItem>
                    <SelectItem value="inactive">
                      <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-500" />
                        Inactive
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </section>

          <div className="rounded-2xl border border-[#dfc58e] bg-gradient-to-r from-[#fff8e9] to-[#f9ebd0] p-5 dark:border-[#80552a] dark:from-[#30200e] dark:to-[#39230f]">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3dfb5] text-[#946018] dark:bg-[#62451d] dark:text-[#f2c56c]">
                <LockKeyhole className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#68451b] dark:text-[#f2d59a]">
                  Password & Security
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#8d7049] dark:text-[#d6b878]">
                  A temporary password will be generated securely on the server.
                  The staff member will be required to change it after their
                  first login.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#eee1cd] pt-6 dark:border-[#57302b] sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => router.push("/admin/staff")}
              className="h-11 rounded-xl border-[#d9c5a4] bg-white px-6 font-semibold text-[#70443b] hover:bg-[#fff6e8] dark:border-[#65413a] dark:bg-[#1f0c0b] dark:text-[#f2d5c4] dark:hover:bg-[#391715]"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isPending}
              className="h-11 rounded-xl bg-gradient-to-r from-[#a80707] to-[#7d1714] px-6 font-semibold text-white shadow-md shadow-[#7a201a]/15 transition hover:from-[#8e0606] hover:to-[#64110f] dark:from-[#f2b84b] dark:to-[#d9952e] dark:text-[#351513] dark:hover:from-[#e2a333] dark:hover:to-[#c78320]"
            >
              {isPending ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white dark:border-[#351513]/30 dark:border-t-[#351513]" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Create Staff Account
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
