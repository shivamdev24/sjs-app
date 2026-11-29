import prisma from "@/lib/prisma";
import { hasActiveSubscription } from "./access";

/**
 * Returns active matrimonial profiles to active subscribers.
 * Subscribers receive all available profile fields.
 */
export async function getFeed(userId: string) {
  const isSubscriber = await hasActiveSubscription(userId);

  if (!isSubscriber) {
    return [];
  }

  return prisma.matrimonialProfile.findMany({
    where: {
      status: "ACTIVE",
      userId: {
        not: userId,
      },
    },
    select: {
      id: true,
      userId: true,

      fullName: true,
      gender: true,
      dateOfBirth: true,

      religion: true,
      caste: true,
      motherTongue: true,

      heightCm: true,
      maritalStatus: true,

      education: true,
      occupation: true,
      annualIncome: true,

      city: true,
      state: true,
      country: true,

      aboutMe: true,
      partnerPreferences: true,
      profileImage: true,

      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}
