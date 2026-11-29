import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

const serviceRequestSchema = z.object({
  serviceSlug: z.string().trim().min(1),
  customerName: z.string().trim().min(2).max(100),
  customerEmail: z.string().trim().email().max(254),
  customerPhone: z.string().trim().min(7).max(20),
  preferredDate: z.string().min(1),
  location: z.string().trim().min(2).max(300),
  requirements: z.string().trim().max(2000).optional().default(""),
});

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = serviceRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the booking details.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const preferredDate = new Date(`${data.preferredDate}T00:00:00.000Z`);

    if (Number.isNaN(preferredDate.getTime())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid preferred date." },
        { status: 400 },
      );
    }

    const service = await prisma.service.findUnique({
      where: { slug: data.serviceSlug },
      select: {
        id: true,
        name: true,
        price: true,
        pricingType: true,
        isActive: true,
      },
    });

    if (!service || !service.isActive) {
      return NextResponse.json(
        { success: false, message: "This service is currently unavailable." },
        { status: 404 },
      );
    }

    const user = await getCurrentUser();
    const userId = user?.id ?? null;

    const serviceRequest = await prisma.serviceRequest.create({
      data: {
        userId,
        serviceId: service.id,
        serviceName: service.name,

        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,

        preferredDate,
        location: data.location,
        requirements: data.requirements || null,

        pricingTypeAtBooking: service.pricingType,
        priceAtBooking: service.price,
        currency: "INR",

        status: "PENDING",
      },
      select: {
        id: true,
        serviceName: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your service request has been submitted successfully.",
        data: serviceRequest,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Service request error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your request. Please try again.",
      },
      { status: 500 },
    );
  }
}
