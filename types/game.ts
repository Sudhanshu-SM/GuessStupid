import type { GenreId } from "@/types/genres";

/**
 * Subject class within a genre — e.g. "scientist" for famous people,
 * "bollywood-movie" for Bollywood films. Shown on the case header and
 * compared for proximity feedback. Free-form by design: each genre
 * defines its own classes.
 */
export type Category = string;

export type Region =
  | "Europe"
  | "Asia"
  | "Africa"
  | "North America"
  | "South America"
  | "Middle East"
  | "Oceania"
  | "Global";

/**
 * Optional visual clue shown with the case. It's part of the puzzle (safe to
 * send to the client), never the answer reveal. Use stylised / partial art so
 * the picture hints without giving the answer away outright.
 */
export interface FigureImage {
  /** Path under /public, e.g. "/clues/hot-topics/six-seven.svg". */
  src: string;
  /** Accessible description — must NOT name or spell out the answer. */
  alt: string;
}

/** A guessable subject — a person, movie, place, incident, character, or song. */
export interface Figure {
  /** Stable slug, never reused. */
  id: string;
  /** Canonical display name. */
  name: string;
  /** Accepted alternative answers (matched after normalization). */
  aliases: string[];
  category: Category;
  region: Region;
  /** Rough era label shown on the answer reveal (a year, range, or epoch). */
  era: string;
  /** 1 = easy, 2 = medium, 3 = hard. */
  difficulty: 1 | 2 | 3;
  /** Optional tags, e.g. "india". */
  tags?: string[];
  /** Optional visual clue shown alongside the hints. */
  image?: FigureImage;
  /** Exactly 5 hints, vague → precise (see PLAN.md hint ladder). */
  hints: [string, string, string, string, string];
  /** One-line bio for the answer reveal. */
  bio: string;
  wiki: string;
}

/** One of the day's five challenges as sent to the client — never includes the answer. */
export interface DailySlotPublic {
  /** 0–4: which of today's five challenges this is. */
  slot: number;
  genre: GenreId;
  genreLabel: string;
  puzzleNumber: number;
  dateKey: string; // YYYY-MM-DD (UTC)
  firstHint: string;
  category: Category;
  /** Optional visual clue for this challenge. */
  image?: FigureImage;
}

/** The full daily set: five challenges, each from a different genre. */
export interface DailySetPublic {
  puzzleNumber: number;
  dateKey: string;
  slots: DailySlotPublic[];
}

export type GuessStatus = "playing" | "won" | "lost";

/**
 * Server-computed comparison between a wrong (but recognized) guess and the
 * answer. Deliberately coarse — it's a designed game mechanic, not a leak:
 * it names the guess, never the answer's attributes beyond same/different.
 */
export interface GuessFeedback {
  /** Canonical name of the subject the guess matched. */
  guessName: string;
  sameCategory: boolean;
  sameRegion: boolean;
  /** Where the answer sits in time relative to the guess. */
  era: "earlier" | "later" | "same";
  /** Approximate year gap, rounded to the nearest 50. Absent when era is "same". */
  yearsApart?: number;
}

export interface GuessResponse {
  status: GuessStatus;
  /** Hints consumed so far (= squares in the share grid). */
  hintsUsed: number;
  /** Present while playing: the newly revealed hint. */
  nextHint?: string;
  /** Signed progress token the client must echo back. */
  token?: string;
  /** Present on won/lost. */
  answer?: {
    name: string;
    bio: string;
    era: string;
    wiki: string;
  };
  /** True when the submitted guess was correct. */
  correct: boolean;
  /** Present on a wrong guess that matched a known figure: how close it was. */
  feedback?: GuessFeedback;
}
