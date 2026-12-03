// import Link from "next/link";
// import prisma from "@/lib/prisma";
// import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
// import { getStatusLabel, getWhatsAppUrl } from "@/lib/whatsapp-requests";
// import { LeadStatusSelect, DeleteLeadButton } from "./lead-controls";
// import { Icon, MessageCircle } from "lucide-react";

// export default async function WhatsAppLeadsPage() {
//   await requireBannerAdmin();

//   const [leads, total, pending, contacted, converted] = await Promise.all([
//     prisma.whatsAppRequest.findMany({
//       orderBy: { createdAt: "desc" },
//       include: {
//         user: {
//           select: {
//             email: true,
//             username: true,
//           },
//         },
//       },
//     }),
//     prisma.whatsAppRequest.count(),
//     prisma.whatsAppRequest.count({ where: { status: "PENDING" } }),
//     prisma.whatsAppRequest.count({ where: { status: "CONTACTED" } }),
//     prisma.whatsAppRequest.count({ where: { status: "CONVERTED" } }),
//   ]);

//   return (
//     <main className="space-y-6 p-6">
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold">WhatsApp Leads</h1>
//           <p className="text-sm text-muted-foreground">
//             Manage and track website enquiries.
//           </p>
//         </div>

//         <Link
//           href="/contact"
//           target="_blank"
//           className="rounded-md border px-4 py-2 text-sm"
//         >
//           View Website Form
//         </Link>
//       </div>

//       <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//         <Stat title="Total Leads" value={total} />
//         <Stat title="New" value={pending} />
//         <Stat title="Contacted" value={contacted} />
//         <Stat title="Converted" value={converted} />
//       </div>

//       <div className="overflow-x-auto rounded-lg border">
//         <table className="w-full min-w-[950px] bg-white text-sm">
//           <thead className="bg-muted/50">
//             <tr>
//               <th className="p-3 text-left">Name</th>
//               <th className="p-3 text-left">Phone Number</th>
//               <th className="p-3 text-left">Email</th>
//               <th className="p-3 text-left">Service</th>
//               <th className="p-3 text-left">Message</th>
//               <th className="p-3 text-left">Status</th>
//               <th className="p-3 text-left">Received</th>
//               <th className="p-3 text-left">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {leads.map((lead) => {
//               const name = lead.name || lead.user?.username || "Unknown";
//               const phone = lead.phone || "";
//               const email = lead.email || lead.user?.email || "";

//               const whatsappUrl = phone
//                 ? getWhatsAppUrl(
//                     phone,
//                     `Hi ${name}, this is Refinix Solutions regarding your ${lead.requestType} enquiry.`,
//                   )
//                 : null;

//               return (
//                 <tr key={lead.id} className="border-t  align-top">
//                   <td className="p-3">
//                     <p className="font-medium">{name}</p>
//                   </td>
//                   <td className="p-3">
//                     <p className="text-muted-foreground">
//                       {phone || "No phone"}
//                     </p>
//                   </td>
//                   <td className="p-3">
//                     <p className="text-muted-foreground">{email}</p>
//                   </td>

//                   <td className="p-3">{lead.requestType}</td>

//                   <td className="max-w-xs whitespace-pre-wrap p-3">
//                     {lead.message || "—"}
//                   </td>

//                   <td className="p-3">
//                     <div className="space-y-1">
//                       <LeadStatusSelect id={lead.id} status={lead.status} />
//                     </div>
//                   </td>

//                   <td className="whitespace-nowrap p-3 flex gap-2 items-center">
//                     <p>{lead.createdAt.toLocaleDateString("en-IN")}</p>
//                     <p className="text-xs text-muted-foreground">
//                       {lead.createdAt.toLocaleTimeString("en-IN", {
//                         hour: "2-digit",
//                         minute: "2-digit",
//                       })}
//                     </p>
//                   </td>

//                   <td className="p-3">
//                     <div className="flex flex-wrap gap-3">
//                       {whatsappUrl && (
//                         <a
//                           href={whatsappUrl}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="font-medium text-green-600"
//                         >
//                           <MessageCircle className="h-4 w-4" />
//                         </a>
//                       )}

//                       <DeleteLeadButton id={lead.id} />
//                     </div>

//                     {lead.adminNotes && (
//                       <p className="mt-2 max-w-xs text-xs text-muted-foreground">
//                         Notes: {lead.adminNotes}
//                       </p>
//                     )}

//                     {lead.followUpAt && (
//                       <p className="mt-1 text-xs">
//                         Follow-up: {lead.followUpAt.toLocaleDateString("en-IN")}
//                       </p>
//                     )}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>

//         {leads.length === 0 && (
//           <p className="p-8 text-center text-muted-foreground">
//             No enquiries yet.
//           </p>
//         )}
//       </div>
//     </main>
//   );
// }

// function Stat({ title, value }: { title: string; value: number }) {
//   return (
//     <div className="rounded-lg border p-4 bg-white">
//       <p className="text-sm text-muted-foreground">{title}</p>
//       <p className="mt-1 text-2xl font-bold">{value}</p>
//     </div>
//   );
// }

import Link from "next/link";
import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import { getWhatsAppUrl } from "@/lib/whatsapp-requests";
import { LeadStatusSelect, DeleteLeadButton } from "./lead-controls";

import {
  ArrowUpRight,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  TrendingUp,
  UserRound,
  Users,
  XCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

const statusStyles: Record<string, string> = {
  PENDING:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300",
  CONTACTED:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  INTERESTED:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300",
  FOLLOW_UP:
    "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-300",
  CONVERTED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  LOST: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",
};

const statusLabels: Record<string, string> = {
  PENDING: "New",
  CONTACTED: "Contacted",
  INTERESTED: "Interested",
  FOLLOW_UP: "Follow-up",
  CONVERTED: "Converted",
  LOST: "Lost",
};

function Stat({
  title,
  value,
  icon: Icon,
  description,
  accent,
  iconColor,
}: {
  title: string;
  value: number;
  icon: typeof Users;
  description: string;
  accent: string;
  iconColor: string;
}) {
  return (
    <Card className="relative overflow-hidden border-[#ead8ca] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className={`absolute left-0 top-0 h-full w-1 ${accent}`} />

      <CardContent className="flex items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f8e9d4]">
            {value.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconColor}`}
        >
          <Icon className="h-6 w-6" />
        </div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={
        statusStyles[status] ||
        "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
      }
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabels[status] || status}
    </Badge>
  );
}

export default async function WhatsAppLeadsPage() {
  await requireBannerAdmin();

  const [leads, total, pending, contacted, converted] = await Promise.all([
    prisma.whatsAppRequest.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            email: true,
            username: true,
          },
        },
      },
    }),
    prisma.whatsAppRequest.count(),
    prisma.whatsAppRequest.count({ where: { status: "PENDING" } }),
    prisma.whatsAppRequest.count({ where: { status: "CONTACTED" } }),
    prisma.whatsAppRequest.count({ where: { status: "CONVERTED" } }),
  ]);

  return (
    <main className="min-h-screen space-y-6 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e9d4] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c1717] via-[#8d1717] to-[#b43a20] p-6 text-white shadow-xl shadow-[#6b1717]/10 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full border-[25px] border-[#f2b84b]/10" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90">
              <MessageCircle className="h-3.5 w-3.5 text-[#f2b84b]" />
              Lead Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              WhatsApp Leads
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Manage customer enquiries, track conversations, schedule
              follow-ups, and convert leads into customers.
            </p>
          </div>

          <Button className="h-11 w-fit border border-white/20 bg-white/10 text-white shadow-none hover:bg-white/20">
            <Link
              href="/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View Website Form
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Total Leads"
          value={total}
          description="All received enquiries"
          icon={Users}
          accent="bg-[#a80707]"
          iconColor="bg-[#f8e8e6] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]"
        />

        <Stat
          title="New Leads"
          value={pending}
          description="Waiting for first contact"
          icon={Clock3}
          accent="bg-amber-500"
          iconColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300"
        />

        <Stat
          title="Contacted"
          value={contacted}
          description="Customers already contacted"
          icon={MessageCircle}
          accent="bg-blue-500"
          iconColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300"
        />

        <Stat
          title="Converted"
          value={converted}
          description="Successfully converted leads"
          icon={CheckCircle2}
          accent="bg-emerald-500"
          iconColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"
        />
      </div>

      {/* Lead overview */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Lead pipeline</p>
              <p className="text-xs text-muted-foreground">
                {total > 0
                  ? `${Math.round((converted / total) * 100)}% conversion rate`
                  : "No leads received yet"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Active conversations</p>
              <p className="text-xs text-muted-foreground">
                {contacted.toLocaleString("en-IN")} contacted leads
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Successful conversions</p>
              <p className="text-xs text-muted-foreground">
                {converted.toLocaleString("en-IN")} converted leads
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leads table */}
      <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="flex flex-col gap-3 border-b border-[#f0e5dc] bg-[#fdfaf6] p-5 dark:border-[#57302b] dark:bg-[#351513] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f8e8e6] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h2 className="font-semibold tracking-tight">
                All WhatsApp Leads
              </h2>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Review customer details and manage each lead.
            </p>
          </div>

          <Badge
            variant="outline"
            className="w-fit border-[#e5c9b5] bg-white px-3 py-1.5 text-[#8d1717] dark:border-[#76504a] dark:bg-[#2b1110] dark:text-[#f2b84b]"
          >
            {leads.length} {leads.length === 1 ? "Lead" : "Leads"}
          </Badge>
        </div>

        {leads.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-sm">
              <thead>
                <tr className="border-b border-[#ead8ca] bg-[#fcf8f3] text-[11px] uppercase tracking-wider text-muted-foreground dark:border-[#57302b] dark:bg-[#351513]">
                  <th className="px-4 py-4 text-left font-semibold">
                    Customer
                  </th>
                  <th className="px-4 py-4 text-left font-semibold">Contact</th>
                  <th className="px-4 py-4 text-left font-semibold">Service</th>
                  <th className="px-4 py-4 text-left font-semibold">Message</th>
                  <th className="px-4 py-4 text-left font-semibold">Status</th>
                  <th className="px-4 py-4 text-left font-semibold">
                    Received
                  </th>
                  <th className="px-4 py-4 text-left font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {leads.map((lead) => {
                  const name = lead.name || lead.user?.username || "Unknown";
                  const phone = lead.phone || "";
                  const email = lead.email || lead.user?.email || "";

                  const whatsappUrl = phone
                    ? getWhatsAppUrl(
                        phone,
                        `Hi ${name}, this is Refinix Solutions regarding your ${lead.requestType} enquiry.`,
                      )
                    : null;

                  return (
                    <tr
                      key={lead.id}
                      className="border-b border-[#f0e5dc] align-top transition-colors last:border-0 hover:bg-[#fdfaf6] dark:border-[#57302b] dark:hover:bg-[#351513]"
                    >
                      {/* Customer */}
                      <td className="px-4 py-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#a80707] to-[#d66b2c] text-sm font-bold text-white">
                            {name.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="font-semibold text-[#5c201d] dark:text-[#f8e9d4]">
                              {name}
                            </p>
                            <p className="mt-1 max-w-[180px] truncate text-xs text-muted-foreground">
                              {email || "No email provided"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-4 py-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs">
                            <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span className="text-muted-foreground">
                              {phone || "No phone"}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                            <span className="max-w-[180px] truncate text-muted-foreground">
                              {email || "No email"}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Service */}
                      <td className="px-4 py-4">
                        <Badge
                          variant="outline"
                          className="border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/50 dark:text-purple-300"
                        >
                          {lead.requestType}
                        </Badge>
                      </td>

                      {/* Message */}
                      <td className="max-w-[260px] px-4 py-4">
                        <p className="line-clamp-3 whitespace-pre-wrap text-xs leading-5 text-muted-foreground">
                          {lead.message || "No message provided"}
                        </p>

                        {lead.adminNotes && (
                          <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-2 dark:border-amber-900 dark:bg-amber-950/30">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                              Admin notes
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs text-amber-800 dark:text-amber-200">
                              {lead.adminNotes}
                            </p>
                          </div>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        <div className="space-y-2">
                          <StatusBadge status={lead.status} />
                          <div className="min-w-[145px]">
                            <LeadStatusSelect
                              id={lead.id}
                              status={lead.status}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Received */}
                      <td className="whitespace-nowrap px-4 py-4">
                        <div className="flex items-start gap-2">
                          <CalendarDays className="mt-0.5 h-4 w-4 text-[#a80707] dark:text-[#f2b84b]" />
                          <div>
                            <p className="text-xs font-medium">
                              {formatDate(lead.createdAt)}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {formatTime(lead.createdAt)}
                            </p>
                          </div>
                        </div>

                        {lead.followUpAt && (
                          <div className="mt-3 flex items-start gap-2 rounded-lg bg-orange-50 p-2 dark:bg-orange-950/30">
                            <CalendarClock className="mt-0.5 h-3.5 w-3.5 text-orange-600 dark:text-orange-300" />
                            <div>
                              <p className="text-[10px] font-semibold uppercase text-orange-700 dark:text-orange-300">
                                Follow-up
                              </p>
                              <p className="mt-1 text-xs text-orange-800 dark:text-orange-200">
                                {formatDate(lead.followUpAt)}
                              </p>
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          {whatsappUrl && (
                            <Button
                              size="icon"
                              className="h-9 w-9 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                              title="Open WhatsApp conversation"
                            >
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Contact ${name} on WhatsApp`}
                              >
                                <Send className="h-4 w-4" />
                              </a>
                            </Button>
                          )}

                          <DeleteLeadButton id={lead.id} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8e8e6] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]">
              <MessageCircle className="h-8 w-8" />
            </div>

            <h3 className="text-lg font-semibold">No WhatsApp leads yet</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              New customer enquiries submitted through your website will appear
              here.
            </p>

            <Button className="mt-5 bg-[#a80707] text-white hover:bg-[#850505] dark:bg-[#f2b84b] dark:text-[#35100e]">
              <Link
                href="/contact"
                target="_blank"
                className="flex items-center gap-1"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View Website Form
              </Link>
            </Button>
          </div>
        )}
      </Card>

      {/* Footer */}
      <div className="flex flex-col items-center justify-between gap-2 border-t border-[#ead8ca] pt-5 text-xs text-muted-foreground dark:border-[#57302b] sm:flex-row">
        <p>Refinix Solutions · WhatsApp Lead Management</p>
        <p>All timestamps displayed in Indian Standard Time</p>
      </div>
    </main>
  );
}
