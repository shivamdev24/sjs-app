// "use client";

// import { useMemo, useState, useTransition } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { Pencil, Trash, UserCheck, UserX } from "lucide-react";

// import { deleteStaffAction, setStaffActiveAction } from "@/actions/Staff";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// import type { Role } from "@/generated/prisma/client";

// export type StaffMember = {
//   id: string;
//   username: string | null;
//   email: string;
//   role: Role;
//   passwordEncrypted: string | null;
//   isActive: boolean;
//   emailVerified: string | null;
//   image: string | null;
//   mustChangePassword: boolean;
//   createdAt: string;
//   updatedAt: string;
//   profile: { phone: string | null } | null;
// };

// type StaffTableProps = {
//   staff: StaffMember[];
//   currentUserRole: Role;
// };

// const COLUMN_COUNT = 11;

// export function StaffTable({ staff, currentUserRole }: StaffTableProps) {
//   const router = useRouter();
//   const [search, setSearch] = useState("");
//   const [statusMessage, setStatusMessage] = useState("");
//   const [updatingId, setUpdatingId] = useState<string | null>(null);
//   const [isPending, startTransition] = useTransition();
//   const [isPendingDelete, startDeleteTransition] = useTransition();

//   console.log("StaffTable rendered with staff:", staff);
//   const filteredStaff = useMemo(() => {
//     const query = search.trim().toLowerCase();
//     if (!query) return staff;

//     return staff.filter(
//       (member) =>
//         member.username?.toLowerCase().includes(query) ||
//         member.email.toLowerCase().includes(query) ||
//         member.role.toLowerCase().includes(query),
//     );
//   }, [staff, search]);

//   const activeStaff = filteredStaff.filter((member) => member.isActive);
//   const deactivatedStaff = filteredStaff.filter((member) => !member.isActive);

//   function canManage(member: StaffMember) {
//     if (member.role === "SUPER_ADMIN") return false;
//     if (currentUserRole === "SUPER_ADMIN") {
//       return member.role === "STAFF" || member.role === "ADMIN";
//     }
//     if (currentUserRole === "ADMIN") return member.role === "STAFF";
//     return false;
//   }

//   function handleStatusChange(member: StaffMember) {
//     const nextActive = !member.isActive;
//     setStatusMessage("");
//     setUpdatingId(member.id);

//     startTransition(async () => {
//       try {
//         const result = await setStaffActiveAction(member.id, nextActive);
//         setStatusMessage(result.message);
//         if (result.success) {
//           router.refresh();
//         }
//       } catch (error) {
//         setStatusMessage(
//           error instanceof Error ? error.message : "Failed to update status.",
//         );
//       } finally {
//         setUpdatingId(null);
//       }
//     });
//   }

//   function handleDelete(member: StaffMember) {
//     setStatusMessage("");
//     setUpdatingId(member.id);

//     startDeleteTransition(async () => {
//       try {
//         const result = await deleteStaffAction(member.id);
//         setStatusMessage(result.message);
//         if (result.success) {
//           router.refresh();
//         }
//       } catch (error) {
//         setStatusMessage(
//           error instanceof Error
//             ? error.message
//             : "Failed to delete staff member.",
//         );
//       } finally {
//         setUpdatingId(null);
//       }
//     });
//   }

//   function renderRow(member: StaffMember) {
//     const manageable = canManage(member);
//     const isUpdating = isPending && updatingId === member.id;
//     const label = member.username ?? member.email;

//     return (
//       <TableRow key={member.id}>
//         <TableCell className="font-medium">
//           {member.username || "Unnamed"}
//         </TableCell>
//         <TableCell>{member.email}</TableCell>
//         <TableCell>{member.profile?.phone || "—"}</TableCell>
//         <TableCell>
//           <Badge variant="outline">{member.role}</Badge>
//         </TableCell>
//         <TableCell>
//           <Badge variant={member.isActive ? "default" : "secondary"}>
//             {member.isActive ? "Active" : "Inactive"}
//           </Badge>
//         </TableCell>
//         <TableCell>
//           {member.emailVerified ? (
//             <Badge>Verified</Badge>
//           ) : (
//             <Badge variant="secondary">Unverified</Badge>
//           )}
//         </TableCell>
//         <TableCell>
//           {member.passwordEncrypted ? (
//             <Badge variant="secondary">{member.passwordEncrypted}</Badge>
//           ) : (
//             <span className="text-sm text-muted-foreground">
//               Change on first login
//             </span>
//           )}
//         </TableCell>
//         <TableCell>
//           {new Date(member.createdAt).toLocaleDateString("en-IN")}
//         </TableCell>
//         <TableCell>
//           {new Date(member.updatedAt).toLocaleDateString("en-IN")}
//         </TableCell>
//         <TableCell>
//           <span className="font-mono text-xs">{member.id}</span>
//         </TableCell>
//         <TableCell>
//           {manageable ? (
//             <div className="flex justify-end gap-1">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 title="Edit"
//                 aria-label={`Edit ${label}`}
//               >
//                 <Link href={`/admin/staff/${member.id}/edit`}>
//                   <Pencil className="h-4 w-4" />
//                 </Link>
//               </Button>

//               {member.isActive ? (
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   title="Deactivate"
//                   aria-label={`Deactivate ${label}`}
//                   disabled={isPending}
//                   onClick={() => handleStatusChange(member)}
//                   className="text-destructive hover:text-destructive"
//                 >
//                   {isUpdating ? (
//                     <span className="text-xs">…</span>
//                   ) : (
//                     <UserX className="h-4 w-4" />
//                   )}
//                 </Button>
//               ) : (
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   title="Activate"
//                   aria-label={`Activate ${label}`}
//                   disabled={isPending}
//                   onClick={() => handleStatusChange(member)}
//                   className="text-green-600 hover:text-green-600"
//                 >
//                   {isUpdating ? (
//                     <span className="text-xs">…</span>
//                   ) : (
//                     <UserCheck className="h-4 w-4" />
//                   )}
//                 </Button>
//               )}

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 title="Delete"
//                 aria-label={`Delete ${label}`}
//                 disabled={isPendingDelete}
//                 onClick={() => handleDelete(member)}
//                 className="text-destructive hover:text-destructive"
//               >
//                 {isUpdating ? (
//                   <span className="text-xs">…</span>
//                 ) : (
//                   <Trash className="h-4 w-4" />
//                 )}
//               </Button>
//             </div>
//           ) : (
//             <div className="text-right text-sm text-muted-foreground">—</div>
//           )}
//         </TableCell>
//       </TableRow>
//     );
//   }

//   function renderTable(rows: StaffMember[], emptyText: string) {
//     return (
//       <div className="rounded-md border">
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Username</TableHead>
//               <TableHead>Email</TableHead>
//               <TableHead>Phone</TableHead>
//               <TableHead>Role</TableHead>
//               <TableHead>Status</TableHead>
//               <TableHead>Email Verified</TableHead>
//               <TableHead>Password</TableHead>
//               <TableHead>Created</TableHead>
//               <TableHead>Updated</TableHead>
//               <TableHead>Account ID</TableHead>
//               <TableHead className="text-right">Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {rows.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={COLUMN_COUNT} className="h-24 text-center">
//                   {emptyText}
//                 </TableCell>
//               </TableRow>
//             ) : (
//               rows.map(renderRow)
//             )}
//           </TableBody>
//         </Table>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8">
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <Input
//           placeholder="Search staff by name, email, or role..."
//           value={search}
//           onChange={(event) => setSearch(event.target.value)}
//           className="max-w-sm"
//         />
//         <p className="text-sm text-muted-foreground">
//           {filteredStaff.length} staff member
//           {filteredStaff.length !== 1 ? "s" : ""}
//         </p>
//       </div>

//       {statusMessage && (
//         <p className="text-sm text-muted-foreground">{statusMessage}</p>
//       )}

//       <section className="space-y-3">
//         <h2 className="text-lg font-semibold">
//           Active staff ({activeStaff.length})
//         </h2>
//         {renderTable(activeStaff, "No active staff members found.")}
//       </section>

//       <section className="space-y-3">
//         <h2 className="text-lg font-semibold">
//           Deactivated staff ({deactivatedStaff.length})
//         </h2>
//         {renderTable(deactivatedStaff, "No deactivated staff members.")}
//       </section>
//     </div>
//   );
// }

"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Mail,
  Pencil,
  Phone,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserRound,
  UserX,
  Users,
  X,
  AlertCircle,
  LoaderCircle,
  LockKeyhole,
  MoreHorizontal,
} from "lucide-react";

import { deleteStaffAction, setStaffActiveAction } from "@/actions/Staff";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import type { Role } from "@/generated/prisma/client";

export type StaffMember = {
  id: string;
  username: string | null;
  email: string;
  role: Role;
  passwordEncrypted: string | null;
  isActive: boolean;
  emailVerified: string | null;
  image: string | null;
  mustChangePassword: boolean;
  createdAt: string;
  updatedAt: string;
  profile: { phone: string | null } | null;
};

type StaffTableProps = {
  staff: StaffMember[];
  currentUserRole: Role;
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function getInitials(member: StaffMember) {
  const name = member.username || member.email;
  return name.slice(0, 2).toUpperCase();
}

function getRoleStyle(role: Role) {
  switch (role) {
    case "SUPER_ADMIN":
      return "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-300";
    case "ADMIN":
      return "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300";
    default:
      return "border-[#ead8b8] bg-[#fff8e9] text-[#93621e] dark:border-[#65451f] dark:bg-[#3b2816] dark:text-[#f2c879]";
  }
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <Badge
      variant="outline"
      className={
        active
          ? "gap-1.5 rounded-full border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
          : "gap-1.5 rounded-full border-red-200 bg-red-50 px-2.5 py-1 text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
      }
    >
      <span
        className={`size-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-red-500"
        }`}
      />
      {active ? "Active" : "Inactive"}
    </Badge>
  );
}

function RoleBadge({ role }: { role: Role }) {
  return (
    <Badge
      variant="outline"
      className={`rounded-full px-2.5 py-1 font-semibold ${getRoleStyle(role)}`}
    >
      {role.replaceAll("_", " ")}
    </Badge>
  );
}

function VerificationBadge({ verified }: { verified: boolean }) {
  return (
    <Badge
      variant="outline"
      className={
        verified
          ? "gap-1 rounded-full border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
          : "gap-1 rounded-full border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
      }
    >
      {verified ? (
        <CheckCircle2 className="size-3" />
      ) : (
        <Clock3 className="size-3" />
      )}
      {verified ? "Verified" : "Unverified"}
    </Badge>
  );
}

export function StaffTable({ staff, currentUserRole }: StaffTableProps) {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusError, setStatusError] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [isPending, startTransition] = useTransition();
  const [isPendingDelete, startDeleteTransition] = useTransition();

  const filteredStaff = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return staff;

    return staff.filter((member) => {
      return (
        member.username?.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query) ||
        member.profile?.phone?.toLowerCase().includes(query) ||
        member.id.toLowerCase().includes(query)
      );
    });
  }, [staff, search]);

  const activeStaff = filteredStaff.filter((member) => member.isActive);
  const deactivatedStaff = filteredStaff.filter((member) => !member.isActive);

  const totalActive = staff.filter((member) => member.isActive).length;
  const totalInactive = staff.length - totalActive;

  function canManage(member: StaffMember) {
    if (member.role === "SUPER_ADMIN") return false;

    if (currentUserRole === "SUPER_ADMIN") {
      return member.role === "STAFF" || member.role === "ADMIN";
    }

    if (currentUserRole === "ADMIN") {
      return member.role === "STAFF";
    }

    return false;
  }

  function handleStatusChange(member: StaffMember) {
    const nextActive = !member.isActive;

    setStatusMessage("");
    setStatusError(false);
    setUpdatingId(member.id);

    startTransition(async () => {
      try {
        const result = await setStaffActiveAction(member.id, nextActive);

        setStatusMessage(result.message);
        setStatusError(!result.success);

        if (result.success) {
          router.refresh();
        }
      } catch (error) {
        setStatusError(true);
        setStatusMessage(
          error instanceof Error ? error.message : "Failed to update status.",
        );
      } finally {
        setUpdatingId(null);
      }
    });
  }

  function handleDelete(member: StaffMember) {
    setStatusMessage("");
    setStatusError(false);
    setDeletingId(member.id);

    startDeleteTransition(async () => {
      try {
        const result = await deleteStaffAction(member.id);

        setStatusMessage(result.message);
        setStatusError(!result.success);

        if (result.success) {
          router.refresh();
        }
      } catch (error) {
        setStatusError(true);
        setStatusMessage(
          error instanceof Error
            ? error.message
            : "Failed to delete staff member.",
        );
      } finally {
        setDeletingId(null);
      }
    });
  }

  function StaffActions({ member }: { member: StaffMember }) {
    const manageable = canManage(member);
    const isUpdating = isPending && updatingId === member.id;
    const isDeleting = isPendingDelete && deletingId === member.id;
    const label = member.username || member.email;

    if (!manageable) {
      return (
        <span className="text-xs text-[#b09a8b] dark:text-[#9d8174]">
          Restricted
        </span>
      );
    }

    return (
      <div className="flex items-center justify-end gap-1.5">
        <Button
          variant="ghost"
          size="icon"
          title="Edit staff"
          aria-label={`Edit ${label}`}
          className="size-9 rounded-xl text-blue-600 hover:bg-blue-50 hover:text-blue-700 dark:text-blue-300 dark:hover:bg-blue-950/40"
        >
          <Link href={`/admin/staff/${member.id}/edit`}>
            <Pencil className="size-4" />
          </Link>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          title={member.isActive ? "Deactivate" : "Activate"}
          aria-label={`${member.isActive ? "Deactivate" : "Activate"} ${label}`}
          disabled={isPending || isPendingDelete}
          onClick={() => handleStatusChange(member)}
          className={`size-9 rounded-xl ${
            member.isActive
              ? "text-amber-600 hover:bg-amber-50 hover:text-amber-700 dark:text-amber-300 dark:hover:bg-amber-950/40"
              : "text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
          }`}
        >
          {isUpdating ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : member.isActive ? (
            <UserX className="size-4" />
          ) : (
            <UserCheck className="size-4" />
          )}
        </Button>

        <AlertDialog>
          <AlertDialogTrigger>
            <Button
              variant="ghost"
              size="icon"
              title="Delete staff"
              aria-label={`Delete ${label}`}
              disabled={isPending || isPendingDelete}
              className="size-9 rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-300 dark:hover:bg-red-950/40"
            >
              {isDeleting ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <Trash2 className="size-4" />
              )}
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent className="rounded-2xl border-[#e8d9c5] dark:border-[#57302b] dark:bg-[#2b1110]">
            <AlertDialogHeader>
              <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-300">
                <Trash2 className="size-5" />
              </div>

              <AlertDialogTitle className="text-[#5c201d] dark:text-[#f8e9d0]">
                Delete staff member?
              </AlertDialogTitle>

              <AlertDialogDescription className="text-[#8a6b60] dark:text-[#c9a99b]">
                You are about to delete{" "}
                <strong className="text-[#5c201d] dark:text-[#f8e9d0]">
                  {label}
                </strong>
                . This action may be irreversible. Are you sure you want to
                continue?
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-xl dark:border-[#65413a] dark:bg-[#21100f] dark:text-[#f8e9d0]">
                Cancel
              </AlertDialogCancel>

              <AlertDialogAction
                onClick={(event) => {
                  event.preventDefault();
                  handleDelete(member);
                }}
                disabled={isPendingDelete}
                className="rounded-xl bg-red-600 text-white hover:bg-red-700"
              >
                {isDeleting ? (
                  <>
                    <LoaderCircle className="mr-2 size-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="mr-2 size-4" />
                    Delete Staff
                  </>
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  function renderRow(member: StaffMember) {
    return (
      <TableRow
        key={member.id}
        className="border-[#eee2d3] transition-colors hover:bg-[#fffaf2] dark:border-[#57302b] dark:hover:bg-[#351817]"
      >
        <TableCell>
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8c1b1b] to-[#c16b2b] text-xs font-bold text-white shadow-sm">
              {getInitials(member)}
            </div>

            <div className="min-w-0">
              <p className="truncate font-semibold text-[#5c201d] dark:text-[#f8e9d0]">
                {member.username || "Unnamed"}
              </p>
              <p className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
                Staff account
              </p>
            </div>
          </div>
        </TableCell>

        <TableCell>
          <div className="flex items-center gap-2 text-sm text-[#76574b] dark:text-[#ddc1ad]">
            <Mail className="size-3.5 shrink-0 text-[#b17a27]" />
            <span className="max-w-48 truncate">{member.email}</span>
          </div>
        </TableCell>

        <TableCell>
          <div className="flex items-center gap-2 text-sm text-[#76574b] dark:text-[#ddc1ad]">
            <Phone className="size-3.5 shrink-0 text-[#b17a27]" />
            {member.profile?.phone || "—"}
          </div>
        </TableCell>

        <TableCell>
          <RoleBadge role={member.role} />
        </TableCell>

        <TableCell>
          <StatusBadge active={member.isActive} />
        </TableCell>

        <TableCell>
          <VerificationBadge verified={Boolean(member.emailVerified)} />
        </TableCell>

        <TableCell>
          <div className="flex items-center gap-2 text-xs text-[#8a6b60] dark:text-[#c9a99b]">
            <LockKeyhole className="size-3.5 text-[#b17a27]" />
            {member.mustChangePassword ? "Change required" : "Password set"}
          </div>
        </TableCell>

        <TableCell>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#8a6b60] dark:text-[#c9a99b]">
            <CalendarDays className="size-3.5 text-[#b17a27]" />
            {formatDate(member.createdAt)}
          </span>
        </TableCell>

        <TableCell>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#8a6b60] dark:text-[#c9a99b]">
            <Clock3 className="size-3.5 text-[#b17a27]" />
            {formatDate(member.updatedAt)}
          </span>
        </TableCell>

        <TableCell>
          <span
            title={member.id}
            className="block max-w-32 truncate font-mono text-[11px] text-[#a58c7c] dark:text-[#a98a7c]"
          >
            {member.id}
          </span>
        </TableCell>

        <TableCell>
          <StaffActions member={member} />
        </TableCell>
      </TableRow>
    );
  }

  function renderTable(rows: StaffMember[], emptyText: string) {
    return (
      <div className="overflow-x-auto rounded-2xl border border-[#e8d9c5] bg-white dark:border-[#57302b] dark:bg-[#2b1110]">
        <Table>
          <TableHeader>
            <TableRow className="border-[#eee2d3] bg-[#fffaf2] hover:bg-[#fffaf2] dark:border-[#57302b] dark:bg-[#351817] dark:hover:bg-[#351817]">
              <TableHead className="min-w-48 text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Staff Member
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Email
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Phone
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Role
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Status
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Verification
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Password
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Created
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Updated
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Account ID
              </TableHead>
              <TableHead className="text-right text-xs font-bold uppercase tracking-wider text-[#8a5140] dark:text-[#e6b99a]">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={11} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-[#a58c7c] dark:text-[#a98a7c]">
                    <Users className="size-7 opacity-50" />
                    <span className="text-sm">{emptyText}</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              rows.map(renderRow)
            )}
          </TableBody>
        </Table>
      </div>
    );
  }

  function renderMobileCard(member: StaffMember) {
    const manageable = canManage(member);
    const isUpdating = isPending && updatingId === member.id;
    const isDeleting = isPendingDelete && deletingId === member.id;
    const label = member.username || member.email;

    return (
      <div
        key={member.id}
        className="rounded-2xl border border-[#e8d9c5] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8c1b1b] to-[#c16b2b] text-sm font-bold text-white">
              {getInitials(member)}
            </div>

            <div className="min-w-0">
              <p className="truncate font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                {member.username || "Unnamed"}
              </p>
              <p className="truncate text-xs text-[#a58c7c] dark:text-[#a98a7c]">
                {member.email}
              </p>
            </div>
          </div>

          <StatusBadge active={member.isActive} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <RoleBadge role={member.role} />
          <VerificationBadge verified={Boolean(member.emailVerified)} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#fdf8ef] p-3 dark:bg-[#21100f]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#a58c7c] dark:text-[#a98a7c]">
              Phone
            </p>
            <p className="mt-1 truncate text-xs font-medium text-[#70443a] dark:text-[#e6b99a]">
              {member.profile?.phone || "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#a58c7c] dark:text-[#a98a7c]">
              Password
            </p>
            <p className="mt-1 text-xs font-medium text-[#70443a] dark:text-[#e6b99a]">
              {member.mustChangePassword ? "Change required" : "Password set"}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#a58c7c] dark:text-[#a98a7c]">
              Created
            </p>
            <p className="mt-1 text-xs font-medium text-[#70443a] dark:text-[#e6b99a]">
              {formatDate(member.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#a58c7c] dark:text-[#a98a7c]">
              Updated
            </p>
            <p className="mt-1 text-xs font-medium text-[#70443a] dark:text-[#e6b99a]">
              {formatDate(member.updatedAt)}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#eee2d3] pt-3 dark:border-[#57302b]">
          <span
            title={member.id}
            className="max-w-[55%] truncate font-mono text-[10px] text-[#a58c7c] dark:text-[#a98a7c]"
          >
            ID: {member.id}
          </span>

          {manageable ? (
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant="outline"
                className="h-8 rounded-lg border-blue-200 px-2.5 text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-300 dark:hover:bg-blue-950/40"
              >
                <Link href={`/admin/staff/${member.id}/edit`}>
                  <Pencil className="mr-1.5 size-3.5" />
                  Edit
                </Link>
              </Button>

              <Button
                size="icon"
                variant="outline"
                title={member.isActive ? "Deactivate" : "Activate"}
                aria-label={`${member.isActive ? "Deactivate" : "Activate"} ${label}`}
                disabled={isPending || isPendingDelete}
                onClick={() => handleStatusChange(member)}
                className="size-8 rounded-lg border-[#e8d9c5] text-amber-700 hover:bg-amber-50 dark:border-[#65413a] dark:text-amber-300 dark:hover:bg-amber-950/40"
              >
                {isUpdating ? (
                  <LoaderCircle className="size-3.5 animate-spin" />
                ) : member.isActive ? (
                  <UserX className="size-3.5" />
                ) : (
                  <UserCheck className="size-3.5" />
                )}
              </Button>

              <AlertDialog>
                <AlertDialogTrigger>
                  <Button
                    size="icon"
                    variant="outline"
                    title="Delete"
                    aria-label={`Delete ${label}`}
                    disabled={isPending || isPendingDelete}
                    className="size-8 rounded-lg border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/60 dark:text-red-300 dark:hover:bg-red-950/40"
                  >
                    {isDeleting ? (
                      <LoaderCircle className="size-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="size-3.5" />
                    )}
                  </Button>
                </AlertDialogTrigger>

                <AlertDialogContent className="rounded-2xl dark:border-[#57302b] dark:bg-[#2b1110]">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-[#5c201d] dark:text-[#f8e9d0]">
                      Delete staff member?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="dark:text-[#c9a99b]">
                      Delete {label}? This action may be irreversible.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter>
                    <AlertDialogCancel className="rounded-xl dark:border-[#65413a] dark:text-[#f8e9d0]">
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={(event) => {
                        event.preventDefault();
                        handleDelete(member);
                      }}
                      className="rounded-xl bg-red-600 text-white hover:bg-red-700"
                    >
                      Delete Staff
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ) : (
            <span className="text-xs text-[#a58c7c] dark:text-[#a98a7c]">
              Restricted
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e8d9c5] bg-white p-4 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#9b8175] dark:text-[#c9a99b]">
                Total Staff
              </p>
              <p className="mt-2 text-2xl font-black text-[#5c201d] dark:text-[#f8e9d0]">
                {staff.length}
              </p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#fff0d5] text-[#a66a16] dark:bg-[#4b2b19] dark:text-[#f2b84b]">
              <Users className="size-5" />
            </div>
          </div>
          <p className="mt-2 text-xs text-[#a58c7c] dark:text-[#a98a7c]">
            Registered team accounts
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm dark:border-emerald-900/60 dark:bg-[#2b1110]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#9b8175] dark:text-[#c9a99b]">
                Active Staff
              </p>
              <p className="mt-2 text-2xl font-black text-emerald-700 dark:text-emerald-300">
                {totalActive}
              </p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
              <UserCheck className="size-5" />
            </div>
          </div>
          <p className="mt-2 text-xs text-[#a58c7c] dark:text-[#a98a7c]">
            Accounts with active access
          </p>
        </div>

        <div className="rounded-2xl border border-red-200 bg-white p-4 shadow-sm dark:border-red-900/60 dark:bg-[#2b1110]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#9b8175] dark:text-[#c9a99b]">
                Deactivated Staff
              </p>
              <p className="mt-2 text-2xl font-black text-red-700 dark:text-red-300">
                {totalInactive}
              </p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300">
              <UserX className="size-5" />
            </div>
          </div>
          <p className="mt-2 text-xs text-[#a58c7c] dark:text-[#a98a7c]">
            Accounts without active access
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#e8d9c5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#a58c7c] dark:text-[#a98a7c]" />

          <Input
            placeholder="Search by name, email, phone, role, or ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-11 rounded-xl border-[#e5d5c2] bg-[#fdfaf5] pl-10 pr-10 text-[#5c201d] placeholder:text-[#b9a394] focus-visible:ring-[#a80707]/30 dark:border-[#65413a] dark:bg-[#21100f] dark:text-[#f8e9d0] dark:placeholder:text-[#9b796d]"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a58c7c] hover:text-[#a80707] dark:text-[#a98a7c] dark:hover:text-[#f2b84b]"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <p className="text-sm text-[#8a6b60] dark:text-[#c9a99b]">
            Showing{" "}
            <span className="font-bold text-[#5c201d] dark:text-[#f8e9d0]">
              {filteredStaff.length}
            </span>{" "}
            of {staff.length} staff
          </p>
        </div>
      </div>

      {/* Feedback */}
      {statusMessage && (
        <div
          role={statusError ? "alert" : "status"}
          className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
            statusError
              ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
              : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300"
          }`}
        >
          {statusError ? (
            <AlertCircle className="size-5 shrink-0" />
          ) : (
            <CheckCircle2 className="size-5 shrink-0" />
          )}
          <p>{statusMessage}</p>
        </div>
      )}

      {/* Active Staff */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <UserCheck className="size-5" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                Active Staff
              </h2>
              <p className="text-xs text-[#9b8175] dark:text-[#c9a99b]">
                Staff members who can access their accounts
              </p>
            </div>
          </div>

          <Badge className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300">
            {activeStaff.length} Active
          </Badge>
        </div>

        <div className="hidden xl:block">
          {renderTable(activeStaff, "No active staff members found.")}
        </div>

        <div className="grid gap-3 xl:hidden">
          {activeStaff.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#e8d9c5] bg-white p-8 text-center text-sm text-[#9b8175] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#c9a99b]">
              No active staff members found.
            </div>
          ) : (
            activeStaff.map(renderMobileCard)
          )}
        </div>
      </section>

      {/* Deactivated Staff */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300">
              <UserX className="size-5" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f8e9d0]">
                Deactivated Staff
              </h2>
              <p className="text-xs text-[#9b8175] dark:text-[#c9a99b]">
                Staff members whose account access is disabled
              </p>
            </div>
          </div>

          <Badge className="rounded-full bg-red-100 px-3 py-1 text-red-700 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300">
            {deactivatedStaff.length} Inactive
          </Badge>
        </div>

        <div className="hidden xl:block">
          {renderTable(deactivatedStaff, "No deactivated staff members found.")}
        </div>

        <div className="grid gap-3 xl:hidden">
          {deactivatedStaff.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#e8d9c5] bg-white p-8 text-center text-sm text-[#9b8175] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#c9a99b]">
              No deactivated staff members found.
            </div>
          ) : (
            deactivatedStaff.map(renderMobileCard)
          )}
        </div>
      </section>

      {/* No search results */}
      {filteredStaff.length === 0 && search.trim() !== "" && (
        <div className="rounded-2xl border border-dashed border-[#e8d9c5] bg-white px-5 py-12 text-center dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#fff0d5] text-[#a66a16] dark:bg-[#4b2b19] dark:text-[#f2b84b]">
            <Search className="size-5" />
          </div>
          <h3 className="mt-4 font-bold text-[#5c201d] dark:text-[#f8e9d0]">
            No staff members found
          </h3>
          <p className="mt-1 text-sm text-[#9b8175] dark:text-[#c9a99b]">
            Try searching with a different name, email, phone number, or role.
          </p>
          <Button
            variant="outline"
            onClick={() => setSearch("")}
            className="mt-4 rounded-xl border-[#e5d5c2] dark:border-[#65413a] dark:text-[#f8e9d0]"
          >
            Clear Search
          </Button>
        </div>
      )}
    </div>
  );
}
