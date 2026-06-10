/** Pure date helpers shared by server and client. All game days roll over at UTC midnight. */

const DAY_MS = 86_400_000;

/** YYYY-MM-DD in UTC. */
export function utcDateKey(d: Date = new Date()): string {
  return d.toISOString().slice(0, 10);
}

/** Days since Unix epoch for a YYYY-MM-DD key. */
export function epochDay(dateKey: string): number {
  return Math.floor(Date.parse(`${dateKey}T00:00:00Z`) / DAY_MS);
}

/** The YYYY-MM-DD key of the day before the given key. */
export function prevDateKey(dateKey: string): string {
  return new Date((epochDay(dateKey) - 1) * DAY_MS).toISOString().slice(0, 10);
}

/** YYYY-MM-DD key for a days-since-epoch number. */
export function dateKeyOfEpochDay(day: number): string {
  return new Date(day * DAY_MS).toISOString().slice(0, 10);
}

/** Milliseconds until the next UTC midnight. */
export function msUntilNextUtcMidnight(now: Date = new Date()): number {
  const next = new Date(now);
  next.setUTCHours(24, 0, 0, 0);
  return next.getTime() - now.getTime();
}
