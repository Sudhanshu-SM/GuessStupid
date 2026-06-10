import { NextRequest, NextResponse } from "next/server";
import { MAX_HINTS } from "@/lib/config";
import { matchesAny } from "@/lib/match";
import { figureById } from "@/lib/server/pool";
import { proximityFeedback } from "@/lib/server/proximity";
import { openRound, sealRound } from "@/lib/server/roundToken";
import { localizeFigure } from "@/content/i18n";
import type { Figure } from "@/types/game";
import { parseLocale } from "@/types/i18n";
import type { RoundAnswer, RoundGuessResponse } from "@/types/round";

export const runtime = "nodejs";

interface Body {
  token?: string;
  guess?: string;
  giveup?: boolean;
  /** UI language — hints and the answer bio come back localized. */
  locale?: string;
}

function answerOf(figure: Figure): RoundAnswer {
  return { id: figure.id, name: figure.name, bio: figure.bio, era: figure.era, wiki: figure.wiki };
}

/** Fresh practice token for the same figure — lets the player challenge a friend. */
function challengeTokenOf(figure: Figure): string {
  return sealRound({ f: figure.id, r: 1, t: Date.now(), m: "practice" });
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const p = typeof body.token === "string" ? openRound(body.token) : null;
  if (!p) return NextResponse.json({ error: "Invalid token" }, { status: 400 });

  const canonical = figureById(p.f);
  if (!canonical) return NextResponse.json({ error: "Unknown figure" }, { status: 400 });
  // Matching uses canonical names/aliases; only hints and bio are localized.
  const figure = localizeFigure(canonical, parseLocale(body.locale));

  if (body.giveup) {
    const res: RoundGuessResponse = {
      status: "lost",
      correct: false,
      hintsUsed: p.r,
      answer: answerOf(figure),
      challengeToken: challengeTokenOf(figure),
    };
    return NextResponse.json(res);
  }

  const guess = (body.guess ?? "").slice(0, 80);
  if (!guess.trim()) return NextResponse.json({ error: "Empty guess" }, { status: 400 });

  if (matchesAny(guess, [figure.name, ...figure.aliases])) {
    const res: RoundGuessResponse = {
      status: "won",
      correct: true,
      hintsUsed: p.r,
      answer: answerOf(figure),
      challengeToken: challengeTokenOf(figure),
    };
    if (p.m === "room") {
      const seconds = Math.max(0, Math.floor((Date.now() - p.t) / 1000));
      res.seconds = seconds;
      res.score = (MAX_HINTS + 1 - p.r) * 100 + Math.max(0, 60 - seconds);
    }
    return NextResponse.json(res);
  }

  // Wrong guess.
  if (p.m === "practice") {
    if (p.r >= MAX_HINTS) {
      const res: RoundGuessResponse = {
        status: "lost",
        correct: false,
        hintsUsed: MAX_HINTS,
        answer: answerOf(figure),
        challengeToken: challengeTokenOf(figure),
      };
      return NextResponse.json(res);
    }
    const next = { ...p, r: p.r + 1 };
    const res: RoundGuessResponse = {
      status: "playing",
      correct: false,
      hintsUsed: next.r,
      nextHint: figure.hints[p.r],
      token: sealRound(next),
    };
    const feedback = proximityFeedback(guess, figure);
    if (feedback) res.feedback = feedback;
    return NextResponse.json(res);
  }

  // Room mode: hints are revealed on the host's timer, not by wrong guesses.
  const res: RoundGuessResponse = {
    status: "playing",
    correct: false,
    hintsUsed: p.r,
    token: body.token,
  };
  const feedback = proximityFeedback(guess, figure);
  if (feedback) res.feedback = feedback;
  return NextResponse.json(res);
}
