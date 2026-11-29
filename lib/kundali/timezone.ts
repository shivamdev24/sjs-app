/**
 * Converts a local birth date/time and IANA timezone into
 * the numeric UTC offset expected by Navamsha.
 *
 * Example: Asia/Kolkata -> 5.5
 */
export function getBirthTimezoneOffset(
  birthDate: string,
  birthTime: string,
  timeZone: string,
): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
    throw new Error("Invalid birth date.");
  }

  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(birthTime)) {
    throw new Error("Invalid birth time.");
  }

  const [year, month, day] = birthDate.split("-").map(Number);
  const [hours, minutes] = birthTime.split(":").map(Number);

  const localAsUtc = Date.UTC(year, month - 1, day, hours, minutes);

  const dateCheck = new Date(localAsUtc);

  if (
    dateCheck.getUTCFullYear() !== year ||
    dateCheck.getUTCMonth() !== month - 1 ||
    dateCheck.getUTCDate() !== day
  ) {
    throw new Error("Invalid birth date.");
  }

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  function getOffsetAt(instant: number): number {
    const parts = formatter.formatToParts(new Date(instant));
    const values = Object.fromEntries(
      parts.map((part) => [part.type, part.value]),
    );

    const representedAsUtc = Date.UTC(
      Number(values.year),
      Number(values.month) - 1,
      Number(values.day),
      Number(values.hour),
      Number(values.minute),
      Number(values.second),
    );

    return (representedAsUtc - instant) / 60_000;
  }

  // Iterate to resolve the offset for the local birth time.
  let candidate = localAsUtc;

  for (let i = 0; i < 4; i++) {
    const offsetMinutes = getOffsetAt(candidate);
    const nextCandidate = localAsUtc - offsetMinutes * 60_000;

    if (nextCandidate === candidate) break;

    candidate = nextCandidate;
  }

  const offsetMinutes = getOffsetAt(candidate);

  return Number((offsetMinutes / 60).toFixed(4));
}
