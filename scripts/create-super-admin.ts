import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

async function main() {
  const email = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SUPER_ADMIN_PASSWORD;
  const username = process.env.SUPER_ADMIN_NAME?.trim() || "Shivam";

  if (!email || !password) {
    throw new Error(
      "SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD must be set in .env",
    );
  }

  if (password.length < 12) {
    throw new Error("Password must be at least 12 characters long.");
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error(`User ${email} already exists.`);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      username,
      email,
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
      emailVerified: new Date(),

      profile: {
        create: {
          name: username,
          email,
        },
      },
    },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      isActive: true,
    },
  });

  console.log("Super Admin created successfully:");
  console.table(user);
}

main()
  .catch((error) => {
    console.error("Failed to create Super Admin:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
