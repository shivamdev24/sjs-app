import { cacheLife, cacheTag } from "next/cache";
import { listServices } from "@/services/Service";

export type CatalogService = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  price: number;
  pricingType: "FIXED" | "STARTING_FROM";
  duration: number | null;
  categoryId: string;
  categoryName: string;
  isFeatured: boolean;
  type: string;
};

export async function listPoojaKathaServices(): Promise<CatalogService[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("services");

  const { items } = await listServices({
    isActive: true,
    pageSize: 100,
  });

  return items.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    image: row.image,
    price: Number(row.price),
    pricingType: row.pricingType,
    duration: row.duration,
    categoryId: row.categoryId,
    categoryName: row.category.name,
    isFeatured: row.isFeatured,
    type: row.category.type,
  }));
}
