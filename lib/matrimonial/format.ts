const CM_PER_INCH = 2.54;

/**
 * Age in whole years. Uses UTC so a date of birth stored as UTC midnight
 * doesn't shift by a day depending on the server's timezone.
 */
export function calculateAge(
  dateOfBirth: Date,
  today: Date = new Date(),
): number {
  let age = today.getUTCFullYear() - dateOfBirth.getUTCFullYear();

  const monthDiff = today.getUTCMonth() - dateOfBirth.getUTCMonth();
  const dayDiff = today.getUTCDate() - dateOfBirth.getUTCDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  return age;
}

/**
 * Converts to total inches first, then splits into feet and inches.
 * 182 cm -> 6'0" (the earlier version produced 5'12").
 */
export function formatHeight(
  heightCm: number | null | undefined,
): string | null {
  if (!heightCm) return null;

  const totalInches = Math.round(heightCm / CM_PER_INCH);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;

  return `${heightCm} cm (${feet}'${inches}")`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
