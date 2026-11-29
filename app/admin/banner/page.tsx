import Link from "next/link";
import Image from "next/image";

import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import BannerActions from "./banner-actions";

export default async function BannersPage() {
  await requireBannerAdmin();

  const banners = await prisma.banner.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="space-y-6 p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Banner Management</h1>

          <p className="text-muted-foreground">
            Manage your website homepage banners.
          </p>
        </div>

        <Button>
          <Link href="/admin/banner/create">Create Banner</Link>
        </Button>
      </div>

      {banners.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No banners found.</p>

            <Button className="mt-4">
              <Link href="/admin/banner/create">Create your first banner</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {banners.map((banner) => (
            <Card key={banner.id} className="overflow-hidden">
              <div className="relative aspect-[16/7]">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="line-clamp-2">{banner.title}</CardTitle>

                  <Badge variant={banner.isActive ? "default" : "secondary"}>
                    {banner.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground">
                  Sort order: {banner.sortOrder}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
                {banner.description && (
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {banner.description}
                  </p>
                )}

                <BannerActions id={banner.id} isActive={banner.isActive} />

                <Button variant="outline" className="w-full">
                  <Link href={`/admin/banners/${banner.id}/edit`}>
                    Edit Banner
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
