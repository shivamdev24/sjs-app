// import { NextResponse } from "next/server";
// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";

// export async function GET() {
//   try {
//     const currentUser = await getCurrentUser();

//     if (!currentUser) {
//       return NextResponse.json(
//         { success: false, message: "Please sign in to view saved addresses." },
//         { status: 401 },
//       );
//     }

//     const profile = await prisma.userProfile.findUnique({
//       where: { userId: currentUser.id },
//       include: {
//         address: {
//           orderBy: { updatedAt: "desc" },
//         },
//       },
//     });

//     if (!profile) {
//       return NextResponse.json({
//         success: true,
//         profile: null,
//         addresses: [],
//       });
//     }

//     return NextResponse.json({
//       success: true,
//       profile: {
//         name: profile.name,
//         email: profile.email,
//         phone: profile.phone,
//       },
//       addresses: profile.address.map((address) => ({
//         id: address.id,
//         type: address.type,
//         line1: address.line1,
//         line2: address.line2,
//         city: address.city,
//         state: address.state,
//         country: address.country,
//         postalCode: address.postalCode,
//       })),
//     });
//   } catch (error) {
//     console.error("Checkout address fetch error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to load saved addresses." },
//       { status: 500 },
//     );
//   }
// }

import { connection, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";

export async function GET() {
  // Runs before the try block and before any cookie read. It marks the route
  // as request-time work, so Next.js doesn't try to prerender it.
  await connection();

  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Please sign in to view saved addresses." },
        { status: 401 },
      );
    }

    const profile = await prisma.userProfile.findUnique({
      where: { userId: currentUser.id },
      include: {
        address: {
          orderBy: { updatedAt: "desc" },
        },
      },
    });

    if (!profile) {
      return NextResponse.json({
        success: true,
        profile: null,
        addresses: [],
      });
    }

    return NextResponse.json({
      success: true,
      profile: {
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
      },
      addresses: profile.address.map((address) => ({
        id: address.id,
        type: address.type,
        line1: address.line1,
        line2: address.line2,
        city: address.city,
        state: address.state,
        country: address.country,
        postalCode: address.postalCode,
      })),
    });
  } catch (error) {
    console.error("Checkout address fetch error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load saved addresses." },
      { status: 500 },
    );
  }
}
