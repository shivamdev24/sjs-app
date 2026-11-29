import Link from "next/link";
import { redirect } from "next/navigation";
import {
  MessageSquare,
  MessageCircle,
  CalendarCheck,
  Inbox,
  Clock3,
  CheckCircle2,
  ArrowUpRight,
  Search,
  ChevronLeft,
  ChevronRight,
  Users,
  AlertCircle,
  Filter,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { getEnquiries } from "@/services/Enquiry";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import type {
  EnquiryFilter,
  EnquiryType,
  EnquiryStatus,
} from "@/services/Enquiry";

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const dateFormat = (date: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);

const dateTimeFormat = (date: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);

const statusStyles: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-700",
  READ: "bg-gray-100 text-gray-700",
  REPLIED: "bg-indigo-100 text-indigo-700",
  RESOLVED: "bg-green-100 text-green-700",
  SPAM: "bg-red-100 text-red-700",

  PENDING: "bg-amber-100 text-amber-700",
  CONTACTED: "bg-blue-100 text-blue-700",
  INTERESTED: "bg-purple-100 text-purple-700",
  FOLLOW_UP: "bg-orange-100 text-orange-700",
  CONVERTED: "bg-green-100 text-green-700",
  LOST: "bg-red-100 text-red-700",

  CONFIRMED: "bg-blue-100 text-blue-700",
  IN_PROGRESS: "bg-orange-100 text-orange-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={`border-0 whitespace-nowrap ${
        statusStyles[status] ?? "bg-muted text-muted-foreground"
      }`}
    >
      {status.replaceAll("_", " ")}
    </Badge>
  );
}

const enquiryTypeConfig: Record<
  EnquiryType,
  {
    label: string;
    icon: LucideIcon;
    className: string;
  }
> = {
  CONTACT: {
    label: "Contact",
    icon: MessageSquare,
    className: "bg-blue-100 text-blue-700",
  },
  WHATSAPP: {
    label: "WhatsApp",
    icon: MessageCircle,
    className: "bg-green-100 text-green-700",
  },
  SERVICE: {
    label: "Service",
    icon: CalendarCheck,
    className: "bg-purple-100 text-purple-700",
  },
};

function TypeBadge({ type }: { type: EnquiryType }) {
  const config = enquiryTypeConfig[type];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`gap-1 border-0 ${config.className}`}>
      <Icon className="size-3" />
      {config.label}
    </Badge>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  href,
}: {
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
  href: string;
}) {
  return (
    <Link href={href} className="block">
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">{title}</p>

              <h3 className="mt-2 text-2xl font-bold tracking-tight">
                {value.toLocaleString("en-IN")}
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                {description}
              </p>
            </div>

            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <Icon className="size-5" />
            </div>
          </div>

          <div className="mt-4 flex items-center text-xs font-medium text-primary">
            View enquiries
            <ArrowUpRight className="ml-1 size-3.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

const tabs = [
  {
    label: "All Enquiries",
    value: "ALL",
    icon: Inbox,
  },
  {
    label: "Contact Messages",
    value: "CONTACT",
    icon: MessageSquare,
  },
  {
    label: "WhatsApp Leads",
    value: "WHATSAPP",
    icon: MessageCircle,
  },
  {
    label: "Service Enquiries",
    value: "SERVICE",
    icon: CalendarCheck,
  },
] as const;

const statusOptions: Record<string, { label: string; value: string }[]> = {
  ALL: [
    { label: "All Statuses", value: "ALL" },
    { label: "New", value: "NEW" },
    { label: "Read", value: "READ" },
    { label: "Replied", value: "REPLIED" },
    { label: "Resolved", value: "RESOLVED" },
    { label: "Pending", value: "PENDING" },
    { label: "Contacted", value: "CONTACTED" },
    { label: "Interested", value: "INTERESTED" },
    { label: "Follow Up", value: "FOLLOW_UP" },
    { label: "Converted", value: "CONVERTED" },
    { label: "Lost", value: "LOST" },
    { label: "Confirmed", value: "CONFIRMED" },
    { label: "In Progress", value: "IN_PROGRESS" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Cancelled", value: "CANCELLED" },
  ],

  CONTACT: [
    { label: "All Statuses", value: "ALL" },
    { label: "New", value: "NEW" },
    { label: "Read", value: "READ" },
    { label: "Replied", value: "REPLIED" },
    { label: "Resolved", value: "RESOLVED" },
    { label: "Spam", value: "SPAM" },
  ],

  WHATSAPP: [
    { label: "All Statuses", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Contacted", value: "CONTACTED" },
    { label: "Interested", value: "INTERESTED" },
    { label: "Follow Up", value: "FOLLOW_UP" },
    { label: "Converted", value: "CONVERTED" },
    { label: "Lost", value: "LOST" },
  ],

  SERVICE: [
    { label: "All Statuses", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Confirmed", value: "CONFIRMED" },
    { label: "In Progress", value: "IN_PROGRESS" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Cancelled", value: "CANCELLED" },
  ],
};

function makeHref(values: {
  type?: string;
  search?: string;
  status?: string;
  page?: number;
}) {
  const params = new URLSearchParams();

  if (values.type && values.type !== "ALL") {
    params.set("type", values.type);
  }

  if (values.search) {
    params.set("search", values.search);
  }

  if (values.status && values.status !== "ALL") {
    params.set("status", values.status);
  }

  if (values.page && values.page > 1) {
    params.set("page", String(values.page));
  }

  const query = params.toString();

  return `/admin/enquiries${query ? `?${query}` : ""}`;
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

type SearchParams = {
  type?: string;
  search?: string;
  status?: string;
  page?: string;
};

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  /* --------------------------- Authorization ---------------------------- */

  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/login");
  }

  if (
    !currentUser.isActive ||
    !["ADMIN", "SUPER_ADMIN"].includes(currentUser.role)
  ) {
    redirect("/admin");
  }

  /* ---------------------------- URL filters ----------------------------- */

  const params = await searchParams;

  const validTypes = ["ALL", "CONTACT", "WHATSAPP", "SERVICE"];

  const type = validTypes.includes(params.type ?? "")
    ? (params.type as EnquiryType | "ALL")
    : "ALL";

  const search = params.search?.trim() ?? "";
  const status = params.status ?? "ALL";

  const parsedPage = Number(params.page);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const pageSize = 15;

  const filters: EnquiryFilter = {
    type,
    search,
    status: status as EnquiryStatus | "ALL",
    page,
    pageSize,
  };

  /* ---------------------------- Fetch data ------------------------------ */

  const now = new Date();

  const [
    data,
    totalContact,
    totalWhatsApp,
    totalService,

    newContact,
    newWhatsApp,
    newService,

    followUpWhatsApp,
    inProgressService,

    resolvedContact,
    resolvedWhatsApp,
    completedService,
  ] = await Promise.all([
    getEnquiries(filters),

    prisma.contactMessage.count(),
    prisma.whatsAppRequest.count(),
    prisma.serviceRequest.count(),

    prisma.contactMessage.count({
      where: { status: "NEW" },
    }),
    prisma.whatsAppRequest.count({
      where: { status: "PENDING" },
    }),
    prisma.serviceRequest.count({
      where: { status: "PENDING" },
    }),

    prisma.whatsAppRequest.count({
      where: {
        status: "FOLLOW_UP",
        OR: [{ followUpAt: null }, { followUpAt: { lte: now } }],
      },
    }),

    prisma.serviceRequest.count({
      where: { status: "IN_PROGRESS" },
    }),

    prisma.contactMessage.count({
      where: { status: "RESOLVED" },
    }),
    prisma.whatsAppRequest.count({
      where: { status: { in: ["CONVERTED", "LOST"] } },
    }),
    prisma.serviceRequest.count({
      where: { status: "COMPLETED" },
    }),
  ]);

  const totalEnquiries = totalContact + totalWhatsApp + totalService;

  const newEnquiries = newContact + newWhatsApp + newService;

  const pendingAttention = followUpWhatsApp + inProgressService;

  const resolvedEnquiries =
    resolvedContact + resolvedWhatsApp + completedService;

  const totalPages = data.pagination.totalPages;

  const selectedStatuses = statusOptions[type] ?? statusOptions.ALL;

  const currentHref = (nextPage: number) =>
    makeHref({
      type,
      search,
      status,
      page: nextPage,
    });

  /* ---------------------------------------------------------------------- */
  /* Render                                                                 */
  /* ---------------------------------------------------------------------- */

  return (
    <div className="space-y-6 p-6">
      {/* Header */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Inbox className="size-4 text-primary" />
            Customer Management
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight">Enquiries</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage contact messages, WhatsApp leads and service enquiries from
            one place.
          </p>
        </div>

        <Button variant="outline">
          <Link href="/admin">Back to Dashboard</Link>
        </Button>
      </div>

      {/* Attention banner */}

      {newEnquiries + pendingAttention > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-600" />

            <div>
              <p className="font-semibold text-amber-900">
                Enquiries requiring attention
              </p>

              <p className="mt-1 text-sm text-amber-800">
                {newEnquiries} new enquiries and {pendingAttention} pending
                follow-ups or ongoing service requests.
              </p>
            </div>
          </div>

          <Button size="sm" variant="outline">
            <Link href={makeHref({ type: "ALL", status: "NEW" })}>
              Review new enquiries
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      )}

      {/* Statistics */}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground">
          ENQUIRY OVERVIEW
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Enquiries"
            value={totalEnquiries}
            description={`${totalContact} contact · ${totalWhatsApp} WhatsApp · ${totalService} service`}
            icon={Inbox}
            href="/admin/enquiries"
          />

          <StatCard
            title="New Enquiries"
            value={newEnquiries}
            description="Awaiting initial attention"
            icon={MessageSquare}
            href={makeHref({ type: "ALL", status: "NEW" })}
          />

          <StatCard
            title="Pending Follow-ups"
            value={pendingAttention}
            description="WhatsApp follow-ups and ongoing services"
            icon={Clock3}
            href="/admin/enquiries?type=WHATSAPP&status=FOLLOW_UP"
          />

          <StatCard
            title="Resolved"
            value={resolvedEnquiries}
            description="Resolved, converted or completed"
            icon={CheckCircle2}
            href="/admin/enquiries"
          />
        </div>
      </section>

      {/* Enquiry source overview */}

      <section className="grid gap-4 sm:grid-cols-3">
        <Link href={makeHref({ type: "CONTACT" })}>
          <Card className="transition-shadow hover:shadow-md">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <MessageSquare className="size-5" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Contact Messages
                </p>
                <p className="text-xl font-bold">{totalContact}</p>
              </div>

              <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href={makeHref({ type: "WHATSAPP" })}>
          <Card className="transition-shadow hover:shadow-md">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <MessageCircle className="size-5" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">WhatsApp Leads</p>
                <p className="text-xl font-bold">{totalWhatsApp}</p>
              </div>

              <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href={makeHref({ type: "SERVICE" })}>
          <Card className="transition-shadow hover:shadow-md">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                <CalendarCheck className="size-5" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Service Enquiries
                </p>
                <p className="text-xl font-bold">{totalService}</p>
              </div>

              <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>
      </section>

      {/* Enquiry list */}

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Manage Enquiries</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Browse and manage incoming customer enquiries.
          </p>
        </div>

        {/* Tabs */}

        <div className="flex gap-2 overflow-x-auto border-b pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = type === tab.value;

            return (
              <Link
                key={tab.value}
                href={makeHref({
                  type: tab.value,
                  search,
                  page: 1,
                })}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="size-4" />
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Search and filters */}

        <Card>
          <CardContent className="p-4">
            <form
              action="/admin/enquiries"
              method="GET"
              className="flex flex-col gap-3 lg:flex-row"
            >
              {type !== "ALL" && (
                <input type="hidden" name="type" value={type} />
              )}

              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  type="search"
                  name="search"
                  defaultValue={search}
                  placeholder="Search name, email, phone or message..."
                  className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Filter className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <select
                    name="status"
                    defaultValue={status}
                    className="h-10 w-full min-w-44 appearance-none rounded-md border bg-background pl-9 pr-8 text-sm outline-none focus:border-primary"
                  >
                    {selectedStatuses.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <Button type="submit">Apply Filters</Button>

                <Button variant="outline">
                  <Link href={makeHref({ type })}>Reset</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results count */}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {data.enquiries.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-foreground">
              {data.pagination.total}
            </span>{" "}
            enquiries
          </p>

          {(search || status !== "ALL") && (
            <Button variant="ghost" size="sm">
              <Link href={makeHref({ type })}>Clear filters</Link>
            </Button>
          )}
        </div>

        {/* Table */}

        <Card>
          <CardContent className="p-0">
            {data.enquiries.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                <div className="rounded-full bg-muted p-4">
                  <Inbox className="size-8 text-muted-foreground" />
                </div>

                <h3 className="mt-4 font-semibold">No enquiries found</h3>

                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  {search || status !== "ALL"
                    ? "Try changing your search or filters."
                    : "Customer enquiries will appear here when someone contacts you."}
                </p>

                {(search || status !== "ALL" || type !== "ALL") && (
                  <Button className="mt-4" variant="outline">
                    <Link href="/admin/enquiries">View all enquiries</Link>
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="px-4 py-3 font-medium">Customer</th>

                      <th className="px-4 py-3 font-medium">Enquiry</th>

                      <th className="px-4 py-3 font-medium">Type</th>

                      <th className="px-4 py-3 font-medium">Status</th>

                      <th className="px-4 py-3 font-medium">Submitted</th>

                      <th className="px-4 py-3 text-right font-medium">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y">
                    {data.enquiries.map((enquiry) => (
                      <tr
                        key={`${enquiry.type}-${enquiry.id}`}
                        className="transition-colors hover:bg-muted/30"
                      >
                        {/* Customer */}

                        <td className="min-w-52 px-4 py-4">
                          <p className="font-medium">{enquiry.name}</p>

                          {enquiry.email && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {enquiry.email}
                            </p>
                          )}

                          {enquiry.phone && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {enquiry.phone}
                            </p>
                          )}
                        </td>

                        {/* Subject */}

                        <td className="min-w-48 max-w-64 px-4 py-4">
                          <p className="font-medium">{enquiry.subject}</p>

                          {enquiry.message && (
                            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                              {enquiry.message}
                            </p>
                          )}
                        </td>

                        {/* Type */}

                        <td className="px-4 py-4">
                          <TypeBadge type={enquiry.type} />
                        </td>

                        {/* Status */}

                        <td className="px-4 py-4">
                          <StatusBadge status={enquiry.status} />
                        </td>

                        {/* Date */}

                        <td className="min-w-36 px-4 py-4">
                          <p className="text-sm">
                            {dateFormat(enquiry.createdAt)}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {dateTimeFormat(enquiry.createdAt)}
                          </p>
                        </td>

                        {/* Action */}

                        <td className="px-4 py-4 text-right">
                          <Button size="sm" variant="outline">
                            <Link
                              href={`/admin/enquiries/${enquiry.type.toLowerCase()}/${enquiry.id}`}
                            >
                              View
                              <ArrowUpRight className="ml-1 size-3.5" />
                            </Link>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}

        {data.pagination.total > 0 && (
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Page {page} of {Math.max(totalPages, 1)}
            </p>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={!data.pagination.hasPreviousPage}
              >
                <Link
                  href={currentHref(page - 1)}
                  aria-disabled={!data.pagination.hasPreviousPage}
                  tabIndex={data.pagination.hasPreviousPage ? 0 : -1}
                >
                  <ChevronLeft className="mr-1 size-4" />
                  Previous
                </Link>
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled={!data.pagination.hasNextPage}
              >
                <Link
                  href={currentHref(page + 1)}
                  aria-disabled={!data.pagination.hasNextPage}
                  tabIndex={data.pagination.hasNextPage ? 0 : -1}
                >
                  Next
                  <ChevronRight className="ml-1 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
