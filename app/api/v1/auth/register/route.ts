import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import {
  createSession,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/auth/session";
import { enforceRateLimit } from "@/lib/auth/rate-limit";
import { registerSchema } from "@/lib/validation/auth";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    const limit = await enforceRateLimit(`register:${ip}`, 5, 60 * 15);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many attempts. Try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfter) },
        },
      );
    }

    const body: unknown = await request.json();
    const parsed = registerSchema.safeParse(body);
    console.log("Received registration data:", body);
    console.log("Parsed registration data:", parsed);
    if (!parsed.success)
      return NextResponse.json(
        { error: "Invalid registration details" },
        { status: 400 },
      );

    const existing = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true },
    });
    if (existing)
      return NextResponse.json(
        {
          error:
            "Unable to register with those details Already Register with this email",
        },
        { status: 409 },
      );

    const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
    const passwordHash = await bcrypt.hash(
      parsed.data.password,
      Math.min(14, Math.max(10, rounds)),
    );
    const user = await prisma.user.create({
      data: {
        username: parsed.data.name,
        email: parsed.data.email,
        passwordHash,
        role: "USER",
        isActive: true,
        emailVerified: "2026-12-13 15:43:42.524+00" as unknown as Date,
      },
      select: { id: true, email: true, role: true, createdAt: true },
    });
    const token = await createSession(user.id);
    const response = NextResponse.json({ user }, { status: 201 });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return response;
  } catch (error) {
    // Prisma unique constraint can race with the pre-check above.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "Unable to register with those details" },
        { status: 409 },
      );
    }
    console.error("Registration failed");
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
