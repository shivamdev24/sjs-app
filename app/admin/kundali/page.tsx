import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";
import prisma from "@/lib/prisma";

import { saveKundaliPrice } from "@/actions/kundali/actions";

const OPTIONS = [
  {
    slug: "KUNDALI_EMAIL",
    title: "Kundali PDF by Email",
    description: "Digital Kundali PDF delivered by email.",
  },
  {
    slug: "KUNDALI_PHYSICAL",
    title: "Printed Kundali",
    description: "Printed Kundali delivered to the customer's address.",
  },
  {
    slug: "KUNDALI_BOTH",
    title: "PDF + Printed Kundali",
    description: "Digital PDF and printed Kundali.",
  },
] as const;

export default async function KundaliAdminPage() {
  await requireMatrimonialStaff();

  const services = await prisma.service.findMany({
    where: {
      category: {
        slug: "kundali",
      },
    },
  });

  const serviceMap = new Map(
    services.map((service) => [service.slug, service]),
  );

  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-2xl font-bold">Kundali Management</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Configure fixed prices for Kundali delivery options.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {OPTIONS.map((option) => {
          const service = serviceMap.get(option.slug);

          return (
            <div
              key={option.slug}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold">{option.title}</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                {option.description}
              </p>

              <div className="my-5">
                <p className="text-sm text-muted-foreground">Current price</p>

                <p className="text-2xl font-bold">
                  {service
                    ? `₹${Number(service.price).toFixed(2)}`
                    : "Not configured"}
                </p>
              </div>

              <form action={saveKundaliPrice} className="space-y-4">
                <input type="hidden" name="slug" value={option.slug} />

                <div>
                  <label
                    htmlFor={`price-${option.slug}`}
                    className="mb-2 block text-sm font-medium"
                  >
                    Price (INR)
                  </label>

                  <input
                    id={`price-${option.slug}`}
                    type="number"
                    name="price"
                    min="0.01"
                    step="0.01"
                    required
                    defaultValue={service?.price.toString() ?? ""}
                    placeholder="Enter price"
                    className="w-full rounded-lg border bg-background px-3 py-2"
                  />
                </div>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="isActive"
                    defaultChecked={service?.isActive ?? true}
                  />
                  Enable this option for customers
                </label>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90"
                >
                  Save Price
                </button>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
