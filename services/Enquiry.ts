import prisma from "@/lib/prisma";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type EnquiryType = "CONTACT" | "WHATSAPP" | "SERVICE";

export type EnquiryStatus =
  | "NEW"
  | "READ"
  | "REPLIED"
  | "RESOLVED"
  | "SPAM"
  | "PENDING"
  | "CONTACTED"
  | "INTERESTED"
  | "FOLLOW_UP"
  | "CONVERTED"
  | "LOST"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type EnquiryFilter = {
  type?: EnquiryType | "ALL";
  status?: EnquiryStatus | "ALL";
  search?: string;
  dateFrom?: Date;
  dateTo?: Date;
  page?: number;
  pageSize?: number;
};

export type Enquiry = {
  id: string;
  type: EnquiryType;
  name: string;
  email: string | null;
  phone: string | null;
  subject: string;
  message: string | null;
  status: EnquiryStatus;
  source: string;
  createdAt: Date;
  updatedAt: Date;
  adminNotes: string | null;

  serviceId?: string | null;
  preferredDate?: Date | null;
  preferredTime?: string | null;
  location?: string | null;
  requestType?: string | null;
  followUpAt?: Date | null;
  contactedAt?: Date | null;
};

export type EnquiryStats = {
  total: number;
  new: number;
  pending: number;
  resolved: number;
};

export type EnquiryResult = {
  enquiries: Enquiry[];
  stats: EnquiryStats;
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

const CONTACT_STATUSES = [
  "NEW",
  "READ",
  "REPLIED",
  "RESOLVED",
  "SPAM",
] as const;

const WHATSAPP_STATUSES = [
  "PENDING",
  "CONTACTED",
  "INTERESTED",
  "FOLLOW_UP",
  "CONVERTED",
  "LOST",
] as const;

const SERVICE_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
] as const;

/* -------------------------------------------------------------------------- */
/* Filter Helpers                                                             */
/* -------------------------------------------------------------------------- */

function normalizeSearch(search?: string) {
  return search?.trim() || undefined;
}

function getDateFilter(dateFrom?: Date, dateTo?: Date) {
  if (!dateFrom && !dateTo) return undefined;

  return {
    ...(dateFrom ? { gte: dateFrom } : {}),
    ...(dateTo ? { lte: dateTo } : {}),
  };
}

function isValidStatus(status: string, allowed: readonly string[]) {
  return allowed.includes(status);
}

function getCommonFilters(filter: EnquiryFilter) {
  const search = normalizeSearch(filter.search);
  const dateFilter = getDateFilter(filter.dateFrom, filter.dateTo);

  return { search, dateFilter };
}

/* -------------------------------------------------------------------------- */
/* Where Builders                                                             */
/* -------------------------------------------------------------------------- */

function getContactWhere(filter: EnquiryFilter, includeStatus = true) {
  const { search, dateFilter } = getCommonFilters(filter);

  const status =
    includeStatus &&
    filter.status &&
    filter.status !== "ALL" &&
    isValidStatus(filter.status, CONTACT_STATUSES)
      ? filter.status
      : undefined;

  return {
    ...(status ? { status: status as (typeof CONTACT_STATUSES)[number] } : {}),
    ...(dateFilter ? { createdAt: dateFilter } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { email: { contains: search, mode: "insensitive" as const } },
            { phone: { contains: search, mode: "insensitive" as const } },
            { subject: { contains: search, mode: "insensitive" as const } },
            { message: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };
}

function getWhatsAppWhere(filter: EnquiryFilter, includeStatus = true) {
  const { search, dateFilter } = getCommonFilters(filter);

  const status =
    includeStatus &&
    filter.status &&
    filter.status !== "ALL" &&
    isValidStatus(filter.status, WHATSAPP_STATUSES)
      ? filter.status
      : undefined;

  return {
    ...(status ? { status: status as (typeof WHATSAPP_STATUSES)[number] } : {}),
    ...(dateFilter ? { createdAt: dateFilter } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { email: { contains: search, mode: "insensitive" as const } },
            { phone: { contains: search, mode: "insensitive" as const } },
            {
              requestType: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
            { message: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };
}

function getServiceWhere(filter: EnquiryFilter, includeStatus = true) {
  const { search, dateFilter } = getCommonFilters(filter);

  const status =
    includeStatus &&
    filter.status &&
    filter.status !== "ALL" &&
    isValidStatus(filter.status, SERVICE_STATUSES)
      ? filter.status
      : undefined;

  return {
    ...(status ? { status: status as (typeof SERVICE_STATUSES)[number] } : {}),
    ...(dateFilter ? { createdAt: dateFilter } : {}),
    ...(search
      ? {
          OR: [
            {
              customerName: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
            {
              customerEmail: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
            {
              customerPhone: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
            {
              serviceName: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
            {
              requirements: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
          ],
        }
      : {}),
  };
}

/* -------------------------------------------------------------------------- */
/* Contact Messages                                                           */
/* -------------------------------------------------------------------------- */

async function getContactEnquiries(filter: EnquiryFilter, take: number) {
  if (
    filter.status &&
    filter.status !== "ALL" &&
    !isValidStatus(filter.status, CONTACT_STATUSES)
  ) {
    return { enquiries: [] as Enquiry[], total: 0 };
  }

  const where = getContactWhere(filter);

  const [records, total] = await Promise.all([
    prisma.contactMessage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take,
    }),
    prisma.contactMessage.count({ where }),
  ]);

  return {
    total,
    enquiries: records.map(
      (record): Enquiry => ({
        id: record.id,
        type: "CONTACT",
        name: record.name,
        email: record.email,
        phone: record.phone,
        subject: record.subject || "Contact Enquiry",
        message: record.message,
        status: record.status,
        source: record.source,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        adminNotes: record.adminNotes,
      }),
    ),
  };
}

/* -------------------------------------------------------------------------- */
/* WhatsApp Requests                                                          */
/* -------------------------------------------------------------------------- */

async function getWhatsAppEnquiries(filter: EnquiryFilter, take: number) {
  if (
    filter.status &&
    filter.status !== "ALL" &&
    !isValidStatus(filter.status, WHATSAPP_STATUSES)
  ) {
    return { enquiries: [] as Enquiry[], total: 0 };
  }

  const where = getWhatsAppWhere(filter);

  const [records, total] = await Promise.all([
    prisma.whatsAppRequest.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take,
    }),
    prisma.whatsAppRequest.count({ where }),
  ]);

  return {
    total,
    enquiries: records.map(
      (record): Enquiry => ({
        id: record.id,
        type: "WHATSAPP",
        name: record.name || "Unknown",
        email: record.email,
        phone: record.phone,
        subject: record.requestType,
        message: record.message,
        status: record.status,
        source: record.source,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        adminNotes: record.adminNotes,
        followUpAt: record.followUpAt,
        contactedAt: record.contactedAt,
        requestType: record.requestType,
      }),
    ),
  };
}

/* -------------------------------------------------------------------------- */
/* Service Requests                                                           */
/* -------------------------------------------------------------------------- */

async function getServiceEnquiries(filter: EnquiryFilter, take: number) {
  if (
    filter.status &&
    filter.status !== "ALL" &&
    !isValidStatus(filter.status, SERVICE_STATUSES)
  ) {
    return { enquiries: [] as Enquiry[], total: 0 };
  }

  const where = getServiceWhere(filter);

  const [records, total] = await Promise.all([
    prisma.serviceRequest.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take,
    }),
    prisma.serviceRequest.count({ where }),
  ]);

  return {
    total,
    enquiries: records.map(
      (record): Enquiry => ({
        id: record.id,
        type: "SERVICE",
        name: record.customerName,
        email: record.customerEmail,
        phone: record.customerPhone,
        subject: record.serviceName,
        message: record.requirements,
        status: record.status,
        source: "SERVICE_BOOKING",
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        adminNotes: record.adminNotes,
        serviceId: record.serviceId,
        preferredDate: record.preferredDate,
        preferredTime: record.preferredTime,
        location: record.location,
      }),
    ),
  };
}

/* -------------------------------------------------------------------------- */
/* Accurate Statistics                                                       */
/* -------------------------------------------------------------------------- */

async function getEnquiryStats(filter: EnquiryFilter): Promise<EnquiryStats> {
  // Stats intentionally ignore the selected status filter.
  // Search and date filters are retained.

  const contactWhere = getContactWhere(filter, false);
  const whatsappWhere = getWhatsAppWhere(filter, false);
  const serviceWhere = getServiceWhere(filter, false);

  const [
    totalContact,
    totalWhatsApp,
    totalService,

    newContact,
    newWhatsApp,
    newService,

    pendingWhatsApp,
    pendingService,

    resolvedContact,
    resolvedWhatsApp,
    resolvedService,
  ] = await Promise.all([
    prisma.contactMessage.count({ where: contactWhere }),
    prisma.whatsAppRequest.count({ where: whatsappWhere }),
    prisma.serviceRequest.count({ where: serviceWhere }),

    prisma.contactMessage.count({
      where: { ...contactWhere, status: "NEW" },
    }),
    prisma.whatsAppRequest.count({
      where: { ...whatsappWhere, status: "PENDING" },
    }),
    prisma.serviceRequest.count({
      where: { ...serviceWhere, status: "PENDING" },
    }),

    prisma.whatsAppRequest.count({
      where: { ...whatsappWhere, status: "FOLLOW_UP" },
    }),
    prisma.serviceRequest.count({
      where: { ...serviceWhere, status: "IN_PROGRESS" },
    }),

    prisma.contactMessage.count({
      where: { ...contactWhere, status: "RESOLVED" },
    }),
    prisma.whatsAppRequest.count({
      where: {
        ...whatsappWhere,
        status: { in: ["CONVERTED", "LOST"] },
      },
    }),
    prisma.serviceRequest.count({
      where: { ...serviceWhere, status: "COMPLETED" },
    }),
  ]);

  return {
    total: totalContact + totalWhatsApp + totalService,

    new: newContact + newWhatsApp + newService,

    pending: pendingWhatsApp + pendingService,

    resolved: resolvedContact + resolvedWhatsApp + resolvedService,
  };
}

/* -------------------------------------------------------------------------- */
/* Main Enquiry Service                                                       */
/* -------------------------------------------------------------------------- */

export async function getEnquiries(
  filters: EnquiryFilter = {},
): Promise<EnquiryResult> {
  const page = Math.max(1, Math.floor(filters.page ?? 1));
  const pageSize = Math.min(
    100,
    Math.max(1, Math.floor(filters.pageSize ?? 20)),
  );

  const type = filters.type ?? "ALL";

  // Fetch enough records from each source to correctly calculate
  // the requested page after globally sorting all three sources.
  const take = page * pageSize;

  const [contact, whatsapp, service, stats] = await Promise.all([
    type === "ALL" || type === "CONTACT"
      ? getContactEnquiries(filters, take)
      : Promise.resolve({ enquiries: [] as Enquiry[], total: 0 }),

    type === "ALL" || type === "WHATSAPP"
      ? getWhatsAppEnquiries(filters, take)
      : Promise.resolve({ enquiries: [] as Enquiry[], total: 0 }),

    type === "ALL" || type === "SERVICE"
      ? getServiceEnquiries(filters, take)
      : Promise.resolve({ enquiries: [] as Enquiry[], total: 0 }),

    getEnquiryStats({
      ...filters,
      type: "ALL",
      status: "ALL",
    }),
  ]);

  const allEnquiries = [
    ...contact.enquiries,
    ...whatsapp.enquiries,
    ...service.enquiries,
  ].sort((a, b) => {
    const dateDifference = b.createdAt.getTime() - a.createdAt.getTime();

    // Deterministic ordering when two enquiries share a timestamp.
    return dateDifference || a.id.localeCompare(b.id);
  });

  const total = contact.total + whatsapp.total + service.total;
  const start = (page - 1) * pageSize;

  const enquiries = allEnquiries.slice(start, start + pageSize);
  const totalPages = Math.ceil(total / pageSize);

  return {
    enquiries,
    stats,
    pagination: {
      page,
      pageSize,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}
