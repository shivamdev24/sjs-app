import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Hash,
  Landmark,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  Phone,
  ReceiptText,
  ShieldCheck,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";

interface Props {
  params: Promise<{
    orderNumber: string;
  }>;
}

type NextStep = {
  title: string;
  description: string;
  icon: LucideIcon;
  done: boolean;
};

const SUCCESS_STATUSES = [
  "COMPLETED",
  "DELIVERED",
  "PAID",
  "SUCCESS",
  "SUCCESSFUL",
];
const FAILED_STATUSES = ["CANCELLED", "FAILED", "REFUNDED", "REJECTED"];
const PROCESSING_STATUSES = ["PROCESSING", "CONFIRMED"];
const DELIVERED_STATUSES = ["DELIVERED", "COMPLETED"];

const PROGRESS_STEPS = [
  { label: "Order placed", hint: "Received", icon: ReceiptText },
  { label: "Processing", hint: "Being prepared", icon: Package },
  { label: "Shipped", hint: "On the way", icon: Truck },
  { label: "Delivered", hint: "At your door", icon: PackageCheck },
];

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(date);

const formatStatus = (status: string) =>
  status
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

function getStatusStyle(status: string) {
  const normalized = status.toUpperCase();

  if (SUCCESS_STATUSES.includes(normalized)) {
    return {
      className:
        "bg-green-500/10 text-green-700 ring-green-500/20 dark:text-green-400",
      icon: CheckCircle2,
    };
  }

  if (FAILED_STATUSES.includes(normalized)) {
    return {
      className: "bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400",
      icon: AlertCircle,
    };
  }

  return {
    className:
      "bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-400",
    icon: Clock3,
  };
}

function getProgressStage(status: string): number {
  switch (status.toUpperCase()) {
    case "DELIVERED":
      return 3;
    case "SHIPPED":
      return 2;
    case "PROCESSING":
    case "CONFIRMED":
      return 1;
    case "PENDING":
    default:
      return 0;
  }
}

function getAddressValue(address: unknown, key: string): string | null {
  if (!address || typeof address !== "object" || Array.isArray(address)) {
    return null;
  }

  const value = (address as Record<string, unknown>)[key];

  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function StatusBadge({ status }: { status: string }) {
  const { className, icon: Icon } = getStatusStyle(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${className}`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {formatStatus(status)}
    </span>
  );
}

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
    </div>
  );
}

function SectionHeader({
  icon,
  title,
  subtitle,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <IconTile icon={icon} />
      <div>
        <h2 className="font-bold">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold">{children}</dd>
    </div>
  );
} // use your existing lookup function

export default async function OrderDetails({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber: identifier } = await params;

  const order = await prisma.order.findFirst({
    where: {
      OR: [{ id: identifier }, { orderNumber: identifier }],
    },
    include: {
      items: true,
      payments: {
        orderBy: {
          createdAt: "desc",
        },
        take: 1,
      },
    },
  });

  if (!order) {
    notFound();
  }

  const payment = order.payments[0];
  const isCOD = order.paymentMethod === "CASH_ON_DELIVERY";
  const orderStatus = String(order.status);
  const paymentStatus = String(order.paymentStatus);

  const isCancelled = FAILED_STATUSES.includes(orderStatus.toUpperCase());
  const isPaid = SUCCESS_STATUSES.includes(paymentStatus.toUpperCase());
  const progressStage = getProgressStage(orderStatus);
  const progressPercent = (progressStage / (PROGRESS_STEPS.length - 1)) * 100;

  const itemCount = order.items.length;
  const itemSubtotal = order.items.reduce(
    (sum, item) => sum + Number(item.totalAmount),
    0,
  );

  const shippingAddress = order.shippingAddress;
  const addressName = getAddressValue(shippingAddress, "fullName");
  const addressEmail = getAddressValue(shippingAddress, "email");
  const addressPhone = getAddressValue(shippingAddress, "phone");
  const addressLine = getAddressValue(shippingAddress, "address");
  const landmark = getAddressValue(shippingAddress, "landmark");
  const city = getAddressValue(shippingAddress, "city");
  const state = getAddressValue(shippingAddress, "state");
  const postalCode = getAddressValue(shippingAddress, "postalCode");
  const country = getAddressValue(shippingAddress, "country");
  const cityLine = [city, state, postalCode].filter(Boolean).join(", ");

  const hasAddress = Boolean(
    addressName || addressLine || cityLine || addressPhone,
  );

  const paymentGateway = payment?.gateway
    ? formatStatus(payment.gateway)
    : isCOD
      ? "Not applicable"
      : "Not available";

  const paymentMethod = isCOD ? "Cash on Delivery" : "Online Payment";

  const nextSteps: NextStep[] = [
    {
      title: "Order received",
      description: "Your order details have been recorded.",
      icon: CheckCircle2,
      done: true,
    },
    {
      title: "Order processing",
      description: "Your order will be prepared for dispatch.",
      icon: Package,
      done: progressStage >= 1,
    },
    {
      title: "Delivery",
      description: "Tracking information will be available after dispatch.",
      icon: Truck,
      done: progressStage >= 2,
    },
  ];

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Confirmation hero */}
        <section className="relative isolate mb-8 overflow-hidden rounded-3xl border bg-card shadow-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 -z-10 h-72 w-72 rounded-full bg-green-500/10 blur-3xl"
          />

          <div className="px-5 py-10 text-center sm:px-10 sm:py-14">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500 text-white ring-8 ring-green-500/10 shadow-lg shadow-green-500/30">
              <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
            </div>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-700 ring-1 ring-inset ring-green-500/20 dark:text-green-400">
              <span
                className="h-1.5 w-1.5 rounded-full bg-green-500"
                aria-hidden="true"
              />
              Order received
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Thank you for your order!
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Your order has been successfully recorded. Here&apos;s everything
              you need to know about your purchase.
            </p>

            <dl className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-2">
              <div className="rounded-2xl border bg-background/80 p-4 backdrop-blur">
                <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Hash className="h-3.5 w-3.5" aria-hidden="true" />
                  Order number
                </dt>
                <dd className="mt-2 break-all font-mono text-lg font-bold tracking-tight">
                  {order.orderNumber}
                </dd>
              </div>

              <div className="rounded-2xl border bg-background/80 p-4 backdrop-blur">
                <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  Order date
                </dt>
                <dd className="mt-2 text-lg font-bold tracking-tight">
                  {formatDate(order.createdAt)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {isCancelled && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-400"
          >
            <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>
              This order is currently{" "}
              <span className="font-semibold">{formatStatus(orderStatus)}</span>
              . If you have any questions, please contact our support team.
            </p>
          </div>
        )}

        {/* Main content */}
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-6">
            {/* Status overview */}
            <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Order overview
                  </p>
                  <h2 className="mt-1 text-xl font-bold">Your order status</h2>
                </div>

                <StatusBadge status={orderStatus} />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-4 rounded-xl border p-4">
                  <IconTile icon={Package} />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      Order status
                    </p>
                    <p className="mt-1 truncate font-semibold">
                      {formatStatus(orderStatus)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border p-4">
                  <IconTile icon={CreditCard} />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      Payment status
                    </p>
                    <div className="mt-1">
                      <StatusBadge status={paymentStatus} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress tracker */}
              {orderStatus !== "CANCELLED" ? (
                <div className="mt-8 border-t pt-6">
                  <h3 className="text-sm font-bold">Order progress</h3>

                  <div className="relative mt-6">
                    <div
                      aria-hidden="true"
                      className="absolute left-[12.5%] right-[12.5%] top-[15px] h-0.5 overflow-hidden rounded-full bg-border"
                    >
                      <div
                        className="h-full rounded-full bg-green-500 transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    <ol className="relative grid grid-cols-4">
                      {PROGRESS_STEPS.map((step, index) => {
                        const isComplete = index <= progressStage;
                        const StepIcon = isComplete ? CheckCircle2 : step.icon;

                        return (
                          <li
                            key={step.label}
                            aria-current={
                              index === progressStage ? "step" : undefined
                            }
                            className="flex flex-col items-center text-center"
                          >
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-full ring-4 transition-colors ${
                                isComplete
                                  ? "bg-green-500 text-white ring-green-500/15"
                                  : "border-2 bg-card text-muted-foreground ring-transparent"
                              }`}
                            >
                              <StepIcon
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </div>

                            <p
                              className={`mt-3 text-[11px] font-semibold sm:text-sm ${
                                isComplete ? "" : "text-muted-foreground"
                              }`}
                            >
                              {step.label}
                            </p>

                            <p className="mt-0.5 hidden text-[11px] text-muted-foreground sm:block">
                              {step.hint}
                            </p>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>
              ) : (
                <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                  <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                    <XCircle className="h-5 w-5" />
                    <h3 className="font-semibold">Order Cancelled</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    This order has been cancelled and will not proceed to
                    delivery.
                  </p>
                </div>
              )}
            </section>

            {/* Items */}
            <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <div className="flex items-center justify-between gap-4 border-b px-5 py-5 sm:px-6">
                <div>
                  <h2 className="text-lg font-bold">Your items</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {itemCount} {itemCount === 1 ? "product" : "products"} in
                    this order
                  </p>
                </div>

                <IconTile icon={ShoppingBag} />
              </div>

              <ul className="divide-y">
                {order.items.map((item) => {
                  const lineTotal = Number(item.totalAmount);
                  const unitPrice =
                    item.quantity > 0 ? lineTotal / item.quantity : lineTotal;

                  return (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/30 sm:px-6"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border bg-muted/50">
                          <Package
                            className="h-6 w-6 text-muted-foreground"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {item.productName}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.quantity} × {formatPrice(unitPrice)}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 font-bold tabular-nums">
                        {formatPrice(lineTotal)}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t bg-muted/20 px-5 py-4 text-sm sm:px-6">
                <span className="text-muted-foreground">Products subtotal</span>
                <span className="font-bold tabular-nums">
                  {formatPrice(itemSubtotal)}
                </span>
              </div>
            </section>

            {/* Delivery address */}
            {hasAddress && (
              <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
                <SectionHeader
                  icon={MapPin}
                  title="Delivery details"
                  subtitle="Where your order is headed"
                />

                <div className="mt-5 rounded-xl border bg-muted/20 p-4">
                  {addressName && <p className="font-bold">{addressName}</p>}

                  {addressLine && (
                    <p className="mt-2 text-sm leading-6">{addressLine}</p>
                  )}

                  {landmark && (
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                      Near {landmark}
                    </p>
                  )}

                  {cityLine && <p className="mt-1 text-sm">{cityLine}</p>}

                  {country && <p className="mt-1 text-sm">{country}</p>}

                  {(addressPhone || addressEmail) && (
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-xs text-muted-foreground">
                      {addressPhone && (
                        <span className="flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          {addressPhone}
                        </span>
                      )}
                      {addressEmail && (
                        <span className="flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          {addressEmail}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Payment details */}
            <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
              <SectionHeader
                icon={CreditCard}
                title="Payment details"
                subtitle="Your payment information"
              />

              <dl className="mt-5 divide-y rounded-xl border px-4">
                <InfoRow label="Payment method">{paymentMethod}</InfoRow>
                <InfoRow label="Payment gateway">{paymentGateway}</InfoRow>
                <InfoRow label="Payment status">
                  <StatusBadge status={paymentStatus} />
                </InfoRow>
                {payment?.createdAt && (
                  <InfoRow label="Payment record date">
                    {formatDate(payment.createdAt)}
                  </InfoRow>
                )}
              </dl>

              {!isCOD && !isPaid && (
                <div
                  role="status"
                  className="mt-4 flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-700 dark:text-amber-400"
                >
                  <Clock3
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p>
                    Your payment is not marked as paid yet. Please check your
                    payment status before placing another order.
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-6">
            {/* Total */}
            <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <div className="border-b px-5 py-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Payment summary
                </p>
                <h2 className="mt-1 text-lg font-bold">Order total</h2>
              </div>

              <div className="space-y-5 p-5">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">
                    Products subtotal
                  </span>
                  <span className="font-medium tabular-nums">
                    {formatPrice(itemSubtotal)}
                  </span>
                </div>

                <div className="rounded-2xl bg-primary p-5 text-primary-foreground shadow-lg shadow-primary/20">
                  <p className="text-sm opacity-80">Total amount</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                    {formatPrice(Number(order.totalAmount))}
                  </p>
                </div>

                <p className="rounded-xl bg-muted/50 p-3 text-xs leading-5 text-muted-foreground">
                  This amount reflects the final total saved for your order,
                  including applicable shipping charges, discounts, and other
                  adjustments.
                </p>

                <div className="flex items-center gap-3 rounded-xl border p-3">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-green-600"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-medium">
                    Secure order and payment records
                  </p>
                </div>
              </div>
            </section>

            {/* Next steps */}
            <section className="rounded-2xl border bg-card p-5 shadow-sm">
              <h3 className="font-bold">What happens next?</h3>

              <ol className="mt-5">
                {nextSteps.map((step, index) => {
                  const isLast = index === nextSteps.length - 1;

                  return (
                    <li
                      key={step.title}
                      className="relative flex gap-3 pb-6 last:pb-0"
                    >
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-[17px] top-9 w-px bg-border"
                        />
                      )}

                      <div
                        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          step.done
                            ? "bg-green-500/10 text-green-600"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <step.icon className="h-4 w-4" aria-hidden="true" />
                      </div>

                      <div className="pt-1.5">
                        <p className="text-sm font-semibold">{step.title}</p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Actions */}
            <div className="space-y-3">
              <Link
                href="/our-store"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:opacity-90"
              >
                Continue Shopping
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/dashboard"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border bg-card px-5 text-sm font-semibold shadow-sm transition hover:bg-muted"
              >
                View My Dashboard
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
