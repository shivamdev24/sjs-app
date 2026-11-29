import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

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
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Matrimonial Settings
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage matrimonial pricing, subscriptions and access.
        </p>
      </div>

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
