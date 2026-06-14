import "server-only";
import { poolOf } from "@/content";
import { localizeFigure } from "@/content/i18n";
import { LAUNCH_DATE_UTC } from "@/lib/config";
import { epochDay, utcDateKey } from "@/lib/dates";
import type { DailySetPublic, DailySlotPublic, Figure } from "@/types/game";
import { GENRES, genreLabel, type GenreId } from "@/types/genres";
import { DEFAULT_LOCALE, type Locale } from "@/types/i18n";

export const DAILY_SLOTS = 5;

/**
 * Deterministic daily selection. Each day gets DAILY_SLOTS challenges, each
 * from a different genre:
 *  - Genres: a seeded permutation of the genre list, read in windows of 5 —
 *    the window slides by 5 every day, so genres rotate evenly and a day never
 *    repeats a genre.
 *  - Subject within a genre: a seeded permutation of that genre's pool,
 *    indexed by day. Same answers for every player worldwide.
 * Changing a SEED reshuffles the schedule.
 */
const SUBJECT_SEED = 0x6055e5;
const GENRE_SEED = 0x9e3779;

function mulberry32(a: number): () => number {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function permutation(n: number, seed: number): number[] {
  const rand = mulberry32(seed);
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Seed the per-genre subject permutation differently for each genre. */
function genreSeed(genre: GenreId): number {
  let h = SUBJECT_SEED;
  for (let i = 0; i < genre.length; i++) h = (Math.imul(h, 31) + genre.charCodeAt(i)) | 0;
  return h;
}

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/** The genre of a given slot (0–4) on a given day. */
export function getDailyGenre(dateKey: string, slot: number): GenreId {
  const perm = permutation(GENRES.length, GENRE_SEED);
  const day = epochDay(dateKey);
  // A window of DAILY_SLOTS consecutive permutation positions — always 5 distinct genres.
  return GENRES[perm[mod(day * DAILY_SLOTS + slot, GENRES.length)]].id;
}

/** The answer for a given slot (0–4) on a given day. */
export function getDailyFigure(dateKey: string, slot: number): Figure {
  const genre = getDailyGenre(dateKey, slot);
  const pool = poolOf(genre);
  const perm = permutation(pool.length, genreSeed(genre));
  const day = epochDay(dateKey);
  return pool[perm[mod(day, pool.length)]];
}

export function getPuzzleNumber(dateKey: string = utcDateKey()): number {
  return epochDay(dateKey) - epochDay(LAUNCH_DATE_UTC) + 1;
}

/** Public data for one slot — hint 1 only, never the answer. */
export function getDailySlotPublic(
  dateKey: string,
  slot: number,
  locale: Locale = DEFAULT_LOCALE,
): DailySlotPublic {
  const genre = getDailyGenre(dateKey, slot);
  const figure = localizeFigure(getDailyFigure(dateKey, slot), locale);
  return {
    slot,
    genre,
    genreLabel: genreLabel(genre),
    puzzleNumber: getPuzzleNumber(dateKey),
    dateKey,
    firstHint: figure.hints[0],
    category: figure.category,
    image: figure.image,
  };
}

/** The full daily set: five challenges, each from a different genre. */
export function getDailySetPublic(
  dateKey: string = utcDateKey(),
  locale: Locale = DEFAULT_LOCALE,
): DailySetPublic {
  return {
    puzzleNumber: getPuzzleNumber(dateKey),
    dateKey,
    slots: Array.from({ length: DAILY_SLOTS }, (_, slot) =>
      getDailySlotPublic(dateKey, slot, locale),
    ),
  };
}
