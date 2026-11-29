/*
  Warnings:

  - The `status` column on the `WhatsAppRequest` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "WRStatus" AS ENUM ('PENDING', 'CONTACTED', 'INTERESTED', 'FOLLOW_UP', 'CONVERTED', 'LOST');

-- DropIndex
DROP INDEX "WhatsAppRequest_status_idx";

-- AlterTable
ALTER TABLE "WhatsAppRequest" ADD COLUMN     "contactedAt" TIMESTAMP(3),
ADD COLUMN     "email" TEXT,
ADD COLUMN     "followUpAt" TIMESTAMP(3),
ADD COLUMN     "name" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'WEBSITE',
ALTER COLUMN "userId" DROP NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "WRStatus" NOT NULL DEFAULT 'PENDING';

-- CreateIndex
CREATE INDEX "WhatsAppRequest_status_createdAt_idx" ON "WhatsAppRequest"("status", "createdAt");

-- CreateIndex
CREATE INDEX "WhatsAppRequest_phone_idx" ON "WhatsAppRequest"("phone");
