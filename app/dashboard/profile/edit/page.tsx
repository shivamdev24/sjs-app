import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, UserRound } from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

import ProfileEditForm from "./ProfileEditForm";

export default async function EditProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await prisma.userProfile.findUnique({
    where: {
      userId: user.id,
    },
    select: {
      name: true,
      phone: true,
      city: true,
      state: true,
      country: true,
      postalCode: true,
    },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <Link
            href="/dashboard/profile"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to profile
          </Link>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-900 p-3 text-white">
              <UserRound className="h-6 w-6" />
            </div>

            <div>
              <p className="text-sm font-medium text-slate-500">
                My Account / Profile
              </p>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Edit Profile
              </h1>
            </div>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Keep your personal information up to date so we can provide a better
            experience.
          </p>
        </div>

        <ProfileEditForm
          profile={{
            name: profile?.name ?? "",
            username: user.username ?? "",
            email: user.email,
            phone: profile?.phone ?? "",
            city: profile?.city ?? "",
            state: profile?.state ?? "",
            country: profile?.country ?? "",
            postalCode: profile?.postalCode ?? "",
          }}
        />
      </div>
    </main>
  );
}
