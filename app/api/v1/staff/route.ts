// import { NextRequest, NextResponse } from "next/server";

// import prisma from "@/lib/prisma";
// import { getCurrentUser } from "@/lib/auth/session";
// import { Role } from "@/generated/prisma/client";
// import { decryptStaffPassword } from "@/lib/security/staff-password";

// export async function GET(request: NextRequest) {
//   try {
//     const actor = await getCurrentUser();

//     if (
//       !actor ||
//       !actor.isActive ||
//       (actor.role !== Role.ADMIN && actor.role !== Role.SUPER_ADMIN)
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 403 },
//       );
//     }

//     const searchParams = request.nextUrl.searchParams;

//     const search = searchParams.get("search")?.trim() ?? "";

//     const page = Math.max(1, Number(searchParams.get("page") ?? 1));

//     const pageSize = Math.min(
//       100,
//       Math.max(1, Number(searchParams.get("pageSize") ?? 10)),
//     );

//     const roleFilter = searchParams.get("role");
//     const activeFilter = searchParams.get("active");

//     const roles =
//       actor.role === Role.SUPER_ADMIN ? [Role.STAFF, Role.ADMIN] : [Role.STAFF];

//     const where = {
//       role: {
//         in: roles,
//         ...(roleFilter === "STAFF" && {
//           equals: Role.STAFF,
//         }),
//         ...(roleFilter === "ADMIN" &&
//           actor.role === Role.SUPER_ADMIN && {
//             equals: Role.ADMIN,
//           }),
//       },

//       ...(activeFilter === "true" && { isActive: true }),
//       ...(activeFilter === "false" && { isActive: false }),

//       ...(search && {
//         OR: [
//           {
//             username: {
//               contains: search,
//               mode: "insensitive" as const,
//             },
//           },
//           {
//             email: {
//               contains: search,
//               mode: "insensitive" as const,
//             },
//           },
//         ],
//       }),
//     };

//     const [staff, total] = await prisma.$transaction([
//       prisma.user.findMany({
//         where,
//         select: {
//           id: true,
//           username: true,
//           email: true,
//           role: true,
//           isActive: true,
//           emailVerified: true,
//           mustChangePassword: true,
//           passwordEncrypted: true,
//           image: true,
//           createdAt: true,
//           updatedAt: true,
//           profile: { select: { phone: true } },
//         },
//         orderBy: { createdAt: "desc" },
//         skip: (page - 1) * pageSize,
//         take: pageSize,
//       }),
//       prisma.user.count({ where }),
//     ]);

//     // console.log("Fetched staff members:", staff);

//     // let decryptFailed = 0;

//     // const staffWithPasswords = staff.map((member) => {
//     //   const { passwordEncrypted, ...staffDetails } = member;

//     //   let password: string | null = null;

//     //   if (passwordEncrypted) {
//     //     try {
//     //       password = decryptStaffPassword(passwordEncrypted) || null;
//     //     } catch (error) {
//     //       decryptFailed += 1;
//     //       console.error(
//     //         `Unable to decrypt password for staff ${member.id}`,
//     //         error,
//     //       );
//     //     }
//     //   }

//     //   return { ...staffDetails, password };
//     // });

//     // // Counts only, never the passwords themselves
//     // console.log("[STAFF API] decryption summary:", {
//     //   fetched: staff.length,
//     //   withStoredPassword: staff.filter((member) => member.passwordEncrypted)
//     //     .length,
//     //   decryptFailed,
//     // });

//     return NextResponse.json({
//       success: true,
//       data: staff,
//       pagination: {
//         page,
//         pageSize,
//         total,
//         totalPages: Math.ceil(total / pageSize),
//       },
//     });
//   } catch (error) {
//     console.error("[STAFF API GET ERROR]", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Failed to fetch staff",
//         error:
//           process.env.NODE_ENV === "development"
//             ? error instanceof Error
//               ? error.message
//               : String(error)
//             : undefined,
//       },
//       { status: 500 },
//     );
//   }
// }

import { connection, NextRequest, NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import { Role } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
  await connection();

  try {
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

    const searchParams = request.nextUrl.searchParams;

    const search = searchParams.get("search")?.trim() ?? "";

    const page = Math.max(1, Number(searchParams.get("page") ?? 1));

    const pageSize = Math.min(
      100,
      Math.max(1, Number(searchParams.get("pageSize") ?? 10)),
    );

    const roleFilter = searchParams.get("role");
    const activeFilter = searchParams.get("active");

    const roles =
      actor.role === Role.SUPER_ADMIN ? [Role.STAFF, Role.ADMIN] : [Role.STAFF];

    const where = {
      role: {
        in: roles,
        ...(roleFilter === "STAFF" && {
          equals: Role.STAFF,
        }),
        ...(roleFilter === "ADMIN" &&
          actor.role === Role.SUPER_ADMIN && {
            equals: Role.ADMIN,
          }),
      },

      ...(activeFilter === "true" && { isActive: true }),
      ...(activeFilter === "false" && { isActive: false }),

      ...(search && {
        OR: [
          {
            username: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            email: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
        ],
      }),
    };

    const [staff, total] = await prisma.$transaction([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          isActive: true,
          emailVerified: true,
          mustChangePassword: true,
          image: true,
          createdAt: true,
          updatedAt: true,
          profile: {
            select: {
              phone: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),

      prisma.user.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: staff,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("[STAFF API GET ERROR]", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch staff",
        error:
          process.env.NODE_ENV === "development"
            ? error instanceof Error
              ? error.message
              : String(error)
            : undefined,
      },
      { status: 500 },
    );
  }
}
