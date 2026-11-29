// import { NextResponse } from "next/server";
// import prisma from "@/lib/prisma";

// const KUNDALI_OPTIONS = [
//   "KUNDALI_EMAIL",
//   "KUNDALI_PHYSICAL",
//   "KUNDALI_BOTH",
// ] as const;

// export async function GET() {
//   try {
//     const services = await prisma.service.findMany({
//       where: {
//         slug: {
//           in: [...KUNDALI_OPTIONS],
//         },
//         isActive: true,
//         category: {
//           is: {
//             slug: "kundali",
//             type: "SERVICE",
//             isActive: true,
//           },
//         },
//       },
//       select: {
//         id: true,
//         name: true,
//         slug: true,
//         description: true,
//         price: true,
//       },
//       orderBy: {
//         createdAt: "asc",
//       },
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         options: services.map((service) => ({
//           id: service.id,
//           name: service.name,
//           slug: service.slug,
//           description: service.description,
//           price: service.price.toNumber(),
//           currency: "INR",
//         })),
//       },
//       {
//         headers: {
//           "Cache-Control": "no-store, no-cache, must-revalidate",
//         },
//       },
//     );
//   } catch (error) {
//     console.error("Kundali pricing API error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to load Kundali pricing.",
//       },
//       { status: 500 },
//     );
//   }
// }

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

const KUNDALI_OPTIONS = [
  "KUNDALI_EMAIL",
  "KUNDALI_PHYSICAL",
  "KUNDALI_BOTH",
] as const;

export async function GET() {
  try {
    // First retrieve all Kundali services, including inactive ones,
    // to avoid hiding database configuration problems.
    const services = await prisma.service.findMany({
      where: {
        slug: {
          in: [...KUNDALI_OPTIONS],
        },
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        price: true,
        isActive: true,
        category: {
          select: {
            slug: true,
            type: true,
            isActive: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    const activeServices = services.filter(
      (service) =>
        service.isActive &&
        service.category?.slug === "kundali" &&
        service.category.type === "SERVICE" &&
        service.category.isActive,
    );

    console.log("Kundali pricing diagnostic:", {
      totalFound: services.length,
      activeFound: activeServices.length,
      services: services.map((service) => ({
        slug: service.slug,
        serviceActive: service.isActive,
        category: service.category,
      })),
    });

    return NextResponse.json(
      {
        success: true,
        options: activeServices.map((service) => ({
          id: service.id,
          name: service.name,
          slug: service.slug,
          description: service.description,
          price: service.price.toNumber(),
          currency: "INR",
        })),
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      },
    );
  } catch (error) {
    console.error("Kundali pricing API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load Kundali pricing.",
      },
      { status: 500 },
    );
  }
}
