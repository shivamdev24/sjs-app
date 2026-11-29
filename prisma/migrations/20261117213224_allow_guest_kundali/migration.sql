-- AlterEnum
ALTER TYPE "PaymentPurpose" ADD VALUE 'KUNDALI';

-- DropForeignKey
ALTER TABLE "KundaliRecord" DROP CONSTRAINT "KundaliRecord_userId_fkey";

-- AlterTable
ALTER TABLE "KundaliRecord" ALTER COLUMN "userId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "KundaliRecord" ADD CONSTRAINT "KundaliRecord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
