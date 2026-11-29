import Link from "next/link";

import { requireBannerAdmin } from "@/lib/auth/require-banner-admin";
import { Button } from "@/components/ui/button";

import BannerForm from "@/components/banner/banner-form";

export default async function CreateBannerPage() {
  await requireBannerAdmin();

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6 gap-3">
      <Link href="/admin/banners">Back to Banners</Link>

      <div className="w-full">
        <BannerForm />
      </div>
    </div>
  );
}
