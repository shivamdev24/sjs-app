/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  UserRound,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

import {
  updateEnquiryNotesAction,
  updateEnquiryStatusAction,
  updateWhatsAppFollowUpAction,
} from "@/actions/enquiries/actions";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

type PageProps = {
  params: Promise<{
    type: string;
    id: string;
  }>;
};

type EnquiryRecord = {
  id: string;
  type: "contact" | "whatsapp" | "service";
  name: string;
  email: string | null;
  phone: string | null;
  subject: string;
  message: string | null;
  status: string;
  source: string | null;
  adminNotes: string | null;
  createdAt: Date;
  updatedAt: Date;
  preferredDate?: Date | null;
  preferredTime?: string | null;
  location?: string | null;
  followUpAt?: Date | null;
  contactedAt?: Date | null;
  serviceName?: string | null;
};

const statusOptions: Record<string, string[]> = {
  contact: ["NEW", "READ", "REPLIED", "RESOLVED", "SPAM"],
  whatsapp: [
    "PENDING",
    "CONTACTED",
    "INTERESTED",
    "FOLLOW_UP",
    "CONVERTED",
    "LOST",
  ],
  service: ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"],
};

const statusLabels: Record<string, string> = {
  NEW: "New",
  READ: "Read",
  REPLIED: "Replied",
  RESOLVED: "Resolved",
  SPAM: "Spam",
  PENDING: "Pending",
  CONTACTED: "Contacted",
  INTERESTED: "Interested",
  FOLLOW_UP: "Follow-up",
  CONVERTED: "Converted",
  LOST: "Lost",
  CONFIRMED: "Confirmed",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const statusStyles: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-700",
  READ: "bg-slate-100 text-slate-700",
  REPLIED: "bg-indigo-100 text-indigo-700",
  RESOLVED: "bg-emerald-100 text-emerald-700",
  SPAM: "bg-red-100 text-red-700",
  PENDING: "bg-amber-100 text-amber-700",
  CONTACTED: "bg-blue-100 text-blue-700",
  INTERESTED: "bg-indigo-100 text-indigo-700",
  FOLLOW_UP: "bg-orange-100 text-orange-700",
  CONVERTED: "bg-emerald-100 text-emerald-700",
  LOST: "bg-red-100 text-red-700",
  CONFIRMED: "bg-blue-100 text-blue-700",
  IN_PROGRESS: "bg-indigo-100 text-indigo-700",
  COMPLETED: "bg-emerald-100 text-emerald-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const typeLabels: Record<string, string> = {
  contact: "Contact Message",
  whatsapp: "WhatsApp Lead",
  service: "Service Enquiry",
};

function formatDate(date: Date | null | undefined) {
  if (!date) return "Not provided";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function DetailItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 rounded-lg bg-muted p-2">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-medium">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function getRecord(type: string, record: any): EnquiryRecord {
  if (type === "contact") {
    return {
      id: record.id,
      type: "contact",
      name: record.name,
      email: record.email,
      phone: record.phone,
      subject: record.subject || "General enquiry",
      message: record.message,
      status: record.status,
      source: record.source,
      adminNotes: record.adminNotes,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  if (type === "whatsapp") {
    return {
      id: record.id,
      type: "whatsapp",
      name: record.name,
      email: record.email,
      phone: record.phone,
      subject: record.requestType || "WhatsApp enquiry",
      message: record.message,
      status: record.status,
      source: record.source,
      adminNotes: record.adminNotes,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      followUpAt: record.followUpAt,
      contactedAt: record.contactedAt,
    };
  }

  return {
    id: record.id,
    type: "service",
    name: record.customerName,
    email: record.customerEmail,
    phone: record.customerPhone,
    subject: record.serviceName,
    message: record.requirements,
    status: record.status,
    source: "WEBSITE",
    adminNotes: record.adminNotes,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    preferredDate: record.preferredDate,
    preferredTime: record.preferredTime,
    location: record.location,
    serviceName: record.serviceName,
  };
}

export default async function EnquiryDetailPage({ params }: PageProps) {
  const currentUser = await getCurrentUser();

  if (!currentUser) redirect("/login");

  if (
    !currentUser.isActive ||
    !["ADMIN", "SUPER_ADMIN"].includes(currentUser.role)
  ) {
    redirect("/admin");
  }

  const { type, id } = await params;

  if (!["contact", "whatsapp", "service"].includes(type)) {
    notFound();
  }

  let rawRecord: any = null;

  if (type === "contact") {
    rawRecord = await prisma.contactMessage.findUnique({
      where: { id },
    });
  } else if (type === "whatsapp") {
    rawRecord = await prisma.whatsAppRequest.findUnique({
      where: { id },
    });
  } else {
    rawRecord = await prisma.serviceRequest.findUnique({
      where: { id },
    });
  }

  if (!rawRecord) notFound();

  const enquiry = getRecord(type, rawRecord);
  const options = statusOptions[type];

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Button variant="ghost" size="sm" className="-ml-3 mb-2">
            <Link href="/admin/enquiries">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to enquiries
            </Link>
          </Button>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">
              {enquiry.subject}
            </h1>

            <Badge className={statusStyles[enquiry.status] || ""}>
              {statusLabels[enquiry.status] || enquiry.status}
            </Badge>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            {typeLabels[type]} · Received {formatDate(enquiry.createdAt)}
          </p>
        </div>

        <Badge variant="outline" className="w-fit">
          ID: {enquiry.id}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <UserRound className="h-5 w-5" />
                Customer information
              </CardTitle>
            </CardHeader>

            <CardContent className="grid gap-6 sm:grid-cols-2">
              <DetailItem
                icon={UserRound}
                label="Customer name"
                value={enquiry.name}
              />

              <DetailItem
                icon={Mail}
                label="Email address"
                value={enquiry.email}
              />

              <DetailItem
                icon={Phone}
                label="Phone number"
                value={enquiry.phone}
              />

              <DetailItem
                icon={MessageSquare}
                label="Enquiry source"
                value={enquiry.source}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MessageCircle className="h-5 w-5" />
                Enquiry message
              </CardTitle>
            </CardHeader>

            <CardContent>
              {enquiry.message ? (
                <div className="whitespace-pre-wrap rounded-lg bg-muted/50 p-4 text-sm leading-7">
                  {enquiry.message}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No message was provided.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Service booking details */}
          {type === "service" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Service booking details
                </CardTitle>
              </CardHeader>

              <CardContent className="grid gap-6 sm:grid-cols-2">
                <DetailItem
                  icon={CalendarDays}
                  label="Preferred date"
                  value={
                    enquiry.preferredDate
                      ? formatDate(enquiry.preferredDate)
                      : null
                  }
                />

                <DetailItem
                  icon={Clock3}
                  label="Preferred time"
                  value={enquiry.preferredTime}
                />

                <DetailItem
                  icon={MapPin}
                  label="Location"
                  value={enquiry.location}
                />
              </CardContent>
            </Card>
          )}

          {/* WhatsApp follow-up information */}
          {type === "whatsapp" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Follow-up information
                </CardTitle>
              </CardHeader>

              <CardContent className="grid gap-6 sm:grid-cols-2">
                <DetailItem
                  icon={Clock3}
                  label="Last contacted"
                  value={
                    enquiry.contactedAt ? formatDate(enquiry.contactedAt) : null
                  }
                />

                <DetailItem
                  icon={CalendarDays}
                  label="Scheduled follow-up"
                  value={
                    enquiry.followUpAt ? formatDate(enquiry.followUpAt) : null
                  }
                />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Manage enquiry</CardTitle>
            </CardHeader>

            <CardContent>
              <form action={updateEnquiryStatusAction} className="space-y-4">
                <input type="hidden" name="type" value={type} />
                <input type="hidden" name="id" value={id} />

                <div className="space-y-2">
                  <label htmlFor="status" className="text-sm font-medium">
                    Enquiry status
                  </label>

                  <select
                    id="status"
                    name="status"
                    defaultValue={enquiry.status}
                    className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                  >
                    {options.map((status) => (
                      <option key={status} value={status}>
                        {statusLabels[status] || status}
                      </option>
                    ))}
                  </select>
                </div>

                <Button type="submit" className="w-full">
                  Update status
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Internal admin notes</CardTitle>
              <p className="text-xs text-muted-foreground">
                These notes are only visible to admins.
              </p>
            </CardHeader>

            <CardContent>
              <form action={updateEnquiryNotesAction} className="space-y-3">
                <input type="hidden" name="type" value={type} />
                <input type="hidden" name="id" value={id} />

                <Textarea
                  name="adminNotes"
                  defaultValue={enquiry.adminNotes || ""}
                  placeholder="Add internal notes about this enquiry..."
                  rows={5}
                />

                <Button type="submit" variant="outline" className="w-full">
                  Save notes
                </Button>
              </form>
            </CardContent>
          </Card>

          {type === "whatsapp" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Schedule follow-up</CardTitle>
                <p className="text-xs text-muted-foreground">
                  Set a date and time to contact this lead again.
                </p>
              </CardHeader>

              <CardContent>
                <form
                  action={updateWhatsAppFollowUpAction}
                  className="space-y-3"
                >
                  <input type="hidden" name="id" value={id} />

                  <input
                    type="datetime-local"
                    name="followUpAt"
                    defaultValue={
                      enquiry.followUpAt
                        ? new Date(
                            enquiry.followUpAt.getTime() -
                              enquiry.followUpAt.getTimezoneOffset() * 60000,
                          )
                            .toISOString()
                            .slice(0, 16)
                        : ""
                    }
                    className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                  />

                  <Button type="submit" variant="outline" className="w-full">
                    Save follow-up
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Record information</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Created</p>
                <p className="mt-1 font-medium">
                  {formatDate(enquiry.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Last updated</p>
                <p className="mt-1 font-medium">
                  {formatDate(enquiry.updatedAt)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
