/*
  Warnings:

  - You are about to drop the column `name` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "name",
ADD COLUMN     "username" TEXT;

-- AlterTable
ALTER TABLE "UserProfile" ADD COLUMN     "email" TEXT,
ADD COLUMN     "name" TEXT;
