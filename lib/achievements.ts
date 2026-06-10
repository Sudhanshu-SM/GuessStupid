import type { Stats } from "@/lib/stats";

/**
 * Client-side achievements in localStorage (no accounts yet — mirrors how
 * streaks/stats work). Call `awardEvent` at game moments; it returns any
 * newly unlocked achievements so the caller can show an unlock toast.
 */

export interface AchievementDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
  /** For count-based achievements: the target, shown as progress. */
  goal?: number;
  /** Reads current progress toward `goal` from stats/counters. */
  progress?: (stats: Stats | null, counters: Counters) => number;
}

export interface Counters {
  /** Solo Play wins (storage key kept from the old "practice" name). */
  practiceWins: number;
  challengeWins: number;
  roomWins: number;
}

export interface AchState {
  /** id → ISO date unlocked. */
  unlocked: Record<string, string>;
  counters: Counters;
}

export type AchEvent =
  | { type: "daily"; won: boolean; hintsUsed: number; stats: Stats }
  | { type: "perfectDay" }
  | { type: "practiceWin" }
  | { type: "challengeWin" }
  | { type: "roomWin" }
  | { type: "share" };

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "first-win", name: "Initiate", desc: "Win your first daily puzzle", icon: "🏛️" },
  { id: "oracle", name: "Oracle", desc: "Solve a daily on the very first hint", icon: "🔮" },
  { id: "scholar", name: "Scholar", desc: "Solve a daily in 2 hints or fewer", icon: "📜" },
  { id: "photo-finish", name: "Photo Finish", desc: "Win on the fifth and final hint", icon: "⏳" },
  {
    id: "streak-3", name: "Hat-Trick", desc: "Reach a 3-day streak", icon: "🎩",
    goal: 3, progress: (s) => s?.currentStreak ?? 0,
  },
  {
    id: "streak-7", name: "Week of Wisdom", desc: "Reach a 7-day streak", icon: "📅",
    goal: 7, progress: (s) => s?.currentStreak ?? 0,
  },
  {
    id: "streak-30", name: "Iron Streak", desc: "Reach a 30-day streak", icon: "⚔️",
    goal: 30, progress: (s) => s?.currentStreak ?? 0,
  },
  {
    id: "wins-10", name: "Historian", desc: "Win 10 daily puzzles", icon: "🏺",
    goal: 10, progress: (s) => s?.won ?? 0,
  },
  {
    id: "wins-50", name: "Archivist", desc: "Win 50 daily puzzles", icon: "🗝️",
    goal: 50, progress: (s) => s?.won ?? 0,
  },
  {
    id: "wins-100", name: "Centurion", desc: "Win 100 daily puzzles", icon: "🛡️",
    goal: 100, progress: (s) => s?.won ?? 0,
  },
  {
    id: "practice-10", name: "Bookworm", desc: "Win 10 Solo Play rounds", icon: "📚",
    goal: 10, progress: (_s, c) => c.practiceWins,
  },
  { id: "perfect-day", name: "Clean Sweep", desc: "Solve all five daily challenges in one day", icon: "🧹" },
  { id: "duelist", name: "Duelist", desc: "Beat a friend's challenge", icon: "🤺" },
  { id: "arena", name: "Champion of the Arena", desc: "Finish first in a multiplayer room", icon: "🏆" },
  { id: "town-crier", name: "Town Crier", desc: "Share a result", icon: "📣" },
];

const KEY = "gs-achv-v1";

function emptyState(): AchState {
  return {
    unlocked: {},
    counters: { practiceWins: 0, challengeWins: 0, roomWins: 0 },
  };
}

export function loadAchievements(): AchState {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<AchState>;
    return {
      unlocked: parsed.unlocked ?? {},
      counters: { ...emptyState().counters, ...parsed.counters },
    };
  } catch {
    return emptyState();
  }
}

function save(state: AchState): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* best-effort */
  }
}

/** Apply a game event; persist and return newly unlocked achievements. */
export function awardEvent(ev: AchEvent): AchievementDef[] {
  const state = loadAchievements();
  const earned = new Set<string>();

  const unlock = (id: string) => {
    if (!state.unlocked[id]) {
      state.unlocked[id] = new Date().toISOString();
      earned.add(id);
    }
  };

  switch (ev.type) {
    case "daily": {
      if (ev.won) {
        unlock("first-win");
        if (ev.hintsUsed === 1) unlock("oracle");
        if (ev.hintsUsed <= 2) unlock("scholar");
        if (ev.hintsUsed === 5) unlock("photo-finish");
        if (ev.stats.won >= 10) unlock("wins-10");
        if (ev.stats.won >= 50) unlock("wins-50");
        if (ev.stats.won >= 100) unlock("wins-100");
        if (ev.stats.currentStreak >= 3) unlock("streak-3");
        if (ev.stats.currentStreak >= 7) unlock("streak-7");
        if (ev.stats.currentStreak >= 30) unlock("streak-30");
      }
      break;
    }
    case "perfectDay":
      unlock("perfect-day");
      break;
    case "practiceWin":
      state.counters.practiceWins += 1;
      if (state.counters.practiceWins >= 10) unlock("practice-10");
      break;
    case "challengeWin":
      state.counters.challengeWins += 1;
      unlock("duelist");
      break;
    case "roomWin":
      state.counters.roomWins += 1;
      unlock("arena");
      break;
    case "share":
      unlock("town-crier");
      break;
  }

  save(state);
  return ACHIEVEMENTS.filter((a) => earned.has(a.id));
}
