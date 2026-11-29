"use server";

import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { MatrimonialProfileStatus } from "@/generated/prisma/client";

const VALID_STATUSES: MatrimonialProfileStatus[] = [
  "DRAFT",
  "ACTIVE",
  "HIDDEN",
  "BLOCKED",
];

export async function updateMatrimonialStatus(formData: FormData) {
  const staff = await requireMatrimonialStaff();

  const profileId = String(formData.get("profileId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (
    !profileId ||
    !VALID_STATUSES.includes(status as MatrimonialProfileStatus)
  ) {
    throw new Error("Invalid profile or status.");
  }

  await prisma.matrimonialProfile.update({
    where: { id: profileId },
    data: {
      status: status as MatrimonialProfileStatus,
    },
  });

  // Refresh the list and profile detail.
  revalidatePath("/admin/matrimonial/matrimonial-profiles");
  revalidatePath(`/admin/matrimonial/matrimonial-profiles/${profileId}`);

  // Keep the authenticated staff member on the detail page.
  redirect(`/admin/matrimonial/matrimonial-profiles/${profileId}`);
}
