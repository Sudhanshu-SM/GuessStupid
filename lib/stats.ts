import { epochDay, prevDateKey } from "@/lib/dates";
import { MAX_HINTS } from "@/lib/config";

/**
 * Client-side stats stored in localStorage. Streaks count consecutive UTC days
 * with at least one daily win — with one free "streak freeze" per 7 days that
 * forgives a single missed day.
 */

export interface Stats {
  played: number;
  won: number;
  currentStreak: number;
  bestStreak: number;
  lastPlayedDate: string | null;
  lastWonDate: string | null;
  /** hintDist[i] = wins that used i+1 hints. */
  hintDist: number[];
  /** Date the last streak freeze was consumed, if any. */
  freezeUsedAt?: string | null;
}

const KEY = "gs-stats-v1";

export function emptyStats(): Stats {
  return {
    played: 0,
    won: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastPlayedDate: null,
    lastWonDate: null,
    hintDist: Array(MAX_HINTS).fill(0),
    freezeUsedAt: null,
  };
}

export function loadStats(): Stats {
  if (typeof window === "undefined") return emptyStats();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyStats();
    const parsed = JSON.parse(raw) as Partial<Stats>;
    return { ...emptyStats(), ...parsed, hintDist: parsed.hintDist ?? Array(MAX_HINTS).fill(0) };
  } catch {
    return emptyStats();
  }
}

function saveStats(stats: Stats): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(stats));
  } catch {
    // Storage full or blocked — stats are best-effort.
  }
}

/**
 * Record one finished daily challenge. Called up to 5× per day (once per
 * challenge): `played` counts days (not challenges), `won`/`hintDist` count
 * every solved challenge, and the streak counts consecutive days with at
 * least one win — so a single loss never breaks a day you won something on.
 */
export function recordResult(dateKey: string, won: boolean, hintsUsed: number): Stats {
  const stats = loadStats();

  if (stats.lastPlayedDate !== dateKey) stats.played += 1;

  if (won) {
    stats.won += 1;
    const i = Math.min(Math.max(hintsUsed, 1), MAX_HINTS) - 1;
    stats.hintDist[i] += 1;

    // Streak advances once per day, on the first win of the day.
    if (stats.lastWonDate !== dateKey) {
      const yesterday = prevDateKey(dateKey);
      const dayBeforeThat = prevDateKey(yesterday);
      const freezeAvailable =
        !stats.freezeUsedAt || epochDay(dateKey) - epochDay(stats.freezeUsedAt) >= 7;
      if (stats.lastWonDate === yesterday) {
        stats.currentStreak += 1;
      } else if (stats.lastWonDate === dayBeforeThat && stats.currentStreak > 0 && freezeAvailable) {
        // Missed exactly one day: a streak freeze silently saves the run.
        stats.currentStreak += 1;
        stats.freezeUsedAt = dateKey;
      } else {
        stats.currentStreak = 1;
      }
      stats.bestStreak = Math.max(stats.bestStreak, stats.currentStreak);
      stats.lastWonDate = dateKey;
    }
  }

  stats.lastPlayedDate = dateKey;
  saveStats(stats);
  return stats;
}
