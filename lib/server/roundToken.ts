import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";

/**
 * Round tokens for practice, challenges, and multiplayer rooms.
 * AES-256-GCM-encrypted so the client can carry the round state (including which
 * figure it is) without being able to read or forge it.
 */

export type RoundMode = "practice" | "room";

export interface RoundTokenPayload {
  /** Figure id. */
  f: string;
  /** Hints revealed so far (1 = first hint visible). */
  r: number;
  /** Issued-at ms epoch — basis for time scoring in rooms. */
  t: number;
  m: RoundMode;
}

function key(): Buffer {
  return createHash("sha256")
    .update(process.env.GAME_SECRET ?? "dev-secret-change-me")
    .digest();
}

export function sealRound(payload: RoundTokenPayload): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const ct = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, ct]).toString("base64url");
}

export function openRound(token: string): RoundTokenPayload | null {
  try {
    const raw = Buffer.from(token, "base64url");
    if (raw.length < 29) return null;
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const ct = raw.subarray(28);
    const decipher = createDecipheriv("aes-256-gcm", key(), iv);
    decipher.setAuthTag(tag);
    const json = Buffer.concat([decipher.update(ct), decipher.final()]).toString("utf8");
    const p = JSON.parse(json) as RoundTokenPayload;
    if (typeof p.f !== "string" || typeof p.r !== "number" || typeof p.t !== "number") return null;
    if (p.m !== "practice" && p.m !== "room") return null;
    if (p.r < 1 || p.r > 10) return null;
    return p;
  } catch {
    return null;
  }
}
