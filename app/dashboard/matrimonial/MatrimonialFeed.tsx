// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   Search,
//   MapPin,
//   GraduationCap,
//   BriefcaseBusiness,
//   Heart,
//   SlidersHorizontal,
//   ArrowUpDown,
//   ChevronDown,
//   UserRound,
//   RotateCcw,
//   Crown,
//   LockKeyhole,
// } from "lucide-react";

// type Profile = {
//   id: string;
//   fullName: string;
//   gender: string;
//   dateOfBirth: string;
//   religion?: string | null;
//   caste?: string | null;
//   motherTongue?: string | null;
//   heightCm: number | null;
//   maritalStatus: string | null;
//   education: string | null;
//   occupation: string | null;
//   annualIncome?: string | null;
//   city: string | null;
//   state: string | null;
//   country: string | null;
//   aboutMe?: string | null;
//   profileImage: string | null;
//   createdAt: string;
// };

// type MatrimonialFeedProps = {
//   profiles: Profile[];
//   isSubscriber: boolean;
//   purchasedProfileIds: string[];
// };

// function calculateAge(dateOfBirth: string, today: Date) {
//   const birth = new Date(dateOfBirth);

//   let age = today.getFullYear() - birth.getFullYear();

//   if (
//     today.getMonth() < birth.getMonth() ||
//     (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
//   ) {
//     age--;
//   }

//   return age;
// }

// function formatHeight(height: number | null) {
//   if (!height) return null;

//   const feet = Math.floor(height / 30.48);
//   const inches = Math.round((height / 2.54) % 12);

//   return `${feet}'${inches}"`;
// }

// function normalizeGender(gender: string) {
//   const value = gender.trim().toUpperCase();

//   if (value === "MALE") return "MALE";
//   if (value === "FEMALE") return "FEMALE";

//   return "OTHER";
// }

// export default function MatrimonialFeed({
//   profiles,
//   isSubscriber,
//   purchasedProfileIds,
// }: MatrimonialFeedProps) {
//   const [search, setSearch] = useState("");
//   const [gender, setGender] = useState("ALL");
//   const [maritalStatus, setMaritalStatus] = useState("ALL");
//   const [location, setLocation] = useState("");
//   const [sort, setSort] = useState("LATEST");
//   const [showFilters, setShowFilters] = useState(false);

//   // Stable date for age and new-profile calculations
//   const [today] = useState(() => new Date());

//   const sevenDaysAgo = useMemo(
//     () => today.getTime() - 7 * 24 * 60 * 60 * 1000,
//     [today],
//   );

//   const maritalStatuses = useMemo(
//     () =>
//       Array.from(
//         new Set(
//           profiles
//             .map((profile) => profile.maritalStatus)
//             .filter((value): value is string => Boolean(value)),
//         ),
//       ).sort(),
//     [profiles],
//   );

//   const filteredProfiles = useMemo(() => {
//     const query = search.trim().toLowerCase();
//     const cityQuery = location.trim().toLowerCase();

//     const result = profiles.filter((profile) => {
//       const searchableFields = [
//         profile.fullName,
//         profile.city,
//         profile.state,
//         profile.education,
//         profile.occupation,
//         ...(isSubscriber
//           ? [profile.religion, profile.caste, profile.motherTongue]
//           : []),
//       ];

//       const matchesSearch =
//         !query ||
//         searchableFields
//           .filter((value): value is string => Boolean(value))
//           .some((value) => value.toLowerCase().includes(query));

//       const matchesLocation =
//         !cityQuery ||
//         [profile.city, profile.state, profile.country]
//           .filter((value): value is string => Boolean(value))
//           .some((value) => value.toLowerCase().includes(cityQuery));

//       const matchesGender =
//         gender === "ALL" || normalizeGender(profile.gender) === gender;

//       const matchesMaritalStatus =
//         maritalStatus === "ALL" || profile.maritalStatus === maritalStatus;

//       return (
//         matchesSearch &&
//         matchesLocation &&
//         matchesGender &&
//         matchesMaritalStatus
//       );
//     });

//     return result.sort((a, b) => {
//       if (sort === "AGE_ASC") {
//         return (
//           calculateAge(a.dateOfBirth, today) -
//           calculateAge(b.dateOfBirth, today)
//         );
//       }

//       if (sort === "AGE_DESC") {
//         return (
//           calculateAge(b.dateOfBirth, today) -
//           calculateAge(a.dateOfBirth, today)
//         );
//       }

//       if (sort === "NAME") {
//         return a.fullName.localeCompare(b.fullName);
//       }

//       return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
//     });
//   }, [
//     profiles,
//     search,
//     location,
//     gender,
//     maritalStatus,
//     sort,
//     isSubscriber,
//     today,
//   ]);

//   const activeFilterCount = [
//     gender !== "ALL",
//     maritalStatus !== "ALL",
//     Boolean(location.trim()),
//   ].filter(Boolean).length;

//   function resetFilters() {
//     setSearch("");
//     setGender("ALL");
//     setMaritalStatus("ALL");
//     setLocation("");
//     setSort("LATEST");
//   }

//   return (
//     <div className="space-y-6">
//       {/* Search and filters */}
//       <section className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4">
//         <div className="flex flex-col gap-3 lg:flex-row">
//           <div className="relative flex-1">
//             <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

//             <input
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search by name, education, occupation..."
//               className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
//             />
//           </div>

//           <div className="relative lg:w-56">
//             <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

//             <input
//               value={location}
//               onChange={(e) => setLocation(e.target.value)}
//               placeholder="City or state"
//               className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
//             />
//           </div>

//           <button
//             type="button"
//             onClick={() => setShowFilters(!showFilters)}
//             className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition ${
//               showFilters || activeFilterCount > 0
//                 ? "border-orange-200 bg-orange-50 text-orange-700"
//                 : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
//             }`}
//           >
//             <SlidersHorizontal className="h-4 w-4" />
//             Filters
//             {activeFilterCount > 0 && (
//               <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-600 px-1 text-xs text-white">
//                 {activeFilterCount}
//               </span>
//             )}
//           </button>
//         </div>

//         {showFilters && (
//           <div className="mt-4 grid gap-3 border-t border-gray-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">
//             <FilterSelect
//               label="Gender"
//               value={gender}
//               onChange={setGender}
//               options={[
//                 { label: "All genders", value: "ALL" },
//                 { label: "Male", value: "MALE" },
//                 { label: "Female", value: "FEMALE" },
//                 { label: "Other", value: "OTHER" },
//               ]}
//             />

//             <FilterSelect
//               label="Marital status"
//               value={maritalStatus}
//               onChange={setMaritalStatus}
//               options={[
//                 { label: "All statuses", value: "ALL" },
//                 ...maritalStatuses.map((item) => ({
//                   label: item,
//                   value: item,
//                 })),
//               ]}
//             />

//             <div className="flex items-end">
//               <button
//                 type="button"
//                 onClick={resetFilters}
//                 className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50"
//               >
//                 <RotateCcw className="h-4 w-4" />
//                 Reset filters
//               </button>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Gender chips */}
//       <div className="flex gap-2 overflow-x-auto pb-1">
//         {[
//           { label: "All Profiles", value: "ALL" },
//           { label: "Male", value: "MALE" },
//           { label: "Female", value: "FEMALE" },
//         ].map((item) => (
//           <button
//             key={item.value}
//             type="button"
//             onClick={() => setGender(item.value)}
//             className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
//               gender === item.value
//                 ? "bg-gray-900 text-white"
//                 : "border border-gray-200 bg-white text-gray-600 hover:border-gray-400"
//             }`}
//           >
//             {item.label}
//           </button>
//         ))}
//       </div>

//       {/* Feed heading */}
//       <div className="flex flex-col justify-between gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-center">
//         <div>
//           <h2 className="text-xl font-bold text-gray-900">Explore Matches</h2>

//           <p className="mt-1 text-sm text-gray-500">
//             Showing {filteredProfiles.length} of {profiles.length} profiles
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <ArrowUpDown className="h-4 w-4 text-gray-500" />

//           <select
//             value={sort}
//             onChange={(e) => setSort(e.target.value)}
//             className="h-10 rounded-xl border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 outline-none focus:border-orange-400"
//           >
//             <option value="LATEST">Recently added</option>
//             <option value="AGE_ASC">Age: Low to high</option>
//             <option value="AGE_DESC">Age: High to low</option>
//             <option value="NAME">Name: A to Z</option>
//           </select>
//         </div>
//       </div>

//       {/* Profiles */}
//       {filteredProfiles.length > 0 ? (
//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//           {filteredProfiles.map((profile) => {
//             const age = calculateAge(profile.dateOfBirth, today);
//             const normalizedGender = normalizeGender(profile.gender);
//             const isPurchased = purchasedProfileIds.includes(profile.id);
//             const hasFullAccess = isSubscriber || isPurchased;

//             return (
//               <article
//                 key={profile.id}
//                 className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
//               >
//                 <Link
//                   href={`/dashboard/matrimonial/profile/${profile.id}`}
//                   className="relative block h-64 overflow-hidden bg-orange-50"
//                 >
//                   {profile.profileImage ? (
//                     <img
//                       src={profile.profileImage}
//                       alt={profile.fullName}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                     />
//                   ) : (
//                     <div className="flex h-full items-center justify-center">
//                       <UserRound className="h-20 w-20 text-orange-200" />
//                     </div>
//                   )}

//                   <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />

//                   <div className="absolute left-3 top-3 flex gap-2">
//                     <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-700">
//                       {normalizedGender === "MALE"
//                         ? "Male"
//                         : normalizedGender === "FEMALE"
//                           ? "Female"
//                           : "Other"}
//                     </span>

//                     {new Date(profile.createdAt).getTime() > sevenDaysAgo && (
//                       <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white">
//                         New
//                       </span>
//                     )}
//                   </div>

//                   <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
//                     <h3 className="text-xl font-bold">{profile.fullName}</h3>

//                     <p className="mt-1 text-sm text-white/90">
//                       {age} years old
//                       {profile.heightCm
//                         ? ` • ${formatHeight(profile.heightCm)}`
//                         : ""}
//                     </p>
//                   </div>
//                 </Link>

//                 <div className="space-y-3 p-4">
//                   <ProfileInfo
//                     icon={<MapPin className="h-4 w-4" />}
//                     value={
//                       [profile.city, profile.state]
//                         .filter(Boolean)
//                         .join(", ") || "Location not specified"
//                     }
//                   />

//                   <ProfileInfo
//                     icon={<GraduationCap className="h-4 w-4" />}
//                     value={profile.education || "Education not specified"}
//                   />

//                   <ProfileInfo
//                     icon={<BriefcaseBusiness className="h-4 w-4" />}
//                     value={profile.occupation || "Occupation not specified"}
//                   />

//                   <ProfileInfo
//                     icon={<Heart className="h-4 w-4" />}
//                     value={
//                       profile.maritalStatus || "Marital status not specified"
//                     }
//                   />

//                   {isSubscriber && profile.religion && (
//                     <ProfileInfo
//                       icon={<Heart className="h-4 w-4" />}
//                       value={profile.religion}
//                     />
//                   )}

//                   <div className="border-t border-gray-100 pt-3">
//                     {hasFullAccess ? (
//                       <Link
//                         href={`/dashboard/matrimonial/profile/${profile.id}`}
//                         className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-orange-600 text-sm font-semibold text-white transition hover:bg-orange-700"
//                       >
//                         View Full Profile
//                         <ChevronDown className="h-4 w-4 -rotate-90" />
//                       </Link>
//                     ) : (
//                       <div className="space-y-2">
//                         <Link
//                           href={`/dashboard/matrimonial/profile/${profile.id}/buyprofile`}
//                           className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
//                         >
//                           <LockKeyhole className="h-4 w-4" />
//                           Unlock This Profile
//                         </Link>

//                         <Link
//                           href="/dashboard/matrimonial/subscription"
//                           className="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-gray-600 transition hover:bg-gray-50"
//                         >
//                           <Crown className="h-4 w-4" />
//                           Unlock All Profiles
//                         </Link>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       ) : (
//         <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
//           <Search className="mx-auto h-10 w-10 text-gray-300" />

//           <h3 className="mt-4 text-lg font-bold text-gray-900">
//             No matching profiles found
//           </h3>

//           <p className="mt-2 text-sm text-gray-500">
//             Try different keywords or adjust your filters.
//           </p>

//           <button
//             type="button"
//             onClick={resetFilters}
//             className="mt-5 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
//           >
//             Clear all filters
//           </button>
//         </div>
//       )}

//       {/* Free user upgrade CTA */}
//       {!isSubscriber && (
//         <section className="flex flex-col justify-between gap-5 rounded-2xl border border-orange-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
//           <div className="flex items-start gap-4">
//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
//               <Crown className="h-6 w-6" />
//             </div>

//             <div>
//               <h3 className="font-bold text-gray-900">
//                 Want to know more about these profiles?
//               </h3>

//               <p className="mt-1 text-sm leading-6 text-gray-500">
//                 Unlock complete profile information and contact details with a
//                 premium membership.
//               </p>
//             </div>
//           </div>

//           <Link
//             href="/dashboard/matrimonial/subscription"
//             className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 text-sm font-semibold text-white hover:bg-orange-700"
//           >
//             Upgrade Membership
//             <Crown className="h-4 w-4" />
//           </Link>
//         </section>
//       )}
//     </div>
//   );
// }

// function ProfileInfo({
//   icon,
//   value,
// }: {
//   icon: React.ReactNode;
//   value: string;
// }) {
//   return (
//     <div className="flex min-h-5 items-center gap-2 text-sm text-gray-600">
//       <span className="shrink-0 text-orange-500">{icon}</span>
//       <span className="truncate">{value}</span>
//     </div>
//   );
// }

// function FilterSelect({
//   label,
//   value,
//   onChange,
//   options,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
//   options: { label: string; value: string }[];
// }) {
//   return (
//     <div className="space-y-1.5">
//       <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
//         {label}
//       </label>

//       <select
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-orange-400"
//       >
//         {options.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Heart,
  SlidersHorizontal,
  ArrowUpDown,
  ChevronDown,
  UserRound,
  RotateCcw,
  Crown,
  LockKeyhole,
  Sparkles,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

type Profile = {
  id: string;
  fullName: string;
  gender: string;
  dateOfBirth: string;
  religion?: string | null;
  caste?: string | null;
  motherTongue?: string | null;
  heightCm: number | null;
  maritalStatus: string | null;
  education: string | null;
  occupation: string | null;
  annualIncome?: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  aboutMe?: string | null;
  profileImage: string | null;
  createdAt: string;
};

type MatrimonialFeedProps = {
  profiles: Profile[];
  isSubscriber: boolean;
  purchasedProfileIds: string[];
};

function calculateAge(dateOfBirth: string, today: Date) {
  const birth = new Date(dateOfBirth);

  let age = today.getFullYear() - birth.getFullYear();

  if (
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
  ) {
    age--;
  }

  return age;
}

function formatHeight(height: number | null) {
  if (!height) return null;

  const feet = Math.floor(height / 30.48);
  const inches = Math.round((height / 2.54) % 12);

  return `${feet}'${inches}"`;
}

function normalizeGender(gender: string) {
  const value = gender.trim().toUpperCase();

  if (value === "MALE") return "MALE";
  if (value === "FEMALE") return "FEMALE";

  return "OTHER";
}

export default function MatrimonialFeed({
  profiles,
  isSubscriber,
  purchasedProfileIds,
}: MatrimonialFeedProps) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("ALL");
  const [maritalStatus, setMaritalStatus] = useState("ALL");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("LATEST");
  const [showFilters, setShowFilters] = useState(false);

  const [today] = useState(() => new Date());

  const sevenDaysAgo = useMemo(
    () => today.getTime() - 7 * 24 * 60 * 60 * 1000,
    [today],
  );

  const maritalStatuses = useMemo(
    () =>
      Array.from(
        new Set(
          profiles
            .map((profile) => profile.maritalStatus)
            .filter((value): value is string => Boolean(value)),
        ),
      ).sort(),
    [profiles],
  );

  const filteredProfiles = useMemo(() => {
    const query = search.trim().toLowerCase();
    const cityQuery = location.trim().toLowerCase();

    const result = profiles.filter((profile) => {
      const searchableFields = [
        profile.fullName,
        profile.city,
        profile.state,
        profile.education,
        profile.occupation,
        ...(isSubscriber
          ? [profile.religion, profile.caste, profile.motherTongue]
          : []),
      ];

      const matchesSearch =
        !query ||
        searchableFields
          .filter((value): value is string => Boolean(value))
          .some((value) => value.toLowerCase().includes(query));

      const matchesLocation =
        !cityQuery ||
        [profile.city, profile.state, profile.country]
          .filter((value): value is string => Boolean(value))
          .some((value) => value.toLowerCase().includes(cityQuery));

      const matchesGender =
        gender === "ALL" || normalizeGender(profile.gender) === gender;

      const matchesMaritalStatus =
        maritalStatus === "ALL" || profile.maritalStatus === maritalStatus;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesGender &&
        matchesMaritalStatus
      );
    });

    return result.sort((a, b) => {
      if (sort === "AGE_ASC") {
        return (
          calculateAge(a.dateOfBirth, today) -
          calculateAge(b.dateOfBirth, today)
        );
      }

      if (sort === "AGE_DESC") {
        return (
          calculateAge(b.dateOfBirth, today) -
          calculateAge(a.dateOfBirth, today)
        );
      }

      if (sort === "NAME") {
        return a.fullName.localeCompare(b.fullName);
      }

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [
    profiles,
    search,
    location,
    gender,
    maritalStatus,
    sort,
    isSubscriber,
    today,
  ]);

  const activeFilterCount = [
    gender !== "ALL",
    maritalStatus !== "ALL",
    Boolean(location.trim()),
  ].filter(Boolean).length;

  function resetFilters() {
    setSearch("");
    setGender("ALL");
    setMaritalStatus("ALL");
    setLocation("");
    setSort("LATEST");
  }

  return (
    <div className="space-y-7">
      {/* Search and filters */}
      <section className="overflow-hidden rounded-3xl border border-[#e9e5dc] bg-white shadow-[0_8px_30px_rgba(37,43,56,0.035)]">
        <div className="border-b border-[#eeeae2] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f1e8] text-[#9b865c]">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#252b38]">
                Find your match
              </h3>
              <p className="mt-0.5 text-xs text-[#92908a]">
                Search and refine profiles to find the right connection
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#a5a198]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, education, occupation..."
                className="h-12 w-full rounded-xl border border-[#e9e5dc] bg-[#faf9f6] pl-11 pr-4 text-sm text-[#252b38] outline-none transition placeholder:text-[#aaa69d] focus:border-[#b5a078] focus:bg-white focus:ring-4 focus:ring-[#b5a078]/10"
              />
            </div>

            <div className="relative lg:w-56">
              <MapPin className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a5a198]" />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or state"
                className="h-12 w-full rounded-xl border border-[#e9e5dc] bg-[#faf9f6] pl-10 pr-4 text-sm text-[#252b38] outline-none transition placeholder:text-[#aaa69d] focus:border-[#b5a078] focus:bg-white focus:ring-4 focus:ring-[#b5a078]/10"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition ${
                showFilters || activeFilterCount > 0
                  ? "border-[#c7ad79] bg-[#f7f3e9] text-[#806b43]"
                  : "border-[#e9e5dc] bg-white text-[#555b65] hover:bg-[#faf9f6]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#9b865c] px-1 text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {showFilters && (
            <div className="mt-5 grid gap-4 border-t border-[#eeeae2] pt-5 sm:grid-cols-2 lg:grid-cols-3">
              <FilterSelect
                label="Gender"
                value={gender}
                onChange={setGender}
                options={[
                  { label: "All genders", value: "ALL" },
                  { label: "Male", value: "MALE" },
                  { label: "Female", value: "FEMALE" },
                  { label: "Other", value: "OTHER" },
                ]}
              />

              <FilterSelect
                label="Marital status"
                value={maritalStatus}
                onChange={setMaritalStatus}
                options={[
                  { label: "All statuses", value: "ALL" },
                  ...maritalStatuses.map((item) => ({
                    label: item,
                    value: item,
                  })),
                ]}
              />

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#e9e5dc] text-sm font-semibold text-[#77766f] transition hover:border-[#c7ad79] hover:bg-[#faf9f6] hover:text-[#806b43]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Gender filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[
            { label: "All Profiles", value: "ALL" },
            { label: "Male", value: "MALE" },
            { label: "Female", value: "FEMALE" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setGender(item.value)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                gender === item.value
                  ? "bg-[#252b38] text-white shadow-sm"
                  : "border border-[#e9e5dc] bg-white text-[#77766f] hover:border-[#c7ad79] hover:text-[#806b43]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9b865c] hover:text-[#806b43]"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>

      {/* Feed heading */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#e9e5dc] pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#b59a65]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9b865c]">
              Matrimonial directory
            </span>
          </div>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#252b38]">
            Explore Matches
          </h2>

          <p className="mt-1 text-sm text-[#8d8b84]">
            Showing{" "}
            <span className="font-semibold text-[#252b38]">
              {filteredProfiles.length}
            </span>{" "}
            of {profiles.length} profiles
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#e9e5dc] bg-white px-3">
          <ArrowUpDown className="h-4 w-4 shrink-0 text-[#9b865c]" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-11 min-w-0 bg-transparent text-xs font-semibold text-[#555b65] outline-none"
          >
            <option value="LATEST">Recently added</option>
            <option value="AGE_ASC">Age: Low to high</option>
            <option value="AGE_DESC">Age: High to low</option>
            <option value="NAME">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Profiles */}
      {filteredProfiles.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProfiles.map((profile) => {
            const age = calculateAge(profile.dateOfBirth, today);
            const normalizedGender = normalizeGender(profile.gender);
            const isPurchased = purchasedProfileIds.includes(profile.id);
            const hasFullAccess = isSubscriber || isPurchased;
            const isNew = new Date(profile.createdAt).getTime() > sevenDaysAgo;

            return (
              <article
                key={profile.id}
                className="group overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-[0_4px_18px_rgba(37,43,56,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#c7ad79] hover:shadow-[0_15px_35px_rgba(37,43,56,0.09)]"
              >
                <Link
                  href={`/dashboard/matrimonial/profile/${profile.id}`}
                  className="relative block h-64 overflow-hidden bg-[#f5f1e8]"
                >
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={profile.fullName}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <UserRound className="h-20 w-20 text-[#c9bea7]" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#171b25]/85 via-[#171b25]/10 to-[#171b25]/10" />

                  <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#424650] shadow-sm">
                      {normalizedGender === "MALE"
                        ? "Male"
                        : normalizedGender === "FEMALE"
                          ? "Female"
                          : "Other"}
                    </span>

                    {isNew && (
                      <span className="rounded-full bg-[#9b865c] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                        New
                      </span>
                    )}
                  </div>

                  {hasFullAccess && (
                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/95 text-[#9b865c] shadow-sm">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-xl font-bold tracking-tight">
                      {profile.fullName}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-white/85">
                      {age} years old
                      {profile.heightCm
                        ? `  ·  ${formatHeight(profile.heightCm)}`
                        : ""}
                    </p>
                  </div>
                </Link>

                <div className="space-y-3 p-4">
                  <ProfileInfo
                    icon={<MapPin className="h-4 w-4" />}
                    value={
                      [profile.city, profile.state]
                        .filter(Boolean)
                        .join(", ") || "Location not specified"
                    }
                  />

                  <ProfileInfo
                    icon={<GraduationCap className="h-4 w-4" />}
                    value={profile.education || "Education not specified"}
                  />

                  <ProfileInfo
                    icon={<BriefcaseBusiness className="h-4 w-4" />}
                    value={profile.occupation || "Occupation not specified"}
                  />

                  <ProfileInfo
                    icon={<Heart className="h-4 w-4" />}
                    value={
                      profile.maritalStatus || "Marital status not specified"
                    }
                  />

                  {isSubscriber && profile.religion && (
                    <ProfileInfo
                      icon={<Heart className="h-4 w-4" />}
                      value={profile.religion}
                    />
                  )}

                  <div className="border-t border-[#eeeae2] pt-3">
                    {hasFullAccess ? (
                      <Link
                        href={`/dashboard/matrimonial/profile/${profile.id}`}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#252b38] text-xs font-bold text-white transition hover:bg-[#353d4d]"
                      >
                        View Full Profile
                        <ChevronDown className="h-4 w-4 -rotate-90" />
                      </Link>
                    ) : (
                      <div className="space-y-2">
                        <Link
                          href={`/dashboard/matrimonial/profile/${profile.id}/buyprofile`}
                          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#d8c8a6] bg-[#f8f5ed] text-xs font-bold text-[#806b43] transition hover:border-[#b59a65] hover:bg-[#f1eadb]"
                        >
                          <LockKeyhole className="h-4 w-4" />
                          Unlock This Profile
                        </Link>

                        <Link
                          href="/dashboard/matrimonial/subscription"
                          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-xs font-semibold text-[#8b877e] transition hover:bg-[#faf9f6] hover:text-[#806b43]"
                        >
                          <Crown className="h-4 w-4 text-[#a68d5b]" />
                          Unlock All Profiles
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-[#dcd6ca] bg-white px-5 py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5f1e8] text-[#a8956f]">
            <Search className="h-7 w-7" />
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#252b38]">
            No matching profiles found
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#8d8b84]">
            We couldn&apos;t find profiles matching your current search. Try
            different keywords or adjust your filters.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-6 text-xs font-bold text-white transition hover:bg-[#353d4d]"
          >
            <RotateCcw className="h-4 w-4" />
            Clear all filters
          </button>
        </div>
      )}

      {/* Free user upgrade CTA */}
      {!isSubscriber && (
        <section className="relative overflow-hidden rounded-3xl border border-[#e5dac2] bg-[#f8f5ed] p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border border-[#d8c8a6]/40" />
          <div className="pointer-events-none absolute -right-2 -top-8 h-40 w-40 rounded-full border border-[#d8c8a6]/40" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eae0ca] text-[#92794b]">
                <Crown className="h-6 w-6" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9b865c]">
                  Premium membership
                </span>

                <h3 className="mt-1 text-lg font-bold text-[#252b38]">
                  Discover more. Connect better.
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-[#77766f]">
                  Unlock complete profile information and contact details with a
                  premium membership.
                </p>
              </div>
            </div>

            <Link
              href="/dashboard/matrimonial/subscription"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#252b38] px-6 text-xs font-bold text-white shadow-sm transition hover:bg-[#353d4d]"
            >
              Upgrade Membership
              <Crown className="h-4 w-4 text-[#d6bd88]" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function ProfileInfo({
  icon,
  value,
}: {
  icon: React.ReactNode;
  value: string;
}) {
  return (
    <div className="flex min-h-5 items-center gap-2 text-sm text-[#777b83]">
      <span className="shrink-0 text-[#a18b5e]">{icon}</span>
      <span className="truncate">{value}</span>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8d8b84]">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-[#e9e5dc] bg-[#faf9f6] px-3 text-sm text-[#555b65] outline-none transition focus:border-[#b5a078] focus:bg-white focus:ring-4 focus:ring-[#b5a078]/10"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
