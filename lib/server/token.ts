import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * Stateless anti-cheat: the client must echo back a signed token carrying its
 * wrong-guess count for one daily slot. Without a valid signature the count
 * resets to 0, so a client can never skip ahead to the answer reveal.
 */

function secret(): string {
  return process.env.GAME_SECRET ?? "dev-secret-change-me";
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

/** Token format: `<dateKey>:<slot>.<wrongCount>.<signature>` */
export function signProgress(dateKey: string, slot: number, wrongCount: number): string {
  const payload = `${dateKey}:${slot}.${wrongCount}`;
  return `${payload}.${sign(payload)}`;
}

/** Returns the verified wrong-guess count, or 0 for missing/invalid/stale tokens. */
export function verifyProgress(
  token: string | undefined | null,
  dateKey: string,
  slot: number,
): number {
  if (!token) return 0;
  const parts = token.split(".");
  if (parts.length !== 3) return 0;
  const [scope, w, sig] = parts;
  if (scope !== `${dateKey}:${slot}`) return 0;
  const wrongCount = Number.parseInt(w, 10);
  if (!Number.isInteger(wrongCount) || wrongCount < 0 || wrongCount > 10) return 0;
  const expected = sign(`${scope}.${w}`);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return 0;
  return wrongCount;
}
