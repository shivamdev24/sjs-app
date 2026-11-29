"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash, UserCheck, UserX } from "lucide-react";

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

const COLUMN_COUNT = 11;

export function StaffTable({ staff, currentUserRole }: StaffTableProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isPendingDelete, startDeleteTransition] = useTransition();

  console.log("StaffTable rendered with staff:", staff);
  const filteredStaff = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return staff;

    return staff.filter(
      (member) =>
        member.username?.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query),
    );
  }, [staff, search]);

  const activeStaff = filteredStaff.filter((member) => member.isActive);
  const deactivatedStaff = filteredStaff.filter((member) => !member.isActive);

  function canManage(member: StaffMember) {
    if (member.role === "SUPER_ADMIN") return false;
    if (currentUserRole === "SUPER_ADMIN") {
      return member.role === "STAFF" || member.role === "ADMIN";
    }
    if (currentUserRole === "ADMIN") return member.role === "STAFF";
    return false;
  }

  function handleStatusChange(member: StaffMember) {
    const nextActive = !member.isActive;
    setStatusMessage("");
    setUpdatingId(member.id);

    startTransition(async () => {
      try {
        const result = await setStaffActiveAction(member.id, nextActive);
        setStatusMessage(result.message);
        if (result.success) {
          router.refresh();
        }
      } catch (error) {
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
    setUpdatingId(member.id);

    startDeleteTransition(async () => {
      try {
        const result = await deleteStaffAction(member.id);
        setStatusMessage(result.message);
        if (result.success) {
          router.refresh();
        }
      } catch (error) {
        setStatusMessage(
          error instanceof Error
            ? error.message
            : "Failed to delete staff member.",
        );
      } finally {
        setUpdatingId(null);
      }
    });
  }

  function renderRow(member: StaffMember) {
    const manageable = canManage(member);
    const isUpdating = isPending && updatingId === member.id;
    const label = member.username ?? member.email;

    return (
      <TableRow key={member.id}>
        <TableCell className="font-medium">
          {member.username || "Unnamed"}
        </TableCell>
        <TableCell>{member.email}</TableCell>
        <TableCell>{member.profile?.phone || "—"}</TableCell>
        <TableCell>
          <Badge variant="outline">{member.role}</Badge>
        </TableCell>
        <TableCell>
          <Badge variant={member.isActive ? "default" : "secondary"}>
            {member.isActive ? "Active" : "Inactive"}
          </Badge>
        </TableCell>
        <TableCell>
          {member.emailVerified ? (
            <Badge>Verified</Badge>
          ) : (
            <Badge variant="secondary">Unverified</Badge>
          )}
        </TableCell>
        <TableCell>
          {member.passwordEncrypted ? (
            <Badge variant="secondary">{member.passwordEncrypted}</Badge>
          ) : (
            <span className="text-sm text-muted-foreground">
              Change on first login
            </span>
          )}
        </TableCell>
        <TableCell>
          {new Date(member.createdAt).toLocaleDateString("en-IN")}
        </TableCell>
        <TableCell>
          {new Date(member.updatedAt).toLocaleDateString("en-IN")}
        </TableCell>
        <TableCell>
          <span className="font-mono text-xs">{member.id}</span>
        </TableCell>
        <TableCell>
          {manageable ? (
            <div className="flex justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                title="Edit"
                aria-label={`Edit ${label}`}
              >
                <Link href={`/admin/staff/${member.id}/edit`}>
                  <Pencil className="h-4 w-4" />
                </Link>
              </Button>

              {member.isActive ? (
                <Button
                  variant="ghost"
                  size="icon"
                  title="Deactivate"
                  aria-label={`Deactivate ${label}`}
                  disabled={isPending}
                  onClick={() => handleStatusChange(member)}
                  className="text-destructive hover:text-destructive"
                >
                  {isUpdating ? (
                    <span className="text-xs">…</span>
                  ) : (
                    <UserX className="h-4 w-4" />
                  )}
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  title="Activate"
                  aria-label={`Activate ${label}`}
                  disabled={isPending}
                  onClick={() => handleStatusChange(member)}
                  className="text-green-600 hover:text-green-600"
                >
                  {isUpdating ? (
                    <span className="text-xs">…</span>
                  ) : (
                    <UserCheck className="h-4 w-4" />
                  )}
                </Button>
              )}

              <Button
                variant="ghost"
                size="icon"
                title="Delete"
                aria-label={`Delete ${label}`}
                disabled={isPendingDelete}
                onClick={() => handleDelete(member)}
                className="text-destructive hover:text-destructive"
              >
                {isUpdating ? (
                  <span className="text-xs">…</span>
                ) : (
                  <Trash className="h-4 w-4" />
                )}
              </Button>
            </div>
          ) : (
            <div className="text-right text-sm text-muted-foreground">—</div>
          )}
        </TableCell>
      </TableRow>
    );
  }

  function renderTable(rows: StaffMember[], emptyText: string) {
    return (
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Username</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Email Verified</TableHead>
              <TableHead>Password</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead>Account ID</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={COLUMN_COUNT} className="h-24 text-center">
                  {emptyText}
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Search staff by name, email, or role..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="max-w-sm"
        />
        <p className="text-sm text-muted-foreground">
          {filteredStaff.length} staff member
          {filteredStaff.length !== 1 ? "s" : ""}
        </p>
      </div>

      {statusMessage && (
        <p className="text-sm text-muted-foreground">{statusMessage}</p>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Active staff ({activeStaff.length})
        </h2>
        {renderTable(activeStaff, "No active staff members found.")}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Deactivated staff ({deactivatedStaff.length})
        </h2>
        {renderTable(deactivatedStaff, "No deactivated staff members.")}
      </section>
    </div>
  );
}
