/** Aggregate stats for one day's puzzle. Pure types/math — client-safe. */

export interface DailyAggregate {
  players: number;
  wins: number;
  /** dist[i] = winners who used i+1 hints. */
  dist: number[];
}

/**
 * Percentage of today's players you beat (lost players + winners who needed
 * more hints). Null when there's not enough data or you lost.
 */
export function percentBeaten(
  agg: DailyAggregate | null,
  won: boolean,
  hintsUsed: number,
): number | null {
  if (!agg || agg.players < 2 || !won) return null;
  let beaten = agg.players - agg.wins;
  for (let i = hintsUsed; i < agg.dist.length; i++) {
    beaten += agg.dist[i] ?? 0;
  }
  return Math.round((beaten / agg.players) * 100);
}
