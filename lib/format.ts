export function formatDuration(minutes: number | null): string | null {
  if (!minutes) return null;

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours && mins) return `${hours} hr ${mins} min`;
  if (hours) return `${hours} hr${hours > 1 ? "s" : ""}`;
  return `${mins} min`;
}
