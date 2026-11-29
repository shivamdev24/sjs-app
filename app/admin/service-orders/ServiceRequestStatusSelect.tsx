"use client";

import { useState, useTransition } from "react";
import { updateServiceRequestStatus } from "@/actions/services/service-orders/actions";

const statuses = [
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
] as const;

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800 border-amber-200",
  CONFIRMED: "bg-blue-100 text-blue-800 border-blue-200",
  IN_PROGRESS: "bg-violet-100 text-violet-800 border-violet-200",
  COMPLETED: "bg-green-100 text-green-800 border-green-200",
  CANCELLED: "bg-red-100 text-red-800 border-red-200",
};

export default function ServiceRequestStatusSelect({
  id,
  initialStatus,
}: {
  id: string;
  initialStatus: string;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function handleChange(nextStatus: string) {
    const previousStatus = status;

    setStatus(nextStatus);
    setMessage("");

    startTransition(async () => {
      const result = await updateServiceRequestStatus(id, nextStatus);

      if (!result.success) {
        setStatus(previousStatus);
        setMessage(result.message);
        return;
      }

      setMessage("Saved");
    });
  }

  return (
    <div className="min-w-[140px]">
      <select
        value={status}
        disabled={pending}
        onChange={(event) => handleChange(event.target.value)}
        className={`w-full cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold outline-none transition focus:ring-2 focus:ring-[#741010]/10 disabled:cursor-wait disabled:opacity-60 ${
          statusStyles[status] ?? "border-gray-200 bg-gray-50 text-gray-700"
        }`}
      >
        {statuses.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <p
        aria-live="polite"
        className={`mt-1 min-h-4 text-[10px] ${
          message === "Saved" ? "text-green-600" : "text-red-600"
        }`}
      >
        {pending ? "Updating..." : message}
      </p>
    </div>
  );
}
