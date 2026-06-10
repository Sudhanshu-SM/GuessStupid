import "server-only";
import { matchesAny } from "@/lib/match";
import { genreOfFigure, poolFigures } from "@/lib/server/pool";
import type { Figure, GuessFeedback } from "@/types/game";

/**
 * Proximity feedback: when a wrong guess matches a subject in the answer's
 * genre pool, tell the player how close they were (category / region / era
 * direction). Computed server-side only — the answer never reaches the client.
 */

/** Extract an approximate year from an era label like "c. 304–232 BC" or "1975". */
export function birthYearOf(era: string): number | null {
  const m = era.match(/\d+/);
  if (!m) return null;
  const year = parseInt(m[0], 10);
  return /bc\b/i.test(era) ? -year : year;
}

/** Find the subject a guess refers to within a pool, if any (name or alias, typo-tolerant). */
export function findFigureByGuess(guess: string, pool: Figure[]): Figure | null {
  for (const f of pool) {
    if (matchesAny(guess, [f.name, ...f.aliases])) return f;
  }
  return null;
}

/** Round a year gap to the nearest 50, with a floor of 50. */
function roundGap(diff: number): number {
  return Math.max(50, Math.round(Math.abs(diff) / 50) * 50);
}

/**
 * Compare a wrong guess against the answer, within the answer's genre pool.
 * Returns null when the guess doesn't match any known subject (free text)
 * or matches the answer itself.
 */
export function proximityFeedback(guess: string, answer: Figure): GuessFeedback | null {
  const genre = genreOfFigure(answer.id);
  const pool = genre ? poolFigures(genre) : [];
  const guessed = findFigureByGuess(guess, pool);
  if (!guessed || guessed.id === answer.id) return null;

  const gBirth = birthYearOf(guessed.era);
  const aBirth = birthYearOf(answer.era);

  let era: GuessFeedback["era"] = "same";
  let yearsApart: number | undefined;
  if (gBirth !== null && aBirth !== null && Math.abs(aBirth - gBirth) >= 50) {
    era = aBirth < gBirth ? "earlier" : "later";
    yearsApart = roundGap(aBirth - gBirth);
  }

  return {
    guessName: guessed.name,
    sameCategory: guessed.category === answer.category,
    sameRegion: guessed.region === answer.region,
    era,
    ...(yearsApart !== undefined ? { yearsApart } : {}),
  };
}
