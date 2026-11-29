import prisma from "@/lib/prisma";

/**
 * Checks whether the user has an active paid subscription.
 *
 * CANCELLED subscriptions retain access until expiresAt.
 */
export async function hasActiveSubscription(userId: string): Promise<boolean> {
  const subscription = await prisma.matrimonialSubscription.findFirst({
    where: {
      userId,
      paymentStatus: "PAID",
      status: {
        in: ["ACTIVE", "CANCELLED"],
      },
      expiresAt: {
        gt: new Date(),
      },
    },
    select: {
      id: true,
    },
  });

  return Boolean(subscription);
}

/**
 * Checks whether the user purchased this specific profile.
 */
export async function hasPurchasedProfile(
  userId: string,
  profileId: string,
): Promise<boolean> {
  const purchase = await prisma.matrimonialProfilePurchase.findFirst({
    where: {
      buyerId: userId,
      matrimonialProfileId: profileId,
      status: "PAID",
    },
    select: {
      id: true,
    },
  });

  return Boolean(purchase);
}

/**
 * Checks whether the user can view a particular full profile.
 *
 * Access is granted through:
 * 1. Active paid subscription
 * 2. Individual paid profile purchase
 */
export async function canViewFull(
  userId: string,
  profileId: string,
): Promise<boolean> {
  if (await hasActiveSubscription(userId)) {
    return true;
  }

  return hasPurchasedProfile(userId, profileId);
}
