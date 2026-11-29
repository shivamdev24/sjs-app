import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  gender: z.string().trim().max(40).optional().nullable(),

  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid birth date."),

  birthTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid birth time."),

  birthPlace: z.string().trim().min(2).max(160),

  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  timezone: z.number().min(-12).max(14),
});

function isValidDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Kundali details.",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const {
      fullName,
      gender,
      birthDate,
      birthTime,
      birthPlace,
      latitude,
      longitude,
      timezone,
    } = parsed.data;

    if (!isValidDate(birthDate)) {
      return NextResponse.json(
        { success: false, message: "Invalid birth date." },
        { status: 400 },
      );
    }

    // Save only when the request belongs to a logged-in user.
    const user = await getCurrentUser();

    const apiKey = process.env.NAVAMSHA_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message: "Kundali service is not configured.",
        },
        { status: 503 },
      );
    }

    const [year, month, date] = birthDate.split("-").map(Number);
    const [hours, minutes] = birthTime.split(":").map(Number);

    // Generate the Kundali using Navamsha.
    const upstreamResponse = await fetch(
      "https://api.navamsha.in/api/v1/kundali/basic",
      {
        method: "POST",
        headers: {
          "X-API-Key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          year,
          month,
          date,
          hours,
          minutes,
          latitude,
          longitude,
          timezone,
          settings: {
            ayanamsha: "lahiri",
            observation_point: "geocentric",
          },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      },
    );

    if (!upstreamResponse.ok) {
      if (upstreamResponse.status === 429) {
        return NextResponse.json(
          {
            success: false,
            message: "Kundali service limit reached. Please try again later.",
          },
          { status: 503 },
        );
      }

      return NextResponse.json(
        {
          success: false,
          message: "Unable to generate Kundali.",
        },
        { status: 502 },
      );
    }

    const result: unknown = await upstreamResponse.json();

    if (
      !result ||
      typeof result !== "object" ||
      !("output" in result) ||
      !result.output ||
      typeof result.output !== "object" ||
      !("ascendant" in result.output) ||
      !("planets" in result.output)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid response from Kundali service.",
        },
        { status: 502 },
      );
    }

    // Persist only for authenticated users.
    let recordId: string | null = null;

    if (user?.id) {
      const record = await prisma.kundaliRecord.create({
        data: {
          userId: user.id,

          fullName,
          gender: gender || null,
          birthDate: new Date(`${birthDate}T00:00:00.000Z`),
          birthTime,
          birthPlace,

          latitude,
          longitude,
          timezone: String(timezone),

          type: "FREE",
          emailStatus: "NOT_REQUIRED",
          courierStatus: "NOT_REQUIRED",
        },
        select: {
          id: true,
        },
      });

      recordId = record.id;
    }

    return NextResponse.json(
      {
        success: true,
        chart: result.output,
        saved: Boolean(recordId),
        recordId,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      },
    );
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return NextResponse.json(
        {
          success: false,
          message: "Kundali service timed out. Please try again.",
        },
        { status: 504 },
      );
    }

    console.error("Free Kundali API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while generating Kundali.",
      },
      { status: 500 },
    );
  }
}
