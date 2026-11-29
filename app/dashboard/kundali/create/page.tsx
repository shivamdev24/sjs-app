import { notFound, redirect } from "next/navigation";

import KundaliCheckout from "./KundaliCheckout";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Buy Kundali | Sanskar Jyotish Sagar",
  description: "Order your personalized Vedic Kundali.",
};

type PageProps = {
  searchParams: Promise<{
    recordId?: string;
  }>;
};

export default async function BuyKundaliPage({ searchParams }: PageProps) {
  const { recordId } = await searchParams;

  // Normal checkout: allow the existing guest checkout flow.
  if (!recordId) {
    return <KundaliCheckout />;
  }

  // Reusing an existing record requires authentication.
  const user = await getCurrentUser();

  if (!user) {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(
        `/dashboard/kundali/create?recordId=${recordId}`,
      )}`,
    );
  }

  const record = await prisma.kundaliRecord.findFirst({
    where: {
      id: recordId,
      userId: user.id,
    },
    select: {
      fullName: true,
      gender: true,
      birthDate: true,
      birthTime: true,
      birthPlace: true,
      deliveryEmail: true,
      deliveryPhone: true,
    },
  });

  if (!record) {
    notFound();
  }

  const birthDate = [
    record.birthDate.getFullYear(),
    String(record.birthDate.getMonth() + 1).padStart(2, "0"),
    String(record.birthDate.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <KundaliCheckout
      initialDetails={{
        fullName: record.fullName,
        gender: record.gender ?? "",
        birthDate,
        birthTime: record.birthTime,
        birthPlace: record.birthPlace,
        deliveryEmail: record.deliveryEmail ?? "",
        deliveryPhone: record.deliveryPhone ?? "",
      }}
    />
  );
}
