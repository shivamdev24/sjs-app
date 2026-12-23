import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import {
  createSession,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/auth/session";
import { enforceRateLimit } from "@/lib/auth/rate-limit";
import { loginSchema } from "@/lib/validation/auth";
import { getDashboardPath } from "@/lib/auth/role-redirect";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    const limit = await enforceRateLimit(`login:${ip}`, 10, 60 * 15);
    if (!limit.allowed)
      return NextResponse.json(
        { error: "Too many attempts. Try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfter) },
        },
      );

    const parsed = loginSchema.safeParse(await request.json());
    if (!parsed.success)
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 400 },
      );

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });
    // Keep the response the same for unknown users and wrong passwords.
    const validPassword = user
      ? await bcrypt.compare(parsed.data.password, user.passwordHash)
      : false;
    // Same response for an unknown email and a wrong password.
    if (!user || !validPassword) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Only reveal account state after the password is confirmed.
    if (!user.isActive) {
      return NextResponse.json(
        { error: "This account is not active." },
        { status: 403 },
      );
    }

    if (!user.emailVerified) {
      return NextResponse.json(
        {
          error: "Please verify your email before logging in.",
          code: "EMAIL_NOT_VERIFIED",
        },
        { status: 403 },
      );
    }

    const token = await createSession(user.id);
    const dashboardPath = getDashboardPath(user.role);
    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        emailVerifiedAt: user.emailVerified,
      },
      redirectTo: dashboardPath,
    });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return response;
  } catch {
    console.error("Login failed");
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
