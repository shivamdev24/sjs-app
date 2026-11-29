
-- Create the new user status enum
CREATE TYPE "UserStatus" AS ENUM (
  'PENDING_VERIFICATION',
  'ACTIVE',
  'SUSPENDED',
  'DELETED'
);

-- Rename the existing column first, so it matches the Prisma schema
ALTER TABLE "User" RENAME COLUMN "roles" TO "role";

-- Replace the Role enum, removing PANDIT
BEGIN;
CREATE TYPE "Role_new" AS ENUM (
  'USER',
  'ADMIN',
  'SUPER_ADMIN',
  'STAFF'
);

ALTER TABLE "User"
  ALTER COLUMN "role" DROP DEFAULT;

ALTER TABLE "User"
  ALTER COLUMN "role" TYPE "Role_new"
  USING ("role"::text::"Role_new");

ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "Role_old";

COMMIT;

-- Add status and indexes
ALTER TABLE "User"
  ADD COLUMN "status" "UserStatus" NOT NULL
  DEFAULT 'PENDING_VERIFICATION';

ALTER TABLE "User"
  ALTER COLUMN "role" SET DEFAULT 'USER';

CREATE INDEX "User_status_idx" ON "User"("status");
CREATE INDEX "User_role_idx" ON "User"("role");
