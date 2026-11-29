export const GENDER_OPTIONS = ["Male", "Female"] as const;

export const MARITAL_STATUS_OPTIONS = [
  "Never married",
  "Divorced",
  "Widowed",
  "Separated",
] as const;

export type PartnerPreferences = {
  preferredAgeRange?: string;
  preferredCity?: string;
  preferredEducation?: string;
  notes?: string;
};

export function parsePartnerPreferences(raw: unknown): PartnerPreferences {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};

  const data = raw as Record<string, unknown>;
  const text = (key: string) => {
    const value = data[key];
    return typeof value === "string" && value.trim() ? value.trim() : undefined;
  };

  return {
    preferredAgeRange: text("preferredAgeRange"),
    preferredCity: text("preferredCity"),
    preferredEducation: text("preferredEducation"),
    notes: text("notes"),
  };
}
