// /* eslint-disable @typescript-eslint/no-explicit-any */
// import Link from "next/link";
// import { notFound, redirect } from "next/navigation";
// import {
//   ArrowLeft,
//   CalendarDays,
//   Clock3,
//   Mail,
//   MapPin,
//   MessageCircle,
//   MessageSquare,
//   Phone,
//   UserRound,
// } from "lucide-react";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// import {
//   updateEnquiryNotesAction,
//   updateEnquiryStatusAction,
//   updateWhatsAppFollowUpAction,
// } from "@/actions/enquiries/actions";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Textarea } from "@/components/ui/textarea";

// type PageProps = {
//   params: Promise<{
//     type: string;
//     id: string;
//   }>;
// };

// type EnquiryRecord = {
//   id: string;
//   type: "contact" | "whatsapp" | "service";
//   name: string;
//   email: string | null;
//   phone: string | null;
//   subject: string;
//   message: string | null;
//   status: string;
//   source: string | null;
//   adminNotes: string | null;
//   createdAt: Date;
//   updatedAt: Date;
//   preferredDate?: Date | null;
//   preferredTime?: string | null;
//   location?: string | null;
//   followUpAt?: Date | null;
//   contactedAt?: Date | null;
//   serviceName?: string | null;
// };

// const statusOptions: Record<string, string[]> = {
//   contact: ["NEW", "READ", "REPLIED", "RESOLVED", "SPAM"],
//   whatsapp: [
//     "PENDING",
//     "CONTACTED",
//     "INTERESTED",
//     "FOLLOW_UP",
//     "CONVERTED",
//     "LOST",
//   ],
//   service: ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"],
// };

// const statusLabels: Record<string, string> = {
//   NEW: "New",
//   READ: "Read",
//   REPLIED: "Replied",
//   RESOLVED: "Resolved",
//   SPAM: "Spam",
//   PENDING: "Pending",
//   CONTACTED: "Contacted",
//   INTERESTED: "Interested",
//   FOLLOW_UP: "Follow-up",
//   CONVERTED: "Converted",
//   LOST: "Lost",
//   CONFIRMED: "Confirmed",
//   IN_PROGRESS: "In Progress",
//   COMPLETED: "Completed",
//   CANCELLED: "Cancelled",
// };

// const statusStyles: Record<string, string> = {
//   NEW: "bg-blue-100 text-blue-700",
//   READ: "bg-slate-100 text-slate-700",
//   REPLIED: "bg-indigo-100 text-indigo-700",
//   RESOLVED: "bg-emerald-100 text-emerald-700",
//   SPAM: "bg-red-100 text-red-700",
//   PENDING: "bg-amber-100 text-amber-700",
//   CONTACTED: "bg-blue-100 text-blue-700",
//   INTERESTED: "bg-indigo-100 text-indigo-700",
//   FOLLOW_UP: "bg-orange-100 text-orange-700",
//   CONVERTED: "bg-emerald-100 text-emerald-700",
//   LOST: "bg-red-100 text-red-700",
//   CONFIRMED: "bg-blue-100 text-blue-700",
//   IN_PROGRESS: "bg-indigo-100 text-indigo-700",
//   COMPLETED: "bg-emerald-100 text-emerald-700",
//   CANCELLED: "bg-red-100 text-red-700",
// };

// const typeLabels: Record<string, string> = {
//   contact: "Contact Message",
//   whatsapp: "WhatsApp Lead",
//   service: "Service Enquiry",
// };

// function formatDate(date: Date | null | undefined) {
//   if (!date) return "Not provided";

//   return new Intl.DateTimeFormat("en-IN", {
//     dateStyle: "medium",
//     timeStyle: "short",
//   }).format(date);
// }

// function DetailItem({
//   icon: Icon,
//   label,
//   value,
// }: {
//   icon: React.ElementType;
//   label: string;
//   value: string | null | undefined;
// }) {
//   return (
//     <div className="flex items-start gap-3">
//       <div className="mt-0.5 rounded-lg bg-muted p-2">
//         <Icon className="h-4 w-4 text-muted-foreground" />
//       </div>

//       <div className="min-w-0">
//         <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//           {label}
//         </p>
//         <p className="mt-1 break-words text-sm font-medium">
//           {value || "Not provided"}
//         </p>
//       </div>
//     </div>
//   );
// }

// function getRecord(type: string, record: any): EnquiryRecord {
//   if (type === "contact") {
//     return {
//       id: record.id,
//       type: "contact",
//       name: record.name,
//       email: record.email,
//       phone: record.phone,
//       subject: record.subject || "General enquiry",
//       message: record.message,
//       status: record.status,
//       source: record.source,
//       adminNotes: record.adminNotes,
//       createdAt: record.createdAt,
//       updatedAt: record.updatedAt,
//     };
//   }

//   if (type === "whatsapp") {
//     return {
//       id: record.id,
//       type: "whatsapp",
//       name: record.name,
//       email: record.email,
//       phone: record.phone,
//       subject: record.requestType || "WhatsApp enquiry",
//       message: record.message,
//       status: record.status,
//       source: record.source,
//       adminNotes: record.adminNotes,
//       createdAt: record.createdAt,
//       updatedAt: record.updatedAt,
//       followUpAt: record.followUpAt,
//       contactedAt: record.contactedAt,
//     };
//   }

//   return {
//     id: record.id,
//     type: "service",
//     name: record.customerName,
//     email: record.customerEmail,
//     phone: record.customerPhone,
//     subject: record.serviceName,
//     message: record.requirements,
//     status: record.status,
//     source: "WEBSITE",
//     adminNotes: record.adminNotes,
//     createdAt: record.createdAt,
//     updatedAt: record.updatedAt,
//     preferredDate: record.preferredDate,
//     preferredTime: record.preferredTime,
//     location: record.location,
//     serviceName: record.serviceName,
//   };
// }

// export default async function EnquiryDetailPage({ params }: PageProps) {
//   const currentUser = await getCurrentUser();

//   if (!currentUser) redirect("/login");

//   if (
//     !currentUser.isActive ||
//     !["ADMIN", "SUPER_ADMIN"].includes(currentUser.role)
//   ) {
//     redirect("/admin");
//   }

//   const { type, id } = await params;

//   if (!["contact", "whatsapp", "service"].includes(type)) {
//     notFound();
//   }

//   let rawRecord: any = null;

//   if (type === "contact") {
//     rawRecord = await prisma.contactMessage.findUnique({
//       where: { id },
//     });
//   } else if (type === "whatsapp") {
//     rawRecord = await prisma.whatsAppRequest.findUnique({
//       where: { id },
//     });
//   } else {
//     rawRecord = await prisma.serviceRequest.findUnique({
//       where: { id },
//     });
//   }

//   if (!rawRecord) notFound();

//   const enquiry = getRecord(type, rawRecord);
//   const options = statusOptions[type];

//   return (
//     <div className="space-y-6 p-6">
//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <Button variant="ghost" size="sm" className="-ml-3 mb-2">
//             <Link href="/admin/enquiries">
//               <ArrowLeft className="mr-2 h-4 w-4" />
//               Back to enquiries
//             </Link>
//           </Button>

//           <div className="flex flex-wrap items-center gap-3">
//             <h1 className="text-2xl font-bold tracking-tight">
//               {enquiry.subject}
//             </h1>

//             <Badge className={statusStyles[enquiry.status] || ""}>
//               {statusLabels[enquiry.status] || enquiry.status}
//             </Badge>
//           </div>

//           <p className="mt-1 text-sm text-muted-foreground">
//             {typeLabels[type]} · Received {formatDate(enquiry.createdAt)}
//           </p>
//         </div>

//         <Badge variant="outline" className="w-fit">
//           ID: {enquiry.id}
//         </Badge>
//       </div>

//       <div className="grid gap-6 lg:grid-cols-3">
//         {/* Main content */}
//         <div className="space-y-6 lg:col-span-2">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-base">
//                 <UserRound className="h-5 w-5" />
//                 Customer information
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="grid gap-6 sm:grid-cols-2">
//               <DetailItem
//                 icon={UserRound}
//                 label="Customer name"
//                 value={enquiry.name}
//               />

//               <DetailItem
//                 icon={Mail}
//                 label="Email address"
//                 value={enquiry.email}
//               />

//               <DetailItem
//                 icon={Phone}
//                 label="Phone number"
//                 value={enquiry.phone}
//               />

//               <DetailItem
//                 icon={MessageSquare}
//                 label="Enquiry source"
//                 value={enquiry.source}
//               />
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-base">
//                 <MessageCircle className="h-5 w-5" />
//                 Enquiry message
//               </CardTitle>
//             </CardHeader>

//             <CardContent>
//               {enquiry.message ? (
//                 <div className="whitespace-pre-wrap rounded-lg bg-muted/50 p-4 text-sm leading-7">
//                   {enquiry.message}
//                 </div>
//               ) : (
//                 <p className="text-sm text-muted-foreground">
//                   No message was provided.
//                 </p>
//               )}
//             </CardContent>
//           </Card>

//           {/* Service booking details */}
//           {type === "service" && (
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-base">
//                   Service booking details
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="grid gap-6 sm:grid-cols-2">
//                 <DetailItem
//                   icon={CalendarDays}
//                   label="Preferred date"
//                   value={
//                     enquiry.preferredDate
//                       ? formatDate(enquiry.preferredDate)
//                       : null
//                   }
//                 />

//                 <DetailItem
//                   icon={Clock3}
//                   label="Preferred time"
//                   value={enquiry.preferredTime}
//                 />

//                 <DetailItem
//                   icon={MapPin}
//                   label="Location"
//                   value={enquiry.location}
//                 />
//               </CardContent>
//             </Card>
//           )}

//           {/* WhatsApp follow-up information */}
//           {type === "whatsapp" && (
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-base">
//                   Follow-up information
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="grid gap-6 sm:grid-cols-2">
//                 <DetailItem
//                   icon={Clock3}
//                   label="Last contacted"
//                   value={
//                     enquiry.contactedAt ? formatDate(enquiry.contactedAt) : null
//                   }
//                 />

//                 <DetailItem
//                   icon={CalendarDays}
//                   label="Scheduled follow-up"
//                   value={
//                     enquiry.followUpAt ? formatDate(enquiry.followUpAt) : null
//                   }
//                 />
//               </CardContent>
//             </Card>
//           )}
//         </div>

//         {/* Sidebar */}
//         <div className="space-y-6">
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-base">Manage enquiry</CardTitle>
//             </CardHeader>

//             <CardContent>
//               <form action={updateEnquiryStatusAction} className="space-y-4">
//                 <input type="hidden" name="type" value={type} />
//                 <input type="hidden" name="id" value={id} />

//                 <div className="space-y-2">
//                   <label htmlFor="status" className="text-sm font-medium">
//                     Enquiry status
//                   </label>

//                   <select
//                     id="status"
//                     name="status"
//                     defaultValue={enquiry.status}
//                     className="h-10 w-full rounded-md border bg-background px-3 text-sm"
//                   >
//                     {options.map((status) => (
//                       <option key={status} value={status}>
//                         {statusLabels[status] || status}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <Button type="submit" className="w-full">
//                   Update status
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="text-base">Internal admin notes</CardTitle>
//               <p className="text-xs text-muted-foreground">
//                 These notes are only visible to admins.
//               </p>
//             </CardHeader>

//             <CardContent>
//               <form action={updateEnquiryNotesAction} className="space-y-3">
//                 <input type="hidden" name="type" value={type} />
//                 <input type="hidden" name="id" value={id} />

//                 <Textarea
//                   name="adminNotes"
//                   defaultValue={enquiry.adminNotes || ""}
//                   placeholder="Add internal notes about this enquiry..."
//                   rows={5}
//                 />

//                 <Button type="submit" variant="outline" className="w-full">
//                   Save notes
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>

//           {type === "whatsapp" && (
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-base">Schedule follow-up</CardTitle>
//                 <p className="text-xs text-muted-foreground">
//                   Set a date and time to contact this lead again.
//                 </p>
//               </CardHeader>

//               <CardContent>
//                 <form
//                   action={updateWhatsAppFollowUpAction}
//                   className="space-y-3"
//                 >
//                   <input type="hidden" name="id" value={id} />

//                   <input
//                     type="datetime-local"
//                     name="followUpAt"
//                     defaultValue={
//                       enquiry.followUpAt
//                         ? new Date(
//                             enquiry.followUpAt.getTime() -
//                               enquiry.followUpAt.getTimezoneOffset() * 60000,
//                           )
//                             .toISOString()
//                             .slice(0, 16)
//                         : ""
//                     }
//                     className="h-10 w-full rounded-md border bg-background px-3 text-sm"
//                   />

//                   <Button type="submit" variant="outline" className="w-full">
//                     Save follow-up
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           )}

//           <Card>
//             <CardHeader>
//               <CardTitle className="text-base">Record information</CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-4 text-sm">
//               <div>
//                 <p className="text-xs text-muted-foreground">Created</p>
//                 <p className="mt-1 font-medium">
//                   {formatDate(enquiry.createdAt)}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs text-muted-foreground">Last updated</p>
//                 <p className="mt-1 font-medium">
//                   {formatDate(enquiry.updatedAt)}
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ElementType } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
  CalendarClock,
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
  NEW: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  READ: "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
  REPLIED:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300",
  RESOLVED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  SPAM: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",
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
  CONFIRMED:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  IN_PROGRESS:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300",
  COMPLETED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  CANCELLED:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",
};

const typeConfig = {
  contact: {
    label: "Contact Message",
    icon: MessageSquare,
    color:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  },
  whatsapp: {
    label: "WhatsApp Lead",
    icon: MessageCircle,
    color:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
  service: {
    label: "Service Enquiry",
    icon: CalendarDays,
    color:
      "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/50 dark:text-purple-300",
  },
};

function formatDate(date: Date | null | undefined) {
  if (!date) return "Not provided";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function DetailItem({
  icon: Icon,
  label,
  value,
  accent = "bg-[#f8eee9] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]",
}: {
  icon: ElementType;
  label: string;
  value: string | null | undefined;
  accent?: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div
        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accent}`}
      >
        <Icon className="h-[18px] w-[18px]" />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-foreground">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  description,
  color = "bg-[#f8eee9] text-[#a80707] dark:bg-[#481d1a] dark:text-[#f2b84b]",
}: {
  icon: ElementType;
  title: string;
  description?: string;
  color?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h2 className="font-semibold tracking-tight">{title}</h2>
        {description && (
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        )}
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

function getFollowUpInputValue(date: Date | null | undefined) {
  if (!date) return "";

  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(date)
    .replace(" ", "T");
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
  const config = typeConfig[type as keyof typeof typeConfig];
  const TypeIcon = config.icon;

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e9d4] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c1717] via-[#8d1717] to-[#b43a20] p-6 text-white shadow-xl shadow-[#6b1717]/10 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full border-[25px] border-[#f2b84b]/10" />

        <div className="relative z-10">
          <Link
            href="/admin/enquiries"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/75 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to enquiries
          </Link>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge className="border border-white/20 bg-white/10 text-white hover:bg-white/15">
                  <TypeIcon className="mr-1.5 h-3.5 w-3.5" />
                  {config.label}
                </Badge>

                <Badge className="border border-white/20 bg-white/10 text-white hover:bg-white/15">
                  {statusLabels[enquiry.status] || enquiry.status}
                </Badge>
              </div>

              <h1 className="max-w-3xl break-words text-2xl font-bold tracking-tight sm:text-3xl">
                {enquiry.subject}
              </h1>

              <p className="mt-2 text-sm text-white/70">
                Enquiry received on {formatDate(enquiry.createdAt)}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-white/80 lg:self-auto">
              <FileText className="h-4 w-4 text-[#f2b84b]" />
              <span className="max-w-[180px] truncate">{enquiry.id}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick information */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300">
              <UserRound className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Customer</p>
              <p className="truncate text-sm font-semibold">{enquiry.name}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
              <Phone className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Phone number</p>
              <p className="truncate text-sm font-semibold">
                {enquiry.phone || "Not provided"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-300">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Received</p>
              <p className="truncate text-sm font-semibold">
                {formatDate(enquiry.createdAt)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Current status</p>
              <p className="truncate text-sm font-semibold">
                {statusLabels[enquiry.status] || enquiry.status}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Main content */}
        <div className="space-y-6 xl:col-span-2">
          <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513] sm:px-6">
              <SectionHeading
                icon={UserRound}
                title="Customer information"
                description="Contact details provided with this enquiry"
                color="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
              />
            </CardHeader>

            <CardContent className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
              <DetailItem
                icon={UserRound}
                label="Customer name"
                value={enquiry.name}
                accent="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300"
              />

              <DetailItem
                icon={Mail}
                label="Email address"
                value={enquiry.email}
                accent="bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-300"
              />

              <DetailItem
                icon={Phone}
                label="Phone number"
                value={enquiry.phone}
                accent="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"
              />

              <DetailItem
                icon={MessageSquare}
                label="Enquiry source"
                value={enquiry.source}
                accent="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300"
              />
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513] sm:px-6">
              <SectionHeading
                icon={MessageCircle}
                title="Enquiry message"
                description="Original message submitted by the customer"
                color="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
              />
            </CardHeader>

            <CardContent className="p-5 sm:p-6">
              {enquiry.message ? (
                <div className="whitespace-pre-wrap rounded-2xl border border-[#ead8ca] bg-[#fdfaf6] p-5 text-sm leading-7 text-[#5c201d] dark:border-[#57302b] dark:bg-[#351513] dark:text-[#f8e9d4]">
                  {enquiry.message}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#ead8ca] py-10 text-center dark:border-[#57302b]">
                  <MessageSquare className="mb-3 h-8 w-8 text-muted-foreground/50" />
                  <p className="text-sm font-medium">No message provided</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    This enquiry does not contain a message.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Service booking details */}
          {type === "service" && (
            <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
              <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513] sm:px-6">
                <SectionHeading
                  icon={CalendarDays}
                  title="Service booking details"
                  description="Customer's preferred service arrangements"
                  color="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                />
              </CardHeader>

              <CardContent className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
                <DetailItem
                  icon={CalendarDays}
                  label="Preferred date"
                  value={
                    enquiry.preferredDate
                      ? formatDate(enquiry.preferredDate)
                      : null
                  }
                  accent="bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-300"
                />

                <DetailItem
                  icon={Clock3}
                  label="Preferred time"
                  value={enquiry.preferredTime}
                  accent="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300"
                />

                <DetailItem
                  icon={MapPin}
                  label="Location"
                  value={enquiry.location}
                  accent="bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300"
                />
              </CardContent>
            </Card>
          )}

          {/* WhatsApp follow-up information */}
          {type === "whatsapp" && (
            <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
              <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513] sm:px-6">
                <SectionHeading
                  icon={CalendarClock}
                  title="Follow-up information"
                  description="Contact history and next scheduled follow-up"
                  color="bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                />
              </CardHeader>

              <CardContent className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
                <DetailItem
                  icon={Clock3}
                  label="Last contacted"
                  value={
                    enquiry.contactedAt ? formatDate(enquiry.contactedAt) : null
                  }
                  accent="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300"
                />

                <DetailItem
                  icon={CalendarDays}
                  label="Scheduled follow-up"
                  value={
                    enquiry.followUpAt ? formatDate(enquiry.followUpAt) : null
                  }
                  accent="bg-orange-50 text-orange-600 dark:bg-orange-950/50 dark:text-orange-300"
                />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513]">
              <SectionHeading
                icon={ShieldCheck}
                title="Manage enquiry"
                description="Update the enquiry workflow"
                color="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
              />
            </CardHeader>

            <CardContent className="p-5">
              <form action={updateEnquiryStatusAction} className="space-y-4">
                <input type="hidden" name="type" value={type} />
                <input type="hidden" name="id" value={id} />

                <div className="space-y-2">
                  <label
                    htmlFor="status"
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Enquiry status
                  </label>

                  <select
                    id="status"
                    name="status"
                    defaultValue={enquiry.status}
                    className="h-11 w-full rounded-xl border border-[#ead8ca] bg-[#fdfaf6] px-3 text-sm font-medium text-[#5c201d] outline-none transition focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#57302b] dark:bg-[#351513] dark:text-[#f8e9d4]"
                  >
                    {options.map((status) => (
                      <option key={status} value={status}>
                        {statusLabels[status] || status}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  type="submit"
                  className="h-11 w-full bg-[#a80707] font-semibold text-white shadow-sm hover:bg-[#850505] dark:bg-[#f2b84b] dark:text-[#35100e] dark:hover:bg-[#e5a936]"
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Update status
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513]">
              <SectionHeading
                icon={FileText}
                title="Internal admin notes"
                description="Private notes for your team"
                color="bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
              />
              <p className="text-xs leading-relaxed text-muted-foreground">
                These notes are only visible to administrators and are not
                shared with the customer.
              </p>
            </CardHeader>

            <CardContent className="p-5">
              <form action={updateEnquiryNotesAction} className="space-y-3">
                <input type="hidden" name="type" value={type} />
                <input type="hidden" name="id" value={id} />

                <Textarea
                  name="adminNotes"
                  defaultValue={enquiry.adminNotes || ""}
                  placeholder="Add internal notes about this enquiry..."
                  rows={5}
                  className="resize-y rounded-xl border-[#ead8ca] bg-[#fdfaf6] text-sm leading-6 focus-visible:ring-[#a80707]/20 dark:border-[#57302b] dark:bg-[#351513]"
                />

                <Button
                  type="submit"
                  variant="outline"
                  className="h-10 w-full border-[#d9bda8] font-semibold text-[#8d1717] hover:bg-[#f8eee9] hover:text-[#5c201d] dark:border-[#76504a] dark:text-[#f2b84b] dark:hover:bg-[#481d1a]"
                >
                  <Save className="mr-2 h-4 w-4" />
                  Save notes
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* WhatsApp follow-up scheduler */}
          {type === "whatsapp" && (
            <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
              <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513]">
                <SectionHeading
                  icon={CalendarClock}
                  title="Schedule follow-up"
                  description="Plan your next contact"
                  color="bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Set a date and time to contact this lead again.
                </p>
              </CardHeader>

              <CardContent className="p-5">
                <form
                  action={updateWhatsAppFollowUpAction}
                  className="space-y-3"
                >
                  <input type="hidden" name="id" value={id} />

                  <label
                    htmlFor="followUpAt"
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Follow-up date and time
                  </label>

                  <input
                    id="followUpAt"
                    type="datetime-local"
                    name="followUpAt"
                    defaultValue={getFollowUpInputValue(enquiry.followUpAt)}
                    className="h-11 w-full rounded-xl border border-[#ead8ca] bg-[#fdfaf6] px-3 text-sm text-[#5c201d] outline-none transition focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#57302b] dark:bg-[#351513] dark:text-[#f8e9d4]"
                  />

                  <Button
                    type="submit"
                    variant="outline"
                    className="h-10 w-full border-orange-200 font-semibold text-orange-700 hover:bg-orange-50 hover:text-orange-800 dark:border-orange-900 dark:text-orange-300 dark:hover:bg-orange-950/50"
                  >
                    <CalendarDays className="mr-2 h-4 w-4" />
                    Save follow-up
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Record information */}
          <Card className="overflow-hidden border-[#ead8ca] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
            <CardHeader className="border-b border-[#f0e5dc] bg-[#fdfaf6] px-5 py-4 dark:border-[#57302b] dark:bg-[#351513]">
              <SectionHeading
                icon={Clock3}
                title="Record information"
                description="Enquiry activity timestamps"
                color="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              />
            </CardHeader>

            <CardContent className="space-y-4 p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <CalendarDays className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Created</p>
                  <p className="mt-1 text-sm font-semibold">
                    {formatDate(enquiry.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg bg-amber-50 p-2 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
                  <Clock3 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last updated</p>
                  <p className="mt-1 text-sm font-semibold">
                    {formatDate(enquiry.updatedAt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Link
            href="/admin/enquiries"
            className="flex items-center justify-between rounded-2xl border border-[#ead8ca] bg-white px-4 py-3 text-sm font-semibold text-[#8d1717] transition hover:border-[#c89222] hover:bg-[#fdfaf6] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f2b84b] dark:hover:bg-[#351513]"
          >
            <span className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Return to all enquiries
            </span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-2 border-t border-[#ead8ca] pt-5 text-xs text-muted-foreground dark:border-[#57302b] sm:flex-row">
        <p>Refinix Solutions · Enquiry Management</p>
        <p>All timestamps displayed in Indian Standard Time</p>
      </div>
    </div>
  );
}
