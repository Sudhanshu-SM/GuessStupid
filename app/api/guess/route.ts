import { NextRequest, NextResponse } from "next/server";
import { MAX_HINTS } from "@/lib/config";
import { utcDateKey } from "@/lib/dates";
import { matchesAny } from "@/lib/match";
import { DAILY_SLOTS, getDailyFigure } from "@/lib/server/daily";
import { recordResultDb } from "@/lib/server/db";
import { proximityFeedback } from "@/lib/server/proximity";
import { signProgress, verifyProgress } from "@/lib/server/token";
import { localizeFigure } from "@/content/i18n";
import type { GuessResponse } from "@/types/game";
import { parseLocale } from "@/types/i18n";

export const runtime = "nodejs";

interface GuessRequestBody {
  guess?: string;
  /** True = reveal the next hint without guessing (costs the same as a wrong guess). */
  pass?: boolean;
  token?: string;
  /** Which of today's five challenges (0–4). */
  slot?: number;
  /** Anonymous device id — lets us record today's result for global stats. */
  deviceId?: string;
  /** UI language — hints and the answer bio come back localized. */
  locale?: string;
}

export async function POST(req: NextRequest) {
  let body: GuessRequestBody;
  try {
    body = (await req.json()) as GuessRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const slot = typeof body.slot === "number" ? body.slot : 0;
  if (!Number.isInteger(slot) || slot < 0 || slot >= DAILY_SLOTS) {
    return NextResponse.json({ error: "Invalid slot" }, { status: 400 });
  }

  const dateKey = utcDateKey();
  // Matching uses canonical names/aliases; only hints and bio are localized.
  const figure = localizeFigure(getDailyFigure(dateKey, slot), parseLocale(body.locale));
  let wrong = verifyProgress(body.token, dateKey, slot);

  const answer = {
    name: figure.name,
    bio: figure.bio,
    era: figure.era,
    wiki: figure.wiki,
  };

  const maybeRecord = (won: boolean, hintsUsed: number) => {
    if (typeof body.deviceId !== "string") return Promise.resolve();
    return recordResultDb(dateKey, slot, body.deviceId, won, hintsUsed);
  };

  if (!body.pass) {
    const guess = (body.guess ?? "").slice(0, 80);
    if (!guess.trim()) {
      return NextResponse.json({ error: "Empty guess" }, { status: 400 });
    }
    if (matchesAny(guess, [figure.name, ...figure.aliases])) {
      const hintsUsed = Math.min(wrong + 1, MAX_HINTS);
      await maybeRecord(true, hintsUsed);
      const res: GuessResponse = { status: "won", correct: true, hintsUsed, answer };
      return NextResponse.json(res);
    }
  }

  // Wrong guess or pass: consume a hint.
  wrong += 1;

  if (wrong >= MAX_HINTS) {
    await maybeRecord(false, MAX_HINTS);
    const res: GuessResponse = { status: "lost", correct: false, hintsUsed: MAX_HINTS, answer };
    return NextResponse.json(res);
  }

  const res: GuessResponse = {
    status: "playing",
    correct: false,
    hintsUsed: wrong + 1,
    nextHint: figure.hints[wrong],
    token: signProgress(dateKey, slot, wrong),
  };
  // Recognized-but-wrong guess: tell the player how close they were.
  if (!body.pass && body.guess) {
    const feedback = proximityFeedback(body.guess.slice(0, 80), figure);
    if (feedback) res.feedback = feedback;
  }
  return NextResponse.json(res);
}
