// Fields any logged-in user may see on the browse list.
// Everything else (contact details, family info, about, preferences)
// requires a subscription or a purchase of that profile.
export const PUBLIC_PROFILE_SELECT = {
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
} as const;

export type ViewerAccess = {
  isSubscriber: boolean;
  purchasedIds: Set<string>;
};

export function hasFullAccess(profileId: string, access: ViewerAccess) {
  return access.isSubscriber || access.purchasedIds.has(profileId);
}

/** "Priya Sharma" -> "P•••• S••••" */
export function maskName(fullName: string) {
  const masked = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => `${part[0]}${"•".repeat(4)}`);

  return masked.join(" ") || "Member";
}

export function applyViewerAccess<
  T extends { id: string; fullName: string; profileImage: string | null },
>(profile: T, access: ViewerAccess) {
  if (hasFullAccess(profile.id, access)) return profile;

  return {
    ...profile,
    fullName: maskName(profile.fullName),
    profileImage: null,
  };
}
