// "use client";

// import { useState, useTransition } from "react";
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

//   // Address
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
//   const [copied, setCopied] = useState(false);

//   const canCreateAdmin = currentUserRole === "SUPER_ADMIN";

//   function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     setError("");
//     setSuccessMessage("");
//     setTemporaryPassword("");
//     setCopied(false);

//     const formData = new FormData();

//     formData.set("name", name.trim());
//     formData.set("username", username.trim());
//     formData.set("email", email.trim());
//     formData.set("phone", phone.trim());

//     formData.set("city", city.trim());
//     formData.set("state", state.trim());
//     formData.set("country", country.trim());
//     formData.set("postalCode", postalCode.trim());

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

//         setName("");
//         setUsername("");
//         setEmail("");
//         setPhone("");
//         setCity("");
//         setState("");
//         setCountry("");
//         setPostalCode("");
//         setRole("STAFF");
//         setIsActive(true);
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

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Create Staff Account</CardTitle>
//       </CardHeader>

//       <CardContent className="space-y-6">
//         {error && (
//           <Alert variant="destructive">
//             <AlertDescription>{error}</AlertDescription>
//           </Alert>
//         )}

//         {temporaryPassword ? (
//           <Alert>
//             <AlertDescription>
//               <div className="space-y-4">
//                 <div>
//                   <p className="font-semibold">Account created successfully!</p>
//                   <p className="text-sm text-muted-foreground">
//                     {successMessage}
//                   </p>
//                 </div>

//                 <div className="space-y-2">
//                   <Label>Temporary Password</Label>

//                   <div className="flex flex-wrap items-center gap-2">
//                     <code className="rounded bg-muted px-3 py-2 font-mono">
//                       {temporaryPassword}
//                     </code>

//                     <Button
//                       type="button"
//                       variant="outline"
//                       size="sm"
//                       onClick={copyPassword}
//                     >
//                       {copied ? "Copied!" : "Copy Password"}
//                     </Button>
//                   </div>

//                   <p className="text-xs text-muted-foreground">
//                     Save this password securely. It will only be displayed here
//                     once. The staff member must change it after login.
//                   </p>
//                 </div>

//                 <Button
//                   type="button"
//                   onClick={() => router.push("/admin/staff")}
//                 >
//                   Go to Staff Management
//                 </Button>
//               </div>
//             </AlertDescription>
//           </Alert>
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
//                     required
//                     minLength={2}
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
//                     required
//                     minLength={2}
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
//                   Optional contact and location details.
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
//                   Configure access and account status.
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
//                   <Label>Account Status</Label>

//                   <Select
//                     value={isActive ? "active" : "inactive"}
//                     onValueChange={(value) => setIsActive(value === "active")}
//                     disabled={isPending}
//                   >
//                     <SelectTrigger>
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

//             <div className="rounded-md border bg-muted/30 p-4 text-sm text-muted-foreground">
//               A temporary password will be generated automatically by the
//               server. The staff member will be required to change it after their
//               first login.
//             </div>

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

import { createStaffAction } from "@/actions/Staff";
import type { Role } from "@/generated/prisma/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

export function StaffForm({ currentUserRole }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Personal information
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Address information
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [postalCode, setPostalCode] = useState("");

  // Account settings
  const [role, setRole] = useState<"STAFF" | "ADMIN">("STAFF");
  const [isActive, setIsActive] = useState(true);

  // Feedback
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

    // Personal information
    formData.set("name", name.trim());
    formData.set("username", username.trim());
    formData.set("email", email.trim().toLowerCase());
    formData.set("phone", phone.trim());

    // Address information
    formData.set("city", city.trim());
    formData.set("state", state.trim());
    formData.set("country", country.trim());
    formData.set("postalCode", postalCode.trim());

    // Account settings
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

        // Refresh staff data.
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
    <Card>
      <CardHeader>
        <CardTitle>
          {accountCreated ? "Staff Account Created" : "Create Staff Account"}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {accountCreated ? (
          <div className="space-y-5">
            <Alert>
              <AlertDescription>
                <div className="space-y-2">
                  <p className="font-semibold">Account created successfully!</p>

                  <p className="text-sm text-muted-foreground">
                    {successMessage}
                  </p>
                </div>
              </AlertDescription>
            </Alert>

            {temporaryPassword ? (
              <div className="space-y-3 rounded-lg border p-4">
                <div>
                  <Label>Temporary Password</Label>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Share this password securely with the staff member.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <code className="break-all rounded-md bg-muted px-3 py-2 font-mono text-sm">
                    {temporaryPassword}
                  </code>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={copyPassword}
                  >
                    {copied ? "Copied!" : "Copy Password"}
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground">
                  This password is displayed only once. The staff member must
                  change it after their first login.
                </p>
              </div>
            ) : (
              <Alert variant="destructive">
                <AlertDescription>
                  The account was created, but no temporary password was
                  returned. Check the server action response before providing
                  login credentials.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex flex-wrap gap-3">
              <Button type="button" onClick={() => router.push("/admin/staff")}>
                Go to Staff Management
              </Button>

              <Button type="button" variant="outline" onClick={resetForm}>
                Create Another Account
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <section className="space-y-4">
              <div>
                <h3 className="font-semibold">Personal Information</h3>
                <p className="text-sm text-muted-foreground">
                  Basic details of the staff member.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    minLength={2}
                    maxLength={100}
                    required
                    disabled={isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username">Username *</Label>
                  <Input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    minLength={2}
                    maxLength={50}
                    pattern="[a-zA-Z0-9._-]+"
                    title="Only letters, numbers, dots, underscores and hyphens are allowed."
                    required
                    disabled={isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="staff@example.com"
                    maxLength={254}
                    required
                    disabled={isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    maxLength={20}
                    disabled={isPending}
                  />
                </div>
              </div>
            </section>

            <div className="border-t" />

            {/* Address Information */}
            <section className="space-y-4">
              <div>
                <h3 className="font-semibold">Address Information</h3>
                <p className="text-sm text-muted-foreground">
                  Contact and location details.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city"
                    disabled={isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Enter state"
                    disabled={isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Enter country"
                    disabled={isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    id="postalCode"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Enter postal code"
                    maxLength={20}
                    disabled={isPending}
                  />
                </div>
              </div>
            </section>

            <div className="border-t" />

            {/* Account Settings */}
            <section className="space-y-4">
              <div>
                <h3 className="font-semibold">Account Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Configure account access and permissions.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="role">Account Role *</Label>

                  <Select
                    value={role}
                    onValueChange={(value) =>
                      setRole(value as "STAFF" | "ADMIN")
                    }
                    disabled={isPending}
                  >
                    <SelectTrigger id="role">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="STAFF">Staff</SelectItem>

                      {canCreateAdmin && (
                        <SelectItem value="ADMIN">Admin</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Account Status</Label>

                  <Select
                    value={isActive ? "active" : "inactive"}
                    onValueChange={(value) => setIsActive(value === "active")}
                    disabled={isPending}
                  >
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Password Information */}
            <div className="rounded-lg border bg-muted/30 p-4">
              <p className="text-sm font-medium">Password & Security</p>

              <p className="mt-1 text-sm text-muted-foreground">
                A temporary password will be generated securely on the server.
                The staff member must change it after their first login.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={isPending}>
                {isPending ? "Creating Account..." : "Create Staff Account"}
              </Button>

              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={() => router.push("/admin/staff")}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
