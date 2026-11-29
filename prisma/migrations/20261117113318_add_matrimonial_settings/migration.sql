/*
  Warnings:

  - You are about to drop the `matrimonial_settings` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "matrimonial_settings";

-- CreateTable
CREATE TABLE "MatrimonialSettings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "profilePurchasePrice" DECIMAL(10,2) NOT NULL DEFAULT 49.00,
    "subscriptionPrice" DECIMAL(10,2) NOT NULL DEFAULT 499.00,
    "subscriptionDurationDays" INTEGER NOT NULL DEFAULT 28,
    "profilePurchasesEnabled" BOOLEAN NOT NULL DEFAULT true,
    "subscriptionsEnabled" BOOLEAN NOT NULL DEFAULT true,
    "currency" TEXT NOT NULL DEFAULT 'INR',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MatrimonialSettings_pkey" PRIMARY KEY ("id")
);
