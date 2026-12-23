import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  Heart,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "My Matrimonial Profiles",
  description: "View and manage all your matrimonial profiles.",
};

function getAge(dateOfBirth: Date) {
  const today = new Date();
  let age = today.getFullYear() - dateOfBirth.getFullYear();

  if (
    today.getMonth() < dateOfBirth.getMonth() ||
    (today.getMonth() === dateOfBirth.getMonth() &&
      today.getDate() < dateOfBirth.getDate())
  ) {
    age--;
  }

  return age;
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ACTIVE: "border-green-200 bg-green-50 text-green-700",
    DRAFT: "border-yellow-200 bg-yellow-50 text-yellow-700",
    HIDDEN: "border-gray-200 bg-gray-50 text-gray-600",
    BLOCKED: "border-red-200 bg-red-50 text-red-700",
  };

  const labels: Record<string, string> = {
    ACTIVE: "Published",
    DRAFT: "Draft",
    HIDDEN: "Hidden",
    BLOCKED: "Blocked",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        styles[status] || styles.HIDDEN
      }`}
    >
      {status === "ACTIVE" ? (
        <CheckCircle2 className="size-3.5" />
      ) : (
        <Clock className="size-3.5" />
      )}
      {labels[status] || status}
    </span>
  );
}

export default async function MyMatrimonialProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const profiles = await prisma.matrimonialProfile.findMany({
    where: {
      userId: user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-muted/30 pb-16">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/dashboard/matrimonial"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Matrimonial
          </Link>

          <Link
            href="/dashboard/matrimonial/profile/create"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            <Plus className="size-4" />
            Create New Profile
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-primary">My Account</p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              My Matrimonial Profiles
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Manage all your matrimonial profiles from one place.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3">
            <UserRound className="size-5 text-primary" />

            <div>
              <p className="text-xl font-bold leading-none">
                {profiles.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Total profiles
              </p>
            </div>
          </div>
        </div>

        {/* Empty state */}
        {profiles.length === 0 ? (
          <section className="rounded-3xl border border-dashed bg-card px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UserRound className="size-8" />
            </div>

            <h2 className="mt-5 text-xl font-bold">
              No matrimonial profiles yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Create your first matrimonial profile to get started. You can
              create and manage multiple profiles from this page.
            </p>

            <Link
              href="/dashboard/matrimonial/profile/create"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Create Your First Profile
              <ArrowRight className="size-4" />
            </Link>
          </section>
        ) : (
          <>
            {/* Profile cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {profiles.map((profile) => {
                const age = getAge(profile.dateOfBirth);

                const location = [profile.city, profile.state, profile.country]
                  .filter(Boolean)
                  .join(", ");

                return (
                  <article
                    key={profile.id}
                    className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                  >
                    {/* Image */}
                    <div className="relative h-auto overflow-hidden bg-muted">
                      {profile.profileImage ? (
                        <img
                          src={profile.profileImage}
                          alt={profile.fullName}
                          className="size-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center">
                          <UserRound className="size-20 text-muted-foreground/30" />
                        </div>
                      )}

                      <div className="absolute left-3 top-3">
                        <StatusBadge status={profile.status} />
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-white">
                        <h2 className="text-xl font-bold">
                          {profile.fullName}
                        </h2>

                        <p className="mt-1 text-sm text-white/90">
                          {profile.gender} · {age} years old
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 p-5">
                      {/* Details */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <MapPin className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {location || "Location not provided"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <GraduationCap className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {profile.education || "Education not provided"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <BriefcaseBusiness className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {profile.occupation || "Occupation not provided"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <Heart className="size-4 shrink-0 text-primary" />
                          <span className="truncate">
                            {profile.maritalStatus ||
                              "Marital status not provided"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t pt-4">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays className="size-3.5" />
                          {formatDate(profile.createdAt)}
                        </div>

                        <span className="text-xs font-medium text-muted-foreground">
                          {profile.status === "ACTIVE"
                            ? "Visible in marketplace"
                            : "Not published"}
                        </span>
                      </div>

                      <Link
                        href={`/dashboard/matrimonial/profile/${profile.id}`}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                      >
                        View Profile
                        <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Add another profile */}
            <section className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-dashed bg-card p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold">Want to add another profile?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Create another matrimonial profile without affecting your
                  existing profiles.
                </p>
              </div>

              <Link
                href="/dashboard/matrimonial/profile/create"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                <Plus className="size-4" />
                Add New Profile
              </Link>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
