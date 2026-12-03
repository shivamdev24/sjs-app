-- AlterTable
ALTER TABLE "ContactMessage" ADD COLUMN     "requestType" TEXT,
ALTER COLUMN "email" DROP NOT NULL;

-- AlterTable
ALTER TABLE "WhatsAppRequest" ADD COLUMN     "subject" TEXT;
