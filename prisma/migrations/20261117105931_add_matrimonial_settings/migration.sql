-- CreateTable
CREATE TABLE "matrimonial_settings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "profilePurchasePrice" DECIMAL(10,2) NOT NULL DEFAULT 49.00,
    "subscriptionPrice" DECIMAL(10,2) NOT NULL DEFAULT 499.00,
    "subscriptionDurationDays" INTEGER NOT NULL DEFAULT 30,
    "profilePurchasesEnabled" BOOLEAN NOT NULL DEFAULT true,
    "subscriptionsEnabled" BOOLEAN NOT NULL DEFAULT true,
    "currency" TEXT NOT NULL DEFAULT 'INR',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "matrimonial_settings_pkey" PRIMARY KEY ("id")
);
