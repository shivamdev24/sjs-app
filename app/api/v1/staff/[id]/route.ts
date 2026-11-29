import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { Role } from "@/generated/prisma/client";

interface Props {
  params: Promise<{ id: string }>;
}

export async function GET(_: Request, { params }: Props) {
  const actor = await getCurrentUser();

  if (
    !actor ||
    !actor.isActive ||
    (actor.role !== Role.ADMIN && actor.role !== Role.SUPER_ADMIN)
  ) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 403 },
    );
  }

  const { id } = await params;

  const staff = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      isActive: true,
      emailVerified: true,
      image: true,
      mustChangePassword: true,
      createdAt: true,
      updatedAt: true,
      profile: { select: { phone: true } },
    },
  });

  if (!staff) {
    return NextResponse.json(
      { success: false, message: "Staff account not found." },
      { status: 404 },
    );
  }

  if (
    staff.role === Role.SUPER_ADMIN ||
    (actor.role === Role.ADMIN && staff.role !== Role.STAFF)
  ) {
    return NextResponse.json(
      { success: false, message: "Forbidden" },
      { status: 403 },
    );
  }

  return NextResponse.json({
    success: true,
    data: staff,
  });
}
