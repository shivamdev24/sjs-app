import { listCategories } from "@/services/Categories";
import ServiceForm from "./service-form";
import Link from "next/link";

export default async function CreateServicePage() {
  const result = await listCategories({
    isActive: true,
    pageSize: 100,
  });

  const categories = result.items
    .filter(
      (category) => category.type === "SERVICE" || category.type === "BOTH",
    )
    .map((category) => ({
      id: category.id,
      name: category.name,
    }));

  return (
    <div className="space-y-6 p-8">
      <div>
        <Link href="/admin/services/" className="bg-white p-2 rounded-md">
          Back to Services
        </Link>
        <h1 className="text-2xl font-bold tracking-tight mt-3">
          Create Service
        </h1>
        <p className="text-sm text-muted-foreground">
          Add a new service to your business.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-lg border p-6">
          <p className="font-medium">No service categories available</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Create an active category with type SERVICE or BOTH before adding a
            service.
          </p>
        </div>
      ) : (
        <ServiceForm categories={categories} />
      )}
    </div>
  );
}
