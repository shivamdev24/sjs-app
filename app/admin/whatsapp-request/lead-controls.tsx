"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import type { WRStatus } from "@/generated/prisma/client";

import { deleteLead, updateLeadStatus } from "@/actions/WhatsAppContact";
import { LEAD_STATUSES } from "@/lib/whatsapp-requests";
import { LoaderCircle, Trash2 } from "lucide-react";

export function LeadStatusSelect({
  id,
  status,
}: {
  id: string;
  status: WRStatus;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <select
      value={status}
      disabled={pending}
      onChange={(event) => {
        const nextStatus = event.target.value as WRStatus;

        startTransition(async () => {
          await updateLeadStatus(id, nextStatus);
        });
      }}
      className="rounded-md border px-2 py-1 text-sm disabled:opacity-50"
    >
      {LEAD_STATUSES.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
}

export function DeleteLeadButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!window.confirm("Delete this enquiry permanently?")) return;

        startTransition(async () => {
          await deleteLead(id);
          router.refresh();
        });
      }}
      className="inline-flex items-center gap-1.5 text-sm text-red-600 transition-colors hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
      title="Delete enquiry"
    >
      {pending ? (
        <LoaderCircle className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
