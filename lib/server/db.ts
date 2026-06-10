import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { DailyAggregate } from "@/lib/percentile";

/**
 * Server-side Supabase access for global stats. Everything here is best-effort:
 * if Supabase isn't configured or a call fails, the game keeps working without
 * global stats.
 */

function client() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function recordResultDb(
  dateKey: string,
  slot: number,
  deviceId: string,
  won: boolean,
  hintsUsed: number,
): Promise<void> {
  const sb = client();
  if (!sb || !UUID_RE.test(deviceId)) return;
  try {
    await sb.rpc("record_result", {
      p_date: dateKey,
      p_slot: slot,
      p_device: deviceId,
      p_won: won,
      p_hints: hintsUsed,
    });
  } catch {
    /* best-effort */
  }
}

export async function dailyAggregateDb(dateKey: string, slot: number): Promise<DailyAggregate | null> {
  const sb = client();
  if (!sb) return null;
  try {
    const { data, error } = await sb.rpc("daily_aggregate", { p_date: dateKey, p_slot: slot });
    if (error || !data) return null;
    const agg = data as { players?: number; wins?: number; dist?: number[] };
    if (typeof agg.players !== "number") return null;
    return {
      players: agg.players,
      wins: agg.wins ?? 0,
      dist: Array.isArray(agg.dist) ? agg.dist : [0, 0, 0, 0, 0],
    };
  } catch {
    return null;
  }
}
