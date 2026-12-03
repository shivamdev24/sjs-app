// import Link from "next/link";
// import prisma from "@/lib/prisma";
// import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

// const PROFILE_STATUSES = ["DRAFT", "ACTIVE", "HIDDEN", "BLOCKED"] as const;
// type ProfileStatus = (typeof PROFILE_STATUSES)[number];

// function isProfileStatus(value: string | undefined): value is ProfileStatus {
//   return PROFILE_STATUSES.includes(value as ProfileStatus);
// }

// interface Props {
//   searchParams: Promise<{
//     search?: string;
//     status?: string;
//   }>;
// }

// export default async function MatrimonialProfilesPage({ searchParams }: Props) {
//   await requireMatrimonialStaff();

//   const params = await searchParams;
//   const search = params.search?.trim() ?? "";
//   const status = isProfileStatus(params.status) ? params.status : undefined;

//   const [profiles, total, active, blocked, hidden] = await Promise.all([
//     prisma.matrimonialProfile.findMany({
//       where: {
//         ...(status ? { status } : {}),
//         ...(search
//           ? {
//               OR: [
//                 { fullName: { contains: search, mode: "insensitive" } },
//                 { city: { contains: search, mode: "insensitive" } },
//                 { state: { contains: search, mode: "insensitive" } },
//                 {
//                   user: {
//                     email: { contains: search, mode: "insensitive" },
//                   },
//                 },
//                 {
//                   user: {
//                     username: { contains: search, mode: "insensitive" },
//                   },
//                 },
//               ],
//             }
//           : {}),
//       },
//       select: {
//         id: true,
//         fullName: true,
//         gender: true,
//         maritalStatus: true,
//         city: true,
//         state: true,
//         country: true,
//         status: true,
//         createdAt: true,
//         user: {
//           select: {
//             email: true,
//             username: true,
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc",
//       },
//     }),

//     prisma.matrimonialProfile.count(),
//     prisma.matrimonialProfile.count({ where: { status: "ACTIVE" } }),
//     prisma.matrimonialProfile.count({ where: { status: "BLOCKED" } }),
//     prisma.matrimonialProfile.count({ where: { status: "HIDDEN" } }),
//   ]);

//   return (
//     <main className="space-y-6 p-6">
//       <div>
//         <h1 className="text-2xl font-bold">Matrimonial Profiles</h1>
//         <p className="text-muted-foreground">
//           Manage users and their matrimonial profiles.
//         </p>
//       </div>

//       <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//         <Stat label="Total Profiles" value={total} />
//         <Stat label="Active" value={active} />
//         <Stat label="Blocked" value={blocked} />
//         <Stat label="Hidden" value={hidden} />
//       </div>

//       <form className="flex flex-wrap gap-3">
//         <input
//           name="search"
//           defaultValue={search}
//           placeholder="Search name, email, username, city..."
//           className="min-w-64 flex-1 rounded-md border px-3 py-2"
//         />

//         <select
//           name="status"
//           defaultValue={status ?? ""}
//           className="rounded-md border px-3 py-2"
//         >
//           <option value="">All statuses</option>
//           <option value="DRAFT">Draft</option>
//           <option value="ACTIVE">Active</option>
//           <option value="HIDDEN">Hidden</option>
//           <option value="BLOCKED">Blocked</option>
//         </select>

//         <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
//           Search
//         </button>
//       </form>

//       <div className="overflow-x-auto rounded-lg border">
//         <table className="w-full min-w-[900px] text-sm">
//           <thead className="bg-muted/50">
//             <tr>
//               <th className="p-3 text-left">Profile</th>
//               <th className="p-3 text-left">Account</th>
//               <th className="p-3 text-left">Location</th>
//               <th className="p-3 text-left">Status</th>
//               <th className="p-3 text-left">Created</th>
//               <th className="p-3 text-left">Actions</th>
//             </tr>
//           </thead>

//           <tbody className="bg-white">
//             {profiles.map((profile) => (
//               <tr key={profile.id} className="border-t">
//                 <td className="p-3">
//                   <p className="font-medium">{profile.fullName}</p>
//                   <p className="text-muted-foreground">
//                     {profile.gender} ·{" "}
//                     {profile.maritalStatus ?? "Not specified"}
//                   </p>
//                 </td>

//                 <td className="p-3">
//                   <p>{profile.user.email}</p>
//                   <p className="text-muted-foreground">
//                     @{profile.user.username ?? "no-username"}
//                   </p>
//                 </td>

//                 <td className="p-3">
//                   {[profile.city, profile.state, profile.country]
//                     .filter(Boolean)
//                     .join(", ") || "Not specified"}
//                 </td>

//                 <td className="p-3">
//                   <span className="rounded-md border px-2 py-1">
//                     {profile.status}
//                   </span>
//                 </td>

//                 <td className="p-3">
//                   {profile.createdAt.toLocaleDateString("en-IN")}
//                 </td>

//                 <td className="p-3">
//                   <Link
//                     href={`/admin/matrimonial/matrimonial-profiles/${profile.id}`}
//                     className="font-medium text-primary"
//                   >
//                     View Profile
//                   </Link>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {profiles.length === 0 && (
//           <p className="p-8 text-center text-muted-foreground">
//             No matrimonial profiles found.
//           </p>
//         )}
//       </div>
//     </main>
//   );
// }

// function Stat({ label, value }: { label: string; value: number }) {
//   return (
//     <div className="rounded-lg border p-4">
//       <p className="text-sm text-muted-foreground">{label}</p>
//       <p className="text-2xl font-bold">{value}</p>
//     </div>
//   );
// }

import Link from "next/link";
import {
  ArrowDownUp,
  ArrowRight,
  Ban,
  CalendarDays,
  CheckCircle2,
  Eye,
  EyeOff,
  Filter,
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  Users,
  UserRound,
  X,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const PROFILE_STATUSES = ["DRAFT", "ACTIVE", "HIDDEN", "BLOCKED"] as const;

type ProfileStatus = (typeof PROFILE_STATUSES)[number];

function isProfileStatus(value: string | undefined): value is ProfileStatus {
  return PROFILE_STATUSES.includes(value as ProfileStatus);
}

interface Props {
  searchParams: Promise<{
    search?: string;
    status?: string;
  }>;
}

const statusConfig: Record<
  ProfileStatus,
  { label: string; className: string; dot: string }
> = {
  ACTIVE: {
    label: "Active",
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  DRAFT: {
    label: "Draft",
    className:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  HIDDEN: {
    label: "Hidden",
    className:
      "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-500",
  },
  BLOCKED: {
    label: "Blocked",
    className:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400",
    dot: "bg-red-500",
  },
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

export default async function MatrimonialProfilesPage({ searchParams }: Props) {
  await requireMatrimonialStaff();

  const params = await searchParams;
  const search = params.search?.trim() ?? "";
  const status = isProfileStatus(params.status) ? params.status : undefined;

  const [profiles, total, active, blocked, hidden, drafts] = await Promise.all([
    prisma.matrimonialProfile.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(search
          ? {
              OR: [
                { fullName: { contains: search, mode: "insensitive" } },
                { city: { contains: search, mode: "insensitive" } },
                { state: { contains: search, mode: "insensitive" } },
                {
                  user: {
                    email: { contains: search, mode: "insensitive" },
                  },
                },
                {
                  user: {
                    username: { contains: search, mode: "insensitive" },
                  },
                },
              ],
            }
          : {}),
      },
      select: {
        id: true,
        fullName: true,
        gender: true,
        maritalStatus: true,
        city: true,
        state: true,
        country: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            email: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.matrimonialProfile.count(),
    prisma.matrimonialProfile.count({ where: { status: "ACTIVE" } }),
    prisma.matrimonialProfile.count({ where: { status: "BLOCKED" } }),
    prisma.matrimonialProfile.count({ where: { status: "HIDDEN" } }),
    prisma.matrimonialProfile.count({ where: { status: "DRAFT" } }),
  ]);

  const stats = [
    {
      label: "Total Profiles",
      value: total,
      description: "All registered profiles",
      icon: Users,
      iconClass:
        "bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]",
      accent: "from-[#a80707] to-[#74100d]",
    },
    {
      label: "Active Profiles",
      value: active,
      description: "Currently visible profiles",
      icon: CheckCircle2,
      iconClass:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
      accent: "from-emerald-500 to-teal-500",
    },
    {
      label: "Draft Profiles",
      value: drafts,
      description: "Awaiting completion",
      icon: UserRound,
      iconClass:
        "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
      accent: "from-amber-400 to-orange-500",
    },
    {
      label: "Hidden Profiles",
      value: hidden,
      description: "Temporarily hidden",
      icon: EyeOff,
      iconClass:
        "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
      accent: "from-blue-500 to-indigo-500",
    },
    {
      label: "Blocked Profiles",
      value: blocked,
      description: "Restricted accounts",
      icon: Ban,
      iconClass: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
      accent: "from-red-500 to-rose-600",
    },
  ];

  const hasFilters = Boolean(search || status);

  return (
    <main className="min-h-screen space-y-7 bg-[#f7f2e8]/50 p-4 dark:bg-[#1b0909] sm:p-6 lg:p-8">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5c1010] via-[#8d0808] to-[#a80707] p-6 text-white shadow-xl shadow-[#5c1010]/10 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-[#f2b84b]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-4">
            <Badge className="border border-[#f2b84b]/30 bg-[#f2b84b]/15 text-[#ffda91] hover:bg-[#f2b84b]/15">
              <Heart className="mr-1.5 h-3.5 w-3.5" />
              MATRIMONIAL MANAGEMENT
            </Badge>

            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Matrimonial Profiles
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                Manage registrations, monitor profile activity, and oversee
                member visibility from one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-sm">
              <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <Users className="h-4 w-4 text-[#f2b84b]" />
                {total.toLocaleString("en-IN")} Total Members
              </span>
              <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                {active.toLocaleString("en-IN")} Active
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Button className="border border-white/20 bg-white/10 text-white hover:bg-white/20">
              <Link
                href="/admin/matrimonial"
                className="flex items-center gap-2"
              >
                <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f5dfb1]">
              Profile Statistics
            </h2>
            <p className="text-sm text-muted-foreground">
              Overview of your matrimonial community
            </p>
          </div>
          <Badge variant="outline" className="hidden sm:inline-flex">
            Live Overview
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border-[#e9ddc8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#51201d] dark:bg-[#2b1110]"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.accent}`}
                />
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-muted-foreground">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f5dfb1]">
                        {stat.value.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.iconClass}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Search and Filters */}
      <Card className="rounded-2xl border-[#e9ddc8] bg-white shadow-sm dark:border-[#51201d] dark:bg-[#2b1110]">
        <CardContent className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-[#a80707]/10 p-2 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                  Search & Filters
                </h2>
                <p className="text-xs text-muted-foreground">
                  Find profiles by name, account, or location
                </p>
              </div>
            </div>

            {hasFilters && (
              <Button variant="ghost" size="sm">
                <Link href="/admin/matrimonial/matrimonial-profiles">
                  <X className="mr-1.5 h-4 w-4" />
                  Clear filters
                </Link>
              </Button>
            )}
          </div>

          <form className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                name="search"
                defaultValue={search}
                placeholder="Search name, email, username, city..."
                className="h-11 w-full rounded-xl border border-[#e9ddc8] bg-[#fffdf8] pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#51201d] dark:bg-[#200c0b]"
              />
            </div>

            <div className="relative md:w-52">
              <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                name="status"
                defaultValue={status ?? ""}
                className="h-11 w-full appearance-none rounded-xl border border-[#e9ddc8] bg-[#fffdf8] pl-10 pr-4 text-sm outline-none transition focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#51201d] dark:bg-[#200c0b]"
              >
                <option value="">All statuses</option>
                <option value="DRAFT">Draft</option>
                <option value="ACTIVE">Active</option>
                <option value="HIDDEN">Hidden</option>
                <option value="BLOCKED">Blocked</option>
              </select>
            </div>

            <Button
              type="submit"
              className="h-11 rounded-xl bg-[#a80707] px-6 text-white hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#250b0a] dark:hover:bg-[#df9f30]"
            >
              <Search className="mr-2 h-4 w-4" />
              Search Profiles
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Profile Table */}
      <Card className="overflow-hidden rounded-2xl border-[#e9ddc8] bg-white shadow-sm dark:border-[#51201d] dark:bg-[#2b1110]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee4d5] p-5 dark:border-[#51201d]">
          <div>
            <h2 className="text-lg font-bold text-[#5c201d] dark:text-[#f5dfb1]">
              All Profiles
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {profiles.length} {profiles.length === 1 ? "profile" : "profiles"}{" "}
              found
              {hasFilters ? " matching your filters" : ""}
            </p>
          </div>

          <Badge
            variant="outline"
            className="border-[#c89222]/40 bg-[#c89222]/10 text-[#8b6415] dark:text-[#f2b84b]"
          >
            <ArrowDownUp className="mr-1.5 h-3.5 w-3.5" />
            Newest First
          </Badge>
        </div>

        {profiles.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-sm">
              <thead>
                <tr className="bg-[#faf6ed] text-xs uppercase tracking-wider text-[#806b59] dark:bg-[#220d0c] dark:text-[#c9a98a]">
                  <th className="px-5 py-4 text-left font-semibold">Profile</th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Account Details
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Location
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">Status</th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Registered
                  </th>
                  <th className="px-5 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#eee4d5] dark:divide-[#51201d]">
                {profiles.map((profile) => {
                  const profileStatus = profile.status as ProfileStatus;
                  const config = statusConfig[profileStatus];
                  const location = [
                    profile.city,
                    profile.state,
                    profile.country,
                  ]
                    .filter(Boolean)
                    .join(", ");

                  return (
                    <tr
                      key={profile.id}
                      className="group transition-colors hover:bg-[#fdf9f1] dark:hover:bg-[#351514]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#a80707]/10 to-[#c89222]/20 text-[#a80707] dark:from-[#f2b84b]/15 dark:to-[#a80707]/20 dark:text-[#f2b84b]">
                            <UserRound className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
                              {profile.fullName}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {profile.gender}
                              <span className="mx-1.5">•</span>
                              {profile.maritalStatus ?? "Not specified"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-[220px] truncate font-medium text-foreground">
                          {profile.user.email}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          @{profile.user.username ?? "no-username"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex max-w-[210px] items-start gap-2">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c89222]" />
                          <span className="text-muted-foreground">
                            {location || "Not specified"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <Badge
                          variant="outline"
                          className={`gap-1.5 rounded-full px-2.5 py-1 font-medium ${config.className}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${config.dot}`}
                          />
                          {config.label}
                        </Badge>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <CalendarDays className="h-4 w-4 text-[#c89222]" />
                          <span>{dateFormatter.format(profile.createdAt)}</span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-lg border-[#e6d4b7] text-[#8d0808] transition-colors hover:border-[#a80707] hover:bg-[#a80707] hover:text-white dark:border-[#74413a] dark:text-[#f2b84b] dark:hover:bg-[#f2b84b] dark:hover:text-[#250b0a]"
                        >
                          <Link
                            href={`/admin/matrimonial/matrimonial-profiles/${profile.id}`}
                            className="flex items-center gap-2"
                          >
                            <Eye className="mr-2 h-3.5 w-3.5" />
                            View
                            <ArrowRight className="ml-2 h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
              <Heart className="h-8 w-8" />
            </div>

            <h3 className="text-lg font-semibold text-[#5c201d] dark:text-[#f5dfb1]">
              No matrimonial profiles found
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              {hasFilters
                ? "Try changing your search keywords or selected status filter."
                : "Profiles will appear here when members register on your matrimonial platform."}
            </p>

            {hasFilters && (
              <Button variant="outline" className="mt-5 rounded-xl">
                <Link href="/admin/matrimonial/matrimonial-profiles">
                  Clear all filters
                </Link>
              </Button>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee4d5] bg-[#faf6ed]/70 px-5 py-3 dark:border-[#51201d] dark:bg-[#220d0c]/60">
          <p className="text-xs text-muted-foreground">
            Showing {profiles.length}{" "}
            {profiles.length === 1 ? "profile" : "profiles"}
          </p>
          <p className="text-xs text-muted-foreground">
            Sorted by registration date
          </p>
        </div>
      </Card>
    </main>
  );
}
