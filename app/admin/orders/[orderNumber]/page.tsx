import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import type { ReactNode } from "react";
import OrderStatusForm from "../order-status-form";

type AddressData = {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  landmark?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
};

function asAddress(value: unknown): AddressData | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  return value as AddressData;
}

function formatMoney(
  amount: number | { toString(): string },
  currency = "INR",
) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(Number(amount));
}

function formatDate(date: Date | null | undefined) {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    PAID: "bg-green-100 text-green-700",
    CONFIRMED: "bg-green-100 text-green-700",
    PROCESSING: "bg-blue-100 text-blue-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    FAILED: "bg-red-100 text-red-700",
    CANCELLED: "bg-gray-100 text-gray-700",
    REFUNDED: "bg-purple-100 text-purple-700",
    PARTIALLY_REFUNDED: "bg-purple-100 text-purple-700",
    SHIPPED: "bg-indigo-100 text-indigo-700",
    DELIVERED: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        colors[status] ?? "bg-gray-100 text-gray-700"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-5 py-4">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {description && (
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        )}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <div className="mt-1 break-words text-sm font-medium text-gray-800">
        {value || "—"}
      </div>
    </div>
  );
}

function AddressCard({
  title,
  address,
}: {
  title: string;
  address: AddressData | null;
}) {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <h4 className="mb-4 font-semibold text-gray-900">{title}</h4>

      {!address ? (
        <p className="text-sm text-gray-400">Address not available.</p>
      ) : (
        <div className="space-y-2 text-sm text-gray-600">
          <p className="font-semibold text-gray-900">
            {address.fullName || "—"}
          </p>

          {address.phone && <p>{address.phone}</p>}
          {address.email && <p>{address.email}</p>}

          <p className="leading-6">
            {address.address || ""}
            {address.landmark && (
              <>
                <br />
                {address.landmark}
              </>
            )}
            <br />
            {[address.city, address.state, address.postalCode]
              .filter(Boolean)
              .join(", ")}
            {address.country && (
              <>
                <br />
                {address.country}
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}

type PageProps = {
  params: Promise<{
    orderNumber: string;
  }>;
};

export default async function AdminOrderDetailPage({ params }: PageProps) {
  await getCurrentUser();

  const { orderNumber } = await params;

  const order = await prisma.order.findUnique({
    where: {
      orderNumber,
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          profile: {
            select: {
              name: true,
            },
          },
        },
      },
      items: {
        orderBy: {
          createdAt: "asc",
        },
        include: {
          discounts: true,
        },
      },
      payments: {
        orderBy: {
          createdAt: "desc",
        },
      },
      statusHistory: {
        orderBy: {
          createdAt: "desc",
        },
        include: {
          updatedBy: {
            select: {
              id: true,
              email: true,
              username: true,
              profile: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      },
      discountUsages: {
        include: {
          discount: {
            select: {
              name: true,
              code: true,
            },
          },
        },
      },
    },
  });

  if (!order) {
    console.error("ORDER NOT FOUND:", {
      requestedOrderNumber: orderNumber,
    });

    notFound();
  }

  console.log("ORDER FOUND:", order);
  const updatedByUser = await prisma.user.findUnique({
    where: {
      id: "cmwkl1h260006ucux1h9c490e",
    },
    include: {
      profile: true,
    },
  });

  console.log("STATUS UPDATED BY USER:", updatedByUser);

  const shippingAddress = asAddress(order.shippingAddress);
  const billingAddress = asAddress(order.billingAddress);

  const totalQuantity = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/order"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            ← Back to Orders
          </Link>

          <h1 className="mt-3 text-2xl font-bold text-gray-900">
            Order Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Order #{order.orderNumber}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <StatusBadge status={order.status} />
          <StatusBadge status={order.paymentStatus} />
        </div>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Order Total</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {formatMoney(order.totalAmount, order.currency)}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Products</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {order.items.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            {totalQuantity} total units
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Payment Method</p>
          <p className="mt-2 text-lg font-bold text-gray-900">
            {order.paymentMethod?.replaceAll("_", " ") ?? "—"}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Order Date</p>
          <p className="mt-2 text-lg font-bold text-gray-900">
            {formatDate(order.createdAt)}
          </p>
        </div>
      </div>

      {/* Order information */}
      <Section
        title="Order Information"
        description="Order identification and timestamps"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Detail label="Order Number" value={order.orderNumber} />
          <Detail label="Order ID" value={order.id} />
          <Detail label="Currency" value={order.currency} />
          <Detail
            label="Payment Method"
            value={order.paymentMethod?.replaceAll("_", " ")}
          />
          <Detail
            label="Order Status"
            value={<StatusBadge status={order.status} />}
          />
          <Detail
            label="Payment Status"
            value={<StatusBadge status={order.paymentStatus} />}
          />
          <Detail label="Created At" value={formatDate(order.createdAt)} />
          <Detail label="Updated At" value={formatDate(order.updatedAt)} />
          <Detail label="Paid At" value={formatDate(order.paidAt)} />
          <Detail label="Cancelled At" value={formatDate(order.cancelledAt)} />
          <Detail label="Coupon Code" value={order.couponCode || "—"} />
          <Detail
            label="Payment Reference"
            value={order.paymentReference || "—"}
          />
        </div>

        {order.notes && (
          <div className="mt-5 rounded-lg bg-gray-50 p-4">
            <p className="text-xs font-semibold uppercase text-gray-400">
              Order Notes
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm text-gray-700">
              {order.notes}
            </p>
          </div>
        )}
      </Section>

      {/* Customer */}
      <Section
        title="Customer Information"
        description="Customer details saved with this order"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Detail
            label="Customer Name"
            value={order.user?.profile?.name ?? "Guest Customer"}
          />
          <Detail
            label="Email Address"
            value={order.customerEmail || order.user?.email || "—"}
          />
          <Detail
            label="Phone Number"
            value={order.customerPhone || shippingAddress?.phone || "—"}
          />
          <Detail
            label="Customer Type"
            value={order.userId ? "Registered Customer" : "Guest Customer"}
          />
          <Detail label="Customer ID" value={order.user?.id || "—"} />
          <Detail
            label="Account Name"
            value={order.user?.profile?.name ?? "—"}
          />
          <Detail label="Account Email" value={order.user?.email || "—"} />
        </div>
      </Section>

      {/* Addresses */}
      <Section
        title="Delivery & Billing Addresses"
        description="Address snapshots saved when the order was placed"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AddressCard title="Shipping Address" address={shippingAddress} />

          <AddressCard
            title="Billing Address"
            address={billingAddress || shippingAddress}
          />
        </div>

        {!billingAddress && (
          <p className="mt-3 text-xs text-gray-400">
            No separate billing address was saved. The shipping address is shown
            as the billing address.
          </p>
        )}
      </Section>

      {/* Products */}
      <Section
        title="Ordered Products"
        description={`${order.items.length} product line(s) in this order`}
      >
        {order.items.length === 0 ? (
          <p className="text-sm text-gray-400">No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">SKU</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Unit Price</th>
                  <th className="px-4 py-3">Discount</th>
                  <th className="px-4 py-3">Tax</th>
                  <th className="px-4 py-3">Total</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {item.productImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.productImage}
                            alt={item.productName}
                            className="h-12 w-12 rounded-lg border object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                            N/A
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-gray-900">
                            {item.productName}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            Item ID: {item.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {item.productSku || "—"}
                    </td>

                    <td className="px-4 py-4">{item.quantity}</td>

                    <td className="px-4 py-4">
                      {formatMoney(item.unitPrice, order.currency)}
                    </td>

                    <td className="px-4 py-4">
                      {formatMoney(item.discountAmount, order.currency)}
                    </td>

                    <td className="px-4 py-4">
                      {formatMoney(item.taxAmount, order.currency)}
                    </td>

                    <td className="px-4 py-4 font-semibold">
                      {formatMoney(item.totalAmount, order.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {order.items.some((item) => item.discounts.length > 0) && (
          <div className="mt-5 space-y-3 border-t pt-5">
            <h4 className="font-semibold text-gray-900">Product Discounts</h4>

            {order.items.flatMap((item) =>
              item.discounts.map((discount) => (
                <div
                  key={discount.id}
                  className="flex flex-wrap justify-between gap-2 text-sm"
                >
                  <span className="text-gray-600">
                    {item.productName}: {discount.name}
                    {discount.code ? ` (${discount.code})` : ""}
                  </span>
                  <span className="font-medium">
                    {formatMoney(discount.amount, order.currency)}
                  </span>
                </div>
              )),
            )}
          </div>
        )}
      </Section>

      {/* Price breakdown */}
      <Section
        title="Order Amount Breakdown"
        description="Complete calculation of the order total"
      >
        <div className="ml-auto max-w-md space-y-3">
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-medium">
              {formatMoney(order.subtotal, order.currency)}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">Discount</span>
            <span className="font-medium text-green-600">
              -{formatMoney(order.discountAmount, order.currency)}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">Shipping</span>
            <span className="font-medium">
              {formatMoney(order.shippingAmount, order.currency)}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">Tax</span>
            <span className="font-medium">
              {formatMoney(order.taxAmount, order.currency)}
            </span>
          </div>

          <div className="border-t pt-3">
            <div className="flex justify-between gap-4">
              <span className="font-bold text-gray-900">Grand Total</span>
              <span className="text-xl font-bold text-gray-900">
                {formatMoney(order.totalAmount, order.currency)}
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* Coupon / discount usage */}
      {order.discountUsages.length > 0 && (
        <Section
          title="Discount Usage"
          description="Discount records associated with this order"
        >
          <div className="space-y-3">
            {order.discountUsages.map((usage) => (
              <div
                key={usage.id}
                className="flex flex-wrap justify-between gap-3 rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {usage.discount.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Code: {usage.discount.code}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatDate(usage.createdAt)}
                  </p>
                </div>

                <p className="font-semibold text-green-700">
                  {formatMoney(usage.discountAmount, order.currency)}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Payments */}
      <Section
        title="Payment Transactions"
        description={`${order.payments.length} payment record(s) associated with this order`}
      >
        {order.payments.length === 0 ? (
          <div className="rounded-lg bg-gray-50 p-5 text-center text-sm text-gray-400">
            No payment transactions recorded.
          </div>
        ) : (
          <div className="space-y-4">
            {order.payments.map((payment, index) => (
              <div
                key={payment.id}
                className="rounded-lg border border-gray-200 p-4"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900">
                      Payment #{order.payments.length - index}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {payment.gateway || payment.method}
                    </p>
                  </div>

                  <StatusBadge status={payment.status} />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <Detail label="Payment ID" value={payment.id} />
                  <Detail label="Gateway" value={payment.gateway || "—"} />
                  <Detail
                    label="Payment Method"
                    value={payment.method.replaceAll("_", " ")}
                  />
                  <Detail
                    label="Payment Amount"
                    value={formatMoney(payment.amount, payment.currency)}
                  />
                  <Detail label="Currency" value={payment.currency} />
                  <Detail
                    label="Gateway Order ID"
                    value={payment.gatewayOrderId || "—"}
                  />
                  <Detail
                    label="Transaction ID"
                    value={payment.transactionId || "—"}
                  />
                  <Detail
                    label="Payment Created"
                    value={formatDate(payment.createdAt)}
                  />
                  <Detail
                    label="Payment Updated"
                    value={formatDate(payment.updatedAt)}
                  />
                  <Detail label="Paid At" value={formatDate(payment.paidAt)} />
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Status history */}
      <Section
        title="Order Status History"
        description="Recorded order status changes and notes"
      >
        {order.statusHistory.length === 0 ? (
          <p className="text-sm text-gray-400">No status history recorded.</p>
        ) : (
          <div className="space-y-5">
            {order.statusHistory.map((history) => (
              <div
                key={history.id}
                className="flex gap-3 border-l-2 border-gray-200 pl-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={history.status} />

                      <span className="text-xs text-gray-400">
                        {formatDate(history.createdAt)}
                      </span>

                      <span className="text-xs text-gray-500">
                        Updated by:{" "}
                        {history.updatedBy?.profile?.name ||
                          history.updatedBy?.username ||
                          "System"}
                      </span>
                    </div>
                  </div>

                  {history.note && (
                    <p className="mt-2 whitespace-pre-wrap text-sm text-gray-600">
                      {history.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <OrderStatusForm
        orderId={order.id}
        orderNumber={order.orderNumber}
        currentStatus={order.status}
      />
    </div>
  );
}
