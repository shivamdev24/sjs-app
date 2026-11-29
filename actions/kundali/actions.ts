// "use server";

// import { revalidatePath } from "next/cache";

// import prisma from "@/lib/prisma";
// import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

// const KUNDALI_OPTIONS = {
//   KUNDALI_EMAIL: {
//     name: "Kundali PDF by Email",
//     description: "Digital Kundali PDF delivered by email.",
//   },
//   KUNDALI_PHYSICAL: {
//     name: "Printed Kundali",
//     description: "Printed Kundali delivered to the customer's address.",
//   },
//   KUNDALI_BOTH: {
//     name: "Kundali PDF + Printed Copy",
//     description: "Digital PDF and printed Kundali.",
//   },
// } as const;

// type KundaliOptionSlug = keyof typeof KUNDALI_OPTIONS;

// export async function saveKundaliPrice(formData: FormData): Promise<void> {
//   await requireMatrimonialStaff();

//   const slug = String(formData.get("slug") ?? "");
//   const price = String(formData.get("price") ?? "").trim();
//   const isActive = formData.get("isActive") === "on";

//   if (!(slug in KUNDALI_OPTIONS)) {
//     throw new Error("Invalid Kundali pricing option.");
//   }

//   if (!/^\d+(\.\d{1,2})?$/.test(price) || Number(price) <= 0) {
//     throw new Error("Enter a valid price greater than zero.");
//   }

//   const option = KUNDALI_OPTIONS[slug as KundaliOptionSlug];

//   const category = await prisma.category.upsert({
//     where: {
//       slug: "kundali",
//     },
//     create: {
//       name: "Kundali",
//       slug: "kundali",
//       type: "SERVICE",
//       isActive: true,
//     },
//     update: {
//       name: "Kundali",
//       type: "SERVICE",
//       isActive: true,
//     },
//   });

//   await prisma.service.upsert({
//     where: {
//       slug,
//     },
//     create: {
//       name: option.name,
//       slug,
//       description: option.description,
//       price,
//       categoryId: category.id,
//       isActive,
//     },
//     update: {
//       name: option.name,
//       description: option.description,
//       price,
//       categoryId: category.id,
//       isActive,
//     },
//   });

//   revalidatePath("/admin/kundali");
//   revalidatePath("/kundali");
// }

"use server";

import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

const KUNDALI_OPTIONS = {
  KUNDALI_EMAIL: {
    name: "Kundali PDF by Email",
    description: "Digital Kundali PDF delivered by email.",
  },
  KUNDALI_PHYSICAL: {
    name: "Printed Kundali",
    description: "Printed Kundali delivered to the customer's address.",
  },
  KUNDALI_BOTH: {
    name: "Kundali PDF + Printed Copy",
    description: "Digital PDF and printed Kundali.",
  },
} as const;

type KundaliOptionSlug = keyof typeof KUNDALI_OPTIONS;

export async function saveKundaliPrice(formData: FormData): Promise<void> {
  await requireMatrimonialStaff();

  const slug = String(formData.get("slug") ?? "").trim();
  const price = String(formData.get("price") ?? "").trim();
  const isActive = formData.get("isActive") === "on";

  if (!Object.prototype.hasOwnProperty.call(KUNDALI_OPTIONS, slug)) {
    throw new Error("Invalid Kundali pricing option.");
  }

  if (!/^\d+(\.\d{1,2})?$/.test(price) || Number(price) <= 0) {
    throw new Error("Enter a valid price greater than zero.");
  }

  const option = KUNDALI_OPTIONS[slug as KundaliOptionSlug];

  await prisma.$transaction(async (tx) => {
    const category = await tx.category.upsert({
      where: {
        slug: "kundali",
      },
      create: {
        name: "Kundali",
        slug: "kundali",
        type: "SERVICE",
        isActive: true,
      },
      update: {
        name: "Kundali",
        type: "SERVICE",
        isActive: true,
      },
    });

    await tx.service.upsert({
      where: {
        slug: slug,
      },
      create: {
        name: option.name,
        slug,
        description: option.description,
        price,
        categoryId: category.id,
        isActive,
      },
      update: {
        name: option.name,
        description: option.description,
        price,
        categoryId: category.id,
        isActive,
      },
    });
  });

  revalidatePath("/admin/kundali");
  revalidatePath("/kundali");
  revalidatePath("/api/v1/kundali/pricing");
}
