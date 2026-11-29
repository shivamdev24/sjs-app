import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Heart,
  LockKeyhole,
  Crown,
  ArrowRight,
  UserRound,
  Plus,
  Sparkles,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/prisma";
import { hasActiveSubscription } from "@/lib/matrimonial/access";
import { getFeed } from "@/lib/matrimonial/feed";

import MatrimonialFeed from "./MatrimonialFeed";

const CREATE_PROFILE_URL = "/dashboard/matrimonial/profile/create";

export default async function MatrimonialPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const [isSubscriber, ownProfile, purchases] = await Promise.all([
    hasActiveSubscription(user.id),

    prisma.matrimonialProfile.findFirst({
      where: { userId: user.id },
      select: {
        id: true,
        status: true,
      },
    }),

    prisma.matrimonialProfilePurchase.findMany({
      where: {
        buyerId: user.id,
        status: "PAID",
        matrimonialProfile: {
          status: "ACTIVE",
          userId: {
            not: user.id,
          },
        },
      },
      select: {
        id: true,
        amount: true,
        paidAt: true,
        matrimonialProfile: {
          select: {
            id: true,
            fullName: true,
            profileImage: true,
            city: true,
            state: true,
            education: true,
            occupation: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    }),
  ]);
  const purchasedProfileIds = purchases.map(
    (purchase) => purchase.matrimonialProfile.id,
  );
  console.log("purchasedProfileIds", purchasedProfileIds);
  const profiles = isSubscriber
    ? await getFeed(user.id)
    : await prisma.matrimonialProfile.findMany({
        where: {
          status: "ACTIVE",
          userId: {
            not: user.id,
          },
        },
        select: {
          id: true,
          fullName: true,
          gender: true,
          dateOfBirth: true,
          religion: true,
          motherTongue: true,
          heightCm: true,
          maritalStatus: true,
          education: true,
          occupation: true,
          city: true,
          state: true,
          country: true,
          profileImage: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

  const serializedProfiles = profiles.map((profile) => ({
    ...profile,
    dateOfBirth: profile.dateOfBirth.toISOString(),
    createdAt: profile.createdAt.toISOString(),
  }));

  return (
    <main className="min-h-screen bg-[#f8f8f8]">
      <div className="mx-auto max-w-[1500px] space-y-7 px-4 py-6 sm:px-6 lg:px-8">
        {/* Top navigation */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <Heart className="h-5 w-5" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900">
                Matrimonial
              </h1>
              <p className="text-xs text-gray-500">
                Discover meaningful connections
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/matrimonial#purchased-profiles"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">My Purchases</span>
            </Link>

            <Link
              href="/dashboard/matrimonial/subscription"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <Crown className="h-4 w-4" />
              Subscription
            </Link>

            <Link
              href={"/dashboard/matrimonial/profile"}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl  px-4 text-sm font-semibold text-black shadow-sm transition border-gray-200 hover:bg-orange-700 hover:text-white"
            >
              View Profile
            </Link>
            <Link
              href={CREATE_PROFILE_URL}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
            >
              <Plus className="h-4 w-4" />
              Create Profile
            </Link>
          </div>
        </section>

        {/* Marketplace hero */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-700 via-orange-600 to-amber-500 px-6 py-9 text-white sm:px-9 sm:py-11">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Find Your Perfect Match
            </div>

            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Discover Profiles.
              <br />
              Start Your Story.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-orange-50 sm:text-base">
              Explore matrimonial profiles, discover compatible matches and take
              the first step towards a meaningful relationship.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={CREATE_PROFILE_URL}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-orange-700 transition hover:bg-orange-50"
              >
                <Plus className="h-4 w-4" />
                Create Your Profile
              </Link>

              <Link
                href="/dashboard/matrimonial/subscription"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Quick information */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            label="Available Profiles"
            value={profiles.length.toString()}
            icon={<Heart className="h-5 w-5" />}
          />

          <StatCard
            label="Purchased Profiles"
            value={purchases.length.toString()}
            icon={<ShoppingBag className="h-5 w-5" />}
          />

          <StatCard
            label="My Profile"
            value={ownProfile ? "Created" : "Not Created"}
            icon={<UserRound className="h-5 w-5" />}
          />

          <StatCard
            label="Membership"
            value={isSubscriber ? "Premium" : "Free"}
            icon={<Crown className="h-5 w-5" />}
          />
        </section>

        {/* Membership status */}
        {isSubscriber ? (
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-green-600" />

              <div>
                <p className="text-sm font-semibold text-green-800">
                  Premium membership active
                </p>
                <p className="text-xs text-green-700">
                  You have full access to all active matrimonial profiles.
                </p>
              </div>
            </div>

            <Link
              href="/dashboard/matrimonial/subscription"
              className="text-sm font-semibold text-green-800 hover:underline"
            >
              Manage subscription
            </Link>
          </div>
        ) : (
          <section className="overflow-hidden rounded-2xl border border-orange-200 bg-white">
            <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <LockKeyhole className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Explore profiles for free
                  </h3>

                  <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500">
                    Browse basic profile information, discover potential matches
                    and subscribe whenever you want access to complete details.
                  </p>
                </div>
              </div>

              <Link
                href="/dashboard/matrimonial/subscription"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 text-sm font-semibold text-white transition hover:bg-orange-700"
              >
                Unlock Full Access
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        )}

        {/* Main marketplace feed */}
        <section id="explore-profiles" className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Explore Matrimonial Profiles
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Discover potential matches and find meaningful connections.
              </p>
            </div>

            <span className="w-fit rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
              {profiles.length} Profiles Available
            </span>
          </div>

          <MatrimonialFeed
            profiles={serializedProfiles}
            isSubscriber={isSubscriber}
            purchasedProfileIds={purchasedProfileIds}
          />
        </section>

        {/* Purchased profiles */}
        <section id="purchased-profiles" className="space-y-5 scroll-mt-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Your Purchased Profiles
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your individually unlocked profiles.
              </p>
            </div>

            <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-700">
              {purchases.length} Profiles
            </span>
          </div>

          {purchases.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {purchases.map((purchase) => {
                const profile = purchase.matrimonialProfile;

                return (
                  <article
                    key={purchase.id}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-48 bg-orange-50">
                      {profile.profileImage ? (
                        <img
                          src={profile.profileImage}
                          alt={profile.fullName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <UserRound className="h-16 w-16 text-orange-200" />
                        </div>
                      )}

                      <span className="absolute left-3 top-3 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                        Unlocked
                      </span>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-gray-900">
                        {profile.fullName}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {[profile.city, profile.state]
                          .filter(Boolean)
                          .join(", ") || "Location not provided"}
                      </p>

                      {profile.education && (
                        <p className="mt-2 truncate text-sm text-gray-500">
                          {profile.education}
                        </p>
                      )}

                      <Link
                        href={`/dashboard/matrimonial/profile/${profile.id}`}
                        className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-orange-200 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
                      >
                        View Purchased Profile
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
              <ShoppingBag className="mx-auto h-9 w-9 text-gray-300" />

              <h3 className="mt-4 font-semibold text-gray-900">
                No purchased profiles yet
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Profiles you unlock individually will appear here.
              </p>
            </div>
          )}
        </section>

        {/* Create profile CTA */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Looking for a life partner?
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Create your matrimonial profile and let others discover you.
            </p>
          </div>

          <Link
            href={CREATE_PROFILE_URL}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            <Plus className="h-4 w-4" />
            {ownProfile ? "Manage My Profile" : "Create My Profile"}
          </Link>
        </section>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs text-gray-500">{label}</p>
        <p className="mt-1 truncate text-lg font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
