import type { DailySlotPublic, GuessFeedback, GuessStatus } from "@/types/game";

/**
 * Per-slot progress for today's five challenges, in localStorage.
 * One store per day — a new day starts a fresh record.
 */

export interface GuessEntry {
  text: string;
  pass: boolean;
}

export interface SlotState {
  dateKey: string;
  slot: number;
  puzzleNumber: number;
  /** Revealed hint texts, in order. */
  hints: string[];
  guesses: GuessEntry[];
  token?: string;
  status: GuessStatus;
  hintsUsed: number;
  answer?: { name: string; bio: string; era: string; wiki: string };
  /** Proximity feedback for the latest recognized wrong guess. */
  feedback?: GuessFeedback | null;
}

interface DayStore {
  dateKey: string;
  slots: Record<number, SlotState>;
}

const KEY = "gs-days-v2";

export function freshSlotState(puzzle: DailySlotPublic): SlotState {
  return {
    dateKey: puzzle.dateKey,
    slot: puzzle.slot,
    puzzleNumber: puzzle.puzzleNumber,
    hints: [puzzle.firstHint],
    guesses: [],
    status: "playing",
    hintsUsed: 1,
    feedback: null,
  };
}

function loadStore(dateKey: string): DayStore {
  if (typeof window === "undefined") return { dateKey, slots: {} };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DayStore;
      if (parsed.dateKey === dateKey && parsed.slots) return parsed;
    }
  } catch {
    /* corrupted storage — start fresh */
  }
  return { dateKey, slots: {} };
}

export function loadSlotState(dateKey: string, slot: number): SlotState | null {
  const state = loadStore(dateKey).slots[slot];
  return state && Array.isArray(state.hints) ? state : null;
}

export function saveSlotState(state: SlotState): void {
  try {
    const store = loadStore(state.dateKey);
    store.slots[state.slot] = state;
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* storage blocked — progress just won't survive refresh */
  }
}

export interface SlotSummary {
  status: GuessStatus;
  hintsUsed: number;
  started: boolean;
}

/** Status of every slot today — for the daily hub's case cards. */
export function loadSlotSummaries(dateKey: string, slotCount: number): SlotSummary[] {
  const store = loadStore(dateKey);
  return Array.from({ length: slotCount }, (_, i) => {
    const s = store.slots[i];
    if (!s) return { status: "playing" as GuessStatus, hintsUsed: 0, started: false };
    return { status: s.status, hintsUsed: s.hintsUsed, started: true };
  });
}
