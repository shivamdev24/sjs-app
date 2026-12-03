// import { notFound, redirect } from "next/navigation";
// import { revalidatePath } from "next/cache";

// import { getCurrentUser } from "@/lib/auth/session";
// import prisma from "@/lib/prisma";

// import { SettingsForm, type SettingsActionState } from "./settings-form";

// export const metadata = {
//   title: "Matrimonial Settings",
// };

// const SETTINGS_PATH = "/admin/matrimonial-profiles/settings";
// const ADMIN_ROLES = ["ADMIN", "SUPER_ADMIN"];

// async function saveMatrimonialSettings(
//   _prevState: SettingsActionState,
//   formData: FormData,
// ): Promise<SettingsActionState> {
//   "use server";

//   try {
//     const user = await getCurrentUser();

//     if (!user || !ADMIN_ROLES.includes(user.role)) {
//       return {
//         success: false,
//         message: "Unauthorized access.",
//       };
//     }

//     const profilePurchasePrice = Number(formData.get("profilePurchasePrice"));

//     const subscriptionPrice = Number(formData.get("subscriptionPrice"));

//     const subscriptionDurationDays = Number(
//       formData.get("subscriptionDurationDays"),
//     );

//     const profilePurchasesEnabled =
//       formData.get("profilePurchasesEnabled") === "on";

//     const subscriptionsEnabled = formData.get("subscriptionsEnabled") === "on";

//     if (
//       !Number.isFinite(profilePurchasePrice) ||
//       profilePurchasePrice < 0 ||
//       !Number.isFinite(subscriptionPrice) ||
//       subscriptionPrice < 0 ||
//       !Number.isInteger(subscriptionDurationDays) ||
//       subscriptionDurationDays < 1
//     ) {
//       return {
//         success: false,
//         message: "Please enter valid pricing and subscription duration.",
//       };
//     }

//     await prisma.matrimonialSettings.upsert({
//       where: {
//         id: "default",
//       },
//       create: {
//         id: "default",
//         profilePurchasePrice,
//         subscriptionPrice,
//         subscriptionDurationDays,
//         profilePurchasesEnabled,
//         subscriptionsEnabled,
//         currency: "INR",
//       },
//       update: {
//         profilePurchasePrice,
//         subscriptionPrice,
//         subscriptionDurationDays,
//         profilePurchasesEnabled,
//         subscriptionsEnabled,
//       },
//     });

//     revalidatePath(SETTINGS_PATH);
//     revalidatePath("/dashboard/matrimonial");

//     return {
//       success: true,
//       message: "Matrimonial settings saved successfully!",
//     };
//   } catch (error) {
//     console.error("Save matrimonial settings error:", error);

//     return {
//       success: false,
//       message: "Unable to save settings. Please try again.",
//     };
//   }
// }

// export default async function MatrimonialSettingsPage() {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/login");
//   }

//   if (!ADMIN_ROLES.includes(user.role)) {
//     notFound();
//   }

//   const settings = await prisma.matrimonialSettings.upsert({
//     where: {
//       id: "default",
//     },
//     create: {
//       id: "default",
//     },
//     update: {},
//   });

//   return (
//     <div className="flex flex-col gap-6 p-4 md:p-6">
//       <div>
//         <h1 className="text-2xl font-semibold tracking-tight">
//           Matrimonial Settings
//         </h1>

//         <p className="mt-1 text-sm text-muted-foreground">
//           Manage matrimonial pricing, subscriptions and access.
//         </p>
//       </div>

//       <SettingsForm
//         action={saveMatrimonialSettings}
//         settings={{
//           profilePurchasePrice: settings.profilePurchasePrice.toString(),
//           subscriptionPrice: settings.subscriptionPrice.toString(),
//           subscriptionDurationDays: settings.subscriptionDurationDays,
//           profilePurchasesEnabled: settings.profilePurchasesEnabled,
//           subscriptionsEnabled: settings.subscriptionsEnabled,
//         }}
//       />
//     </div>
//   );
// }

import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  ArrowLeft,
  Heart,
  Settings2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

import { SettingsForm, type SettingsActionState } from "./settings-form";

export const metadata = {
  title: "Matrimonial Settings",
};

const SETTINGS_PATH = "/admin/matrimonial-profiles/settings";
const ADMIN_ROLES = ["ADMIN", "SUPER_ADMIN"];

async function saveMatrimonialSettings(
  _prevState: SettingsActionState,
  formData: FormData,
): Promise<SettingsActionState> {
  "use server";

  try {
    const user = await getCurrentUser();

    if (!user || !ADMIN_ROLES.includes(user.role)) {
      return {
        success: false,
        message: "Unauthorized access.",
      };
    }

    const profilePurchasePrice = Number(formData.get("profilePurchasePrice"));

    const subscriptionPrice = Number(formData.get("subscriptionPrice"));

    const subscriptionDurationDays = Number(
      formData.get("subscriptionDurationDays"),
    );

    const profilePurchasesEnabled =
      formData.get("profilePurchasesEnabled") === "on";

    const subscriptionsEnabled = formData.get("subscriptionsEnabled") === "on";

    if (
      !Number.isFinite(profilePurchasePrice) ||
      profilePurchasePrice < 0 ||
      !Number.isFinite(subscriptionPrice) ||
      subscriptionPrice < 0 ||
      !Number.isInteger(subscriptionDurationDays) ||
      subscriptionDurationDays < 1
    ) {
      return {
        success: false,
        message: "Please enter valid pricing and subscription duration.",
      };
    }

    await prisma.matrimonialSettings.upsert({
      where: {
        id: "default",
      },
      create: {
        id: "default",
        profilePurchasePrice,
        subscriptionPrice,
        subscriptionDurationDays,
        profilePurchasesEnabled,
        subscriptionsEnabled,
        currency: "INR",
      },
      update: {
        profilePurchasePrice,
        subscriptionPrice,
        subscriptionDurationDays,
        profilePurchasesEnabled,
        subscriptionsEnabled,
      },
    });

    revalidatePath(SETTINGS_PATH);
    revalidatePath("/dashboard/matrimonial");

    return {
      success: true,
      message: "Matrimonial settings saved successfully!",
    };
  } catch (error) {
    console.error("Save matrimonial settings error:", error);

    return {
      success: false,
      message: "Unable to save settings. Please try again.",
    };
  }
}

export default async function MatrimonialSettingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (!ADMIN_ROLES.includes(user.role)) {
    notFound();
  }

  const settings = await prisma.matrimonialSettings.upsert({
    where: {
      id: "default",
    },
    create: {
      id: "default",
    },
    update: {},
  });

  return (
    <div className="min-h-screen space-y-7 bg-[#f7f2e8] p-4 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#fff4df] md:p-7">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5c1717] via-[#811d1d] to-[#a80707] p-6 text-white shadow-lg shadow-[#5c201d]/10 md:p-8">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 right-32 h-56 w-56 rounded-full bg-[#e9a83b]/10 blur-2xl" />

        <div className="relative z-10">
          <Link
            href="/admin/matrimonial"
            className="mb-6 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Matrimonial
          </Link>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full border border-[#f5c76b]/30 bg-[#f5c76b]/15 p-2">
                  <Settings2 className="h-4 w-4 text-[#f5c76b]" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5d28c]">
                  Platform Configuration
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Matrimonial Settings
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
                Configure profile unlocking prices, subscription plans, and
                access controls for your matrimonial platform.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="rounded-lg bg-[#f5c76b]/20 p-2">
                <Heart className="h-5 w-5 text-[#f5c76b]" />
              </div>
              <div>
                <p className="text-sm font-semibold">Matrimonial Module</p>
                <p className="text-xs text-white/65">
                  Pricing & access control
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intro cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-xl border border-[#e8d8b9] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="rounded-xl bg-[#a80707]/10 p-3 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold">Flexible Pricing</p>
            <p className="mt-1 text-xs text-[#856b5e] dark:text-[#c7a99b]">
              Manage individual and subscription prices.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-[#e8d8b9] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
          <div className="rounded-xl bg-[#c89222]/15 p-3 text-[#a87512] dark:text-[#f2b84b]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold">Access Management</p>
            <p className="mt-1 text-xs text-[#856b5e] dark:text-[#c7a99b]">
              Control purchases and subscription availability.
            </p>
          </div>
        </div>
      </div>

      {/* Settings Form */}
      <SettingsForm
        action={saveMatrimonialSettings}
        settings={{
          profilePurchasePrice: settings.profilePurchasePrice.toString(),
          subscriptionPrice: settings.subscriptionPrice.toString(),
          subscriptionDurationDays: settings.subscriptionDurationDays,
          profilePurchasesEnabled: settings.profilePurchasesEnabled,
          subscriptionsEnabled: settings.subscriptionsEnabled,
        }}
      />
    </div>
  );
}
