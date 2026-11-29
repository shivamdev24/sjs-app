// import Link from "next/link";
// import prisma from "@/lib/prisma";
// import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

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

//   const validStatuses = ["DRAFT", "ACTIVE", "HIDDEN", "BLOCKED"] as const;

//   const status = validStatuses.includes(
//     params.status as (typeof validStatuses)[number],
//   )
//     ? params.status
//     : undefined;

//   const profiles = await prisma.matrimonialProfile.findMany({
//     where: {
//       ...(status ? { status: status as (typeof validStatuses)[number] } : {}),
//       ...(search
//         ? {
//             OR: [
//               { fullName: { contains: search, mode: "insensitive" } },
//               { city: { contains: search, mode: "insensitive" } },
//               { state: { contains: search, mode: "insensitive" } },
//               {
//                 user: {
//                   email: { contains: search, mode: "insensitive" },
//                 },
//               },
//               {
//                 user: {
//                   username: { contains: search, mode: "insensitive" },
//                 },
//               },
//             ],
//           }
//         : {}),
//     },
//     include: {
//       user: {
//         include: {
//           profile: {
//             include: {
//               address: true,
//             },
//           },
//           matrimonialSubscription: true,
//         },
//       },
//     },
//     orderBy: {
//       createdAt: "desc",
//     },
//   });

//   const [total, active, blocked, hidden] = await Promise.all([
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

//           <tbody>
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
//                     href={`/admin/matrimonial-profiles/${profile.id}`}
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
import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";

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

export default async function MatrimonialProfilesPage({ searchParams }: Props) {
  await requireMatrimonialStaff();

  const params = await searchParams;
  const search = params.search?.trim() ?? "";
  const status = isProfileStatus(params.status) ? params.status : undefined;

  const [profiles, total, active, blocked, hidden] = await Promise.all([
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
  ]);

  return (
    <main className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Matrimonial Profiles</h1>
        <p className="text-muted-foreground">
          Manage users and their matrimonial profiles.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="Total Profiles" value={total} />
        <Stat label="Active" value={active} />
        <Stat label="Blocked" value={blocked} />
        <Stat label="Hidden" value={hidden} />
      </div>

      <form className="flex flex-wrap gap-3">
        <input
          name="search"
          defaultValue={search}
          placeholder="Search name, email, username, city..."
          className="min-w-64 flex-1 rounded-md border px-3 py-2"
        />

        <select
          name="status"
          defaultValue={status ?? ""}
          className="rounded-md border px-3 py-2"
        >
          <option value="">All statuses</option>
          <option value="DRAFT">Draft</option>
          <option value="ACTIVE">Active</option>
          <option value="HIDDEN">Hidden</option>
          <option value="BLOCKED">Blocked</option>
        </select>

        <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
          Search
        </button>
      </form>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-left">Profile</th>
              <th className="p-3 text-left">Account</th>
              <th className="p-3 text-left">Location</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Created</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody className="bg-white">
            {profiles.map((profile) => (
              <tr key={profile.id} className="border-t">
                <td className="p-3">
                  <p className="font-medium">{profile.fullName}</p>
                  <p className="text-muted-foreground">
                    {profile.gender} ·{" "}
                    {profile.maritalStatus ?? "Not specified"}
                  </p>
                </td>

                <td className="p-3">
                  <p>{profile.user.email}</p>
                  <p className="text-muted-foreground">
                    @{profile.user.username ?? "no-username"}
                  </p>
                </td>

                <td className="p-3">
                  {[profile.city, profile.state, profile.country]
                    .filter(Boolean)
                    .join(", ") || "Not specified"}
                </td>

                <td className="p-3">
                  <span className="rounded-md border px-2 py-1">
                    {profile.status}
                  </span>
                </td>

                <td className="p-3">
                  {profile.createdAt.toLocaleDateString("en-IN")}
                </td>

                <td className="p-3">
                  <Link
                    href={`/admin/matrimonial/matrimonial-profiles/${profile.id}`}
                    className="font-medium text-primary"
                  >
                    View Profile
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {profiles.length === 0 && (
          <p className="p-8 text-center text-muted-foreground">
            No matrimonial profiles found.
          </p>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
