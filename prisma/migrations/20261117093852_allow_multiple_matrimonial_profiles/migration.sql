/*
  Warnings:

  - You are about to drop the column `deliveryChannel` on the `KundaliRecord` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[orderId]` on the table `KundaliRecord` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "KundaliDeliveryMethod" AS ENUM ('EMAIL', 'PHYSICAL', 'BOTH');

-- CreateEnum
CREATE TYPE "KundaliPreparationStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED');

-- CreateEnum
CREATE TYPE "KundaliEmailStatus" AS ENUM ('NOT_REQUIRED', 'PENDING', 'SENT', 'FAILED');

-- CreateEnum
CREATE TYPE "KundaliCourierStatus" AS ENUM ('NOT_REQUIRED', 'PENDING', 'SHIPPED', 'DELIVERED');

-- AlterEnum
ALTER TYPE "KundaliType" ADD VALUE 'PAID_BOTH';

-- DropForeignKey
ALTER TABLE "KundaliRecord" DROP CONSTRAINT "KundaliRecord_userId_fkey";

-- DropForeignKey
ALTER TABLE "MatrimonialProfile" DROP CONSTRAINT "MatrimonialProfile_userId_fkey";

-- DropIndex
DROP INDEX "MatrimonialProfile_userId_key";

-- AlterTable
ALTER TABLE "KundaliRecord" DROP COLUMN "deliveryChannel",
ADD COLUMN     "adminNotes" TEXT,
ADD COLUMN     "assignedPanditId" TEXT,
ADD COLUMN     "courierStatus" "KundaliCourierStatus" NOT NULL DEFAULT 'NOT_REQUIRED',
ADD COLUMN     "deliveredAt" TIMESTAMP(3),
ADD COLUMN     "deliveryMethod" "KundaliDeliveryMethod" NOT NULL DEFAULT 'EMAIL',
ADD COLUMN     "emailError" TEXT,
ADD COLUMN     "emailStatus" "KundaliEmailStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "gender" TEXT,
ADD COLUMN     "orderId" TEXT,
ADD COLUMN     "pdfUploadedAt" TIMESTAMP(3),
ADD COLUMN     "preparationStatus" "KundaliPreparationStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "trackingUrl" TEXT,
ALTER COLUMN "type" SET DEFAULT 'PAID_PDF';

-- AlterTable
ALTER TABLE "MatrimonialProfile" ADD COLUMN     "userProfileId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "KundaliRecord_orderId_key" ON "KundaliRecord"("orderId");

-- CreateIndex
CREATE INDEX "KundaliRecord_assignedPanditId_idx" ON "KundaliRecord"("assignedPanditId");

-- CreateIndex
CREATE INDEX "KundaliRecord_preparationStatus_idx" ON "KundaliRecord"("preparationStatus");

-- CreateIndex
CREATE INDEX "KundaliRecord_paymentStatus_idx" ON "KundaliRecord"("paymentStatus");

-- CreateIndex
CREATE INDEX "KundaliRecord_createdAt_idx" ON "KundaliRecord"("createdAt");

-- CreateIndex
CREATE INDEX "MatrimonialProfile_userId_idx" ON "MatrimonialProfile"("userId");

-- CreateIndex
CREATE INDEX "UserProfile_userId_idx" ON "UserProfile"("userId");

-- CreateIndex
CREATE INDEX "UserProfile_city_idx" ON "UserProfile"("city");

-- AddForeignKey
ALTER TABLE "KundaliRecord" ADD CONSTRAINT "KundaliRecord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KundaliRecord" ADD CONSTRAINT "KundaliRecord_assignedPanditId_fkey" FOREIGN KEY ("assignedPanditId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KundaliRecord" ADD CONSTRAINT "KundaliRecord_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatrimonialProfile" ADD CONSTRAINT "MatrimonialProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatrimonialProfile" ADD CONSTRAINT "MatrimonialProfile_userProfileId_fkey" FOREIGN KEY ("userProfileId") REFERENCES "UserProfile"("id") ON DELETE SET NULL ON UPDATE CASCADE;
