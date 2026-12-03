// "use client";

// import { useState, useTransition } from "react";
// import { useRouter } from "next/navigation";
// import { updateOrderStatus } from "@/actions/orders/actions";

// type OrderStatus =
//   | "PENDING"
//   | "CONFIRMED"
//   | "PROCESSING"
//   | "SHIPPED"
//   | "DELIVERED"
//   | "CANCELLED"
//   | "REFUNDED";

// const transitions: Record<OrderStatus, OrderStatus[]> = {
//   PENDING: ["CONFIRMED", "CANCELLED"],
//   CONFIRMED: ["PROCESSING", "CANCELLED"],
//   PROCESSING: ["SHIPPED", "CANCELLED"],
//   SHIPPED: ["DELIVERED"],
//   DELIVERED: [],
//   CANCELLED: [],
//   REFUNDED: [],
// };

// export default function OrderStatusForm({
//   orderId,
//   orderNumber,
//   currentStatus,
// }: {
//   orderId: string;
//   orderNumber: string;
//   currentStatus: OrderStatus;
// }) {
//   const router = useRouter();
//   const [isPending, startTransition] = useTransition();

//   const [status, setStatus] = useState("");
//   const [note, setNote] = useState("");
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState(false);

//   const availableStatuses = transitions[currentStatus];

//   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();

//     if (!status) {
//       setError(true);
//       setMessage("Please select a new status.");
//       return;
//     }

//     const formData = new FormData();
//     formData.set("orderId", orderId);
//     formData.set("orderNumber", orderNumber);
//     formData.set("status", status);
//     formData.set("note", note);

//     startTransition(async () => {
//       const result = await updateOrderStatus(formData);

//       console.log("order stutats change", result);

//       setError(!result.success);
//       setMessage(result.message);

//       if (result.success) {
//         setStatus("");
//         setNote("");
//         router.refresh();
//       }
//     });
//   }

//   return (
//     <section className="rounded-xl border border-gray-200 bg-white p-5">
//       <div className="mb-5">
//         <h3 className="font-semibold text-gray-900">Update Order Status</h3>
//         <p className="mt-1 text-sm text-gray-500">
//           Current status: {currentStatus.replaceAll("_", " ")}
//         </p>
//       </div>

//       {availableStatuses.length === 0 ? (
//         <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
//           No further status updates are available for this order.
//         </p>
//       ) : (
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="mb-2 block text-sm font-medium text-gray-700">
//               New Order Status
//             </label>

//             <select
//               value={status}
//               onChange={(e) => setStatus(e.target.value)}
//               disabled={isPending}
//               className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900"
//             >
//               <option value="">Select status</option>

//               {availableStatuses.map((item) => (
//                 <option key={item} value={item}>
//                   {item.replaceAll("_", " ")}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="mb-2 block text-sm font-medium text-gray-700">
//               Internal Note (Optional)
//             </label>

//             <textarea
//               value={note}
//               onChange={(e) => setNote(e.target.value)}
//               maxLength={1000}
//               rows={3}
//               disabled={isPending}
//               placeholder="Add an update note..."
//               className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900"
//             />
//           </div>

//           {message && (
//             <p
//               className={`text-sm ${error ? "text-red-600" : "text-green-600"}`}
//             >
//               {message}
//             </p>
//           )}

//           <button
//             type="submit"
//             disabled={isPending || !status}
//             className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {isPending ? "Updating..." : "Update Order"}
//           </button>
//         </form>
//       )}
//     </section>
//   );
// }

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Loader2,
  MessageSquare,
  ShieldCheck,
  Truck,
} from "lucide-react";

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

const statusStyles: Record<string, string> = {
  CONFIRMED:
    "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400",
  PROCESSING:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-400",
  SHIPPED:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-400",
  DELIVERED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-400",
  CANCELLED:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400",
  REFUNDED:
    "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-400",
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

  const availableStatuses = transitions[currentStatus] ?? [];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!status) {
      setError(true);
      setMessage("Please select a new status.");
      return;
    }

    setMessage("");
    setError(false);

    const formData = new FormData();
    formData.set("orderId", orderId);
    formData.set("orderNumber", orderNumber);
    formData.set("status", status);
    formData.set("note", note);

    startTransition(async () => {
      try {
        const result = await updateOrderStatus(formData);

        setError(!result.success);
        setMessage(result.message);

        if (result.success) {
          setStatus("");
          setNote("");
          router.refresh();
        }
      } catch {
        setError(true);
        setMessage("Something went wrong while updating the order.");
      }
    });
  }

  return (
    <section className="space-y-5">
      {/* Current status */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#eadfd2] bg-[#fdfaf6] p-4 dark:border-[#57302b] dark:bg-[#351716]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-red-950/50 dark:text-red-400">
            <Clock3 size={19} />
          </div>
          <div>
            <p className="text-xs font-medium text-[#967b70]">
              Current Order Status
            </p>
            <p className="mt-1 font-bold text-[#5c201d] dark:text-[#f8e8d0]">
              {currentStatus.replaceAll("_", " ")}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
          Live Order
        </span>
      </div>

      {availableStatuses.length === 0 ? (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/20">
          <ShieldCheck
            size={20}
            className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-400"
          />
          <div>
            <p className="font-semibold text-amber-900 dark:text-amber-300">
              No further status updates
            </p>
            <p className="mt-1 text-sm text-amber-800 dark:text-amber-400">
              This order has reached a final status. No additional transitions
              are available.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Available transitions */}
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#967b70]">
              Available Next Status
            </p>

            <div className="flex flex-wrap gap-2">
              {availableStatuses.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    setStatus(item);
                    setMessage("");
                    setError(false);
                  }}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    status === item
                      ? "border-[#a80707] bg-[#a80707] text-white shadow-sm"
                      : (statusStyles[item] ??
                        "border-[#eadfd2] bg-white text-[#765e52] dark:border-[#57302b] dark:bg-[#351716] dark:text-[#d1b9a8]")
                  }`}
                >
                  {item.replaceAll("_", " ")}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="order-status"
                className="mb-2 block text-sm font-bold text-[#5c201d] dark:text-[#f8e8d0]"
              >
                New Order Status
              </label>

              <select
                id="order-status"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setMessage("");
                  setError(false);
                }}
                disabled={isPending}
                required
                className="w-full rounded-xl border border-[#e5d7c9] bg-[#fdfaf6] px-4 py-3 text-sm font-medium text-[#5c201d] outline-none transition focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 disabled:opacity-60 dark:border-[#57302b] dark:bg-[#351716] dark:text-[#f8e8d0]"
              >
                <option value="">Select next status</option>

                {availableStatuses.map((item) => (
                  <option key={item} value={item}>
                    {item.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="order-note"
                className="mb-2 flex items-center gap-2 text-sm font-bold text-[#5c201d] dark:text-[#f8e8d0]"
              >
                <MessageSquare size={15} className="text-[#a80707]" />
                Internal Note
                <span className="text-xs font-normal text-[#a28b7c]">
                  (Optional)
                </span>
              </label>

              <textarea
                id="order-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={1000}
                rows={4}
                disabled={isPending}
                placeholder="Add an internal update note for this order..."
                className="w-full resize-y rounded-xl border border-[#e5d7c9] bg-[#fdfaf6] px-4 py-3 text-sm text-[#5c201d] outline-none transition placeholder:text-[#b9a394] focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 disabled:opacity-60 dark:border-[#57302b] dark:bg-[#351716] dark:text-[#f8e8d0]"
              />

              <p className="mt-1 text-right text-[11px] text-[#a28b7c]">
                {note.length}/1000 characters
              </p>
            </div>

            {message && (
              <div
                role="alert"
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  error
                    ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
                    : "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
                }`}
              >
                {error ? (
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />
                ) : (
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                )}
                <p>{message}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eadfd2] pt-4 dark:border-[#57302b]">
              <p className="max-w-sm text-xs leading-5 text-[#967b70]">
                Updating the status will record the change in the order history.
              </p>

              <button
                type="submit"
                disabled={isPending || !status}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8d0808] to-[#b30d0d] px-5 py-3 text-sm font-bold text-white shadow-md shadow-red-900/10 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red-900/20 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isPending ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Updating Order...
                  </>
                ) : (
                  <>
                    <Truck size={17} />
                    Update Order
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
