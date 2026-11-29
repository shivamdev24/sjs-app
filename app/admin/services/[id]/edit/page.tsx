import { notFound } from "next/navigation";

import { getServiceById } from "@/services/Service";
import { listCategories } from "@/services/Categories";

import EditServiceForm from "./edit-service-form";
import Link from "next/link";

interface EditServicePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditServicePage({
  params,
}: EditServicePageProps) {
  const { id } = await params;

  const [service, categoryResult] = await Promise.all([
    getServiceById(id),
    listCategories({
      isActive: true,
      pageSize: 100,
    }),
  ]);

  if (!service) {
    notFound();
  }

  const categories = categoryResult.items
    .filter(
      (category) => category.type === "SERVICE" || category.type === "BOTH",
    )
    .map((category) => ({
      id: category.id,
      name: category.name,
    }));

  // Include the current category even if it is now inactive.
  const currentCategoryExists = categories.some(
    (category) => category.id === service.categoryId,
  );

  if (!currentCategoryExists && service.category) {
    categories.push({
      id: service.category.id,
      name: service.category.name,
    });
  }

  return (
    <div className="space-y-6 p-8">
      <div>
        <Link href="/admin/services/" className="bg-white p-2 rounded-md">
          Back to Services
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">Edit Service</h1>
        <p className="text-sm text-muted-foreground">
          Update service details, pricing, and availability.
        </p>
      </div>

      <EditServiceForm
        categories={categories}
        service={{
          id: service.id,
          name: service.name,
          slug: service.slug,
          description: service.description ?? "",
          image: service.image ?? "",
          price: Number(service.price),
          pricingType: service.pricingType,
          duration: service.duration,
          categoryId: service.categoryId,
          isActive: service.isActive,
          isFeatured: service.isFeatured,
        }}
      />
    </div>
  );
}
