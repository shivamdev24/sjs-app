/*
  Warnings:

  - You are about to drop the column `description` on the `ServiceRequest` table. All the data in the column will be lost.
  - Added the required column `customerEmail` to the `ServiceRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerName` to the `ServiceRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerPhone` to the `ServiceRequest` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ServiceRequest" DROP CONSTRAINT "ServiceRequest_userId_fkey";

-- AlterTable
ALTER TABLE "ServiceRequest" DROP COLUMN "description",
ADD COLUMN     "customerEmail" TEXT NOT NULL,
ADD COLUMN     "customerName" TEXT NOT NULL,
ADD COLUMN     "customerPhone" TEXT NOT NULL,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "pricingTypeAtBooking" "ServicePricingType" NOT NULL DEFAULT 'STARTING_FROM',
ADD COLUMN     "requirements" TEXT,
ALTER COLUMN "userId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "ServiceRequest_customerEmail_idx" ON "ServiceRequest"("customerEmail");

-- CreateIndex
CREATE INDEX "ServiceRequest_customerPhone_idx" ON "ServiceRequest"("customerPhone");

-- CreateIndex
CREATE INDEX "ServiceRequest_createdAt_idx" ON "ServiceRequest"("createdAt");

-- AddForeignKey
ALTER TABLE "ServiceRequest" ADD CONSTRAINT "ServiceRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
