"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateOrderStatus } from "@/actions/orders/actions";

type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

const transitions: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
  REFUNDED: [],
};

export default function OrderStatusForm({
  orderId,
  orderNumber,
  currentStatus,
}: {
  orderId: string;
  orderNumber: string;
  currentStatus: OrderStatus;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const availableStatuses = transitions[currentStatus];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!status) {
      setError(true);
      setMessage("Please select a new status.");
      return;
    }

    const formData = new FormData();
    formData.set("orderId", orderId);
    formData.set("orderNumber", orderNumber);
    formData.set("status", status);
    formData.set("note", note);

    startTransition(async () => {
      const result = await updateOrderStatus(formData);

      console.log("order stutats change", result);

      setError(!result.success);
      setMessage(result.message);

      if (result.success) {
        setStatus("");
        setNote("");
        router.refresh();
      }
    });
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5">
        <h3 className="font-semibold text-gray-900">Update Order Status</h3>
        <p className="mt-1 text-sm text-gray-500">
          Current status: {currentStatus.replaceAll("_", " ")}
        </p>
      </div>

      {availableStatuses.length === 0 ? (
        <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
          No further status updates are available for this order.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              New Order Status
            </label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={isPending}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900"
            >
              <option value="">Select status</option>

              {availableStatuses.map((item) => (
                <option key={item} value={item}>
                  {item.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Internal Note (Optional)
            </label>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={1000}
              rows={3}
              disabled={isPending}
              placeholder="Add an update note..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900"
            />
          </div>

          {message && (
            <p
              className={`text-sm ${error ? "text-red-600" : "text-green-600"}`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending || !status}
            className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Updating..." : "Update Order"}
          </button>
        </form>
      )}
    </section>
  );
}
