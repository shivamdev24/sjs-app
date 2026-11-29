import Link from "next/link";
import { notFound } from "next/navigation";

import prisma from "@/lib/prisma";
import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";

import { Button } from "@/components/ui/button";
import BannerForm from "@/components/banner/banner-form";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditBannerPage({ params }: Props) {
  await requireBannerAdmin();

  const { id } = await params;

  const banner = await prisma.banner.findUnique({
    where: { id },
  });

  if (!banner) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button variant="outline">
        <Link href="/admin/banners">Back to Banners</Link>
      </Button>

      <BannerForm banner={banner} />
    </div>
  );
}
