import Link from "next/link";
import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import { getStatusLabel, getWhatsAppUrl } from "@/lib/whatsapp-requests";
import { LeadStatusSelect, DeleteLeadButton } from "./lead-controls";
import { Icon, MessageCircle } from "lucide-react";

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
    <main className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">WhatsApp Leads</h1>
          <p className="text-sm text-muted-foreground">
            Manage and track website enquiries.
          </p>
        </div>

        <Link
          href="/contact"
          target="_blank"
          className="rounded-md border px-4 py-2 text-sm"
        >
          View Website Form
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat title="Total Leads" value={total} />
        <Stat title="New" value={pending} />
        <Stat title="Contacted" value={contacted} />
        <Stat title="Converted" value={converted} />
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[950px] bg-white text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Phone Number</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Service</th>
              <th className="p-3 text-left">Message</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Received</th>
              <th className="p-3 text-left">Actions</th>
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
                <tr key={lead.id} className="border-t  align-top">
                  <td className="p-3">
                    <p className="font-medium">{name}</p>
                  </td>
                  <td className="p-3">
                    <p className="text-muted-foreground">
                      {phone || "No phone"}
                    </p>
                  </td>
                  <td className="p-3">
                    <p className="text-muted-foreground">{email}</p>
                  </td>

                  <td className="p-3">{lead.requestType}</td>

                  <td className="max-w-xs whitespace-pre-wrap p-3">
                    {lead.message || "—"}
                  </td>

                  <td className="p-3">
                    <div className="space-y-1">
                      <LeadStatusSelect id={lead.id} status={lead.status} />
                    </div>
                  </td>

                  <td className="whitespace-nowrap p-3 flex gap-2 items-center">
                    <p>{lead.createdAt.toLocaleDateString("en-IN")}</p>
                    <p className="text-xs text-muted-foreground">
                      {lead.createdAt.toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </td>

                  <td className="p-3">
                    <div className="flex flex-wrap gap-3">
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-green-600"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      )}

                      <DeleteLeadButton id={lead.id} />
                    </div>

                    {lead.adminNotes && (
                      <p className="mt-2 max-w-xs text-xs text-muted-foreground">
                        Notes: {lead.adminNotes}
                      </p>
                    )}

                    {lead.followUpAt && (
                      <p className="mt-1 text-xs">
                        Follow-up: {lead.followUpAt.toLocaleDateString("en-IN")}
                      </p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {leads.length === 0 && (
          <p className="p-8 text-center text-muted-foreground">
            No enquiries yet.
          </p>
        )}
      </div>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-lg border p-4 bg-white">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
