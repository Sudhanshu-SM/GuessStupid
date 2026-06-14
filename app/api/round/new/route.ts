import { NextRequest, NextResponse } from "next/server";
import { localizeFigure } from "@/content/i18n";
import { MAX_HINTS } from "@/lib/config";
import { genreOfFigure, isValidPool, randomFigure } from "@/lib/server/pool";
import { parseLocale } from "@/types/i18n";
import { sealRound, type RoundMode } from "@/lib/server/roundToken";
import { genreLabel, type GenreId } from "@/types/genres";
import type { RoundNewResponse } from "@/types/round";

export const runtime = "nodejs";

interface Body {
  /** A genre id or "all" for everything mixed. */
  genre?: string;
  mode?: string;
  /** Avoid immediately repeating the previous subject in solo play. */
  excludeId?: string;
  /** UI language — the first hint comes back localized. */
  locale?: string;
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    body = {};
  }

  const pool = typeof body.genre === "string" && isValidPool(body.genre) ? body.genre : "all";
  const mode: RoundMode = body.mode === "room" ? "room" : "practice";
  const figure = randomFigure(pool, typeof body.excludeId === "string" ? body.excludeId : undefined);
  if (!figure) {
    return NextResponse.json({ error: "Empty genre pool" }, { status: 400 });
  }

  const genre = genreOfFigure(figure.id) as GenreId;
  const token = sealRound({ f: figure.id, r: 1, t: Date.now(), m: mode });
  const localized = localizeFigure(figure, parseLocale(body.locale));
  const res: RoundNewResponse & { maxHints: number } = {
    token,
    hint: localized.hints[0],
    category: figure.category,
    genre,
    genreLabel: genreLabel(genre),
    image: figure.image,
    maxHints: MAX_HINTS,
  };
  return NextResponse.json(res);
}
