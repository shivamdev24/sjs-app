-- CreateEnum
CREATE TYPE "ServicePricingType" AS ENUM ('FIXED', 'STARTING_FROM');

-- AlterTable
ALTER TABLE "Service" ADD COLUMN     "pricingType" "ServicePricingType" NOT NULL DEFAULT 'STARTING_FROM';
