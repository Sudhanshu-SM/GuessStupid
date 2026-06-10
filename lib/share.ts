import { GAME_NAME, GAME_URL, MAX_HINTS } from "@/lib/config";

/** Emoji result grid: one red square per hint consumed, green for the winning hint. */
export function shareSquares(won: boolean, hintsUsed: number): string {
  if (!won) return "🟥".repeat(MAX_HINTS);
  return "🟥".repeat(Math.max(0, hintsUsed - 1)) + "🟩";
}

/** Share text for a single daily challenge, e.g. "GuessStupid #42 · Bollywood Movies 3/5". */
export function buildShareText(
  puzzleNumber: number,
  genreLabel: string,
  won: boolean,
  hintsUsed: number,
): string {
  const score = won ? `${hintsUsed}/${MAX_HINTS}` : `X/${MAX_HINTS}`;
  return `${GAME_NAME} #${puzzleNumber} · ${genreLabel} ${score}\n${shareSquares(won, hintsUsed)}\n${GAME_URL}`;
}

/**
 * Share text for the whole day: one row per challenge.
 * `summary` is the localized "{n}/{total} cases closed" line (see share.daySummary).
 */
export function buildDailySummaryText(
  puzzleNumber: number,
  rows: { genreLabel: string; won: boolean; hintsUsed: number }[],
  summary: string,
): string {
  const grid = rows
    .map((r) => `${shareSquares(r.won, r.hintsUsed)} ${r.genreLabel}`)
    .join("\n");
  return `${GAME_NAME} #${puzzleNumber} — ${summary}\n${grid}\n${GAME_URL}`;
}
