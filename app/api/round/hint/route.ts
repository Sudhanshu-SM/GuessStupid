import { NextRequest, NextResponse } from "next/server";
import { MAX_HINTS } from "@/lib/config";
import { figureById } from "@/lib/server/pool";
import { openRound, sealRound } from "@/lib/server/roundToken";
import { localizeFigure } from "@/content/i18n";
import { parseLocale } from "@/types/i18n";
import type { RoundHintResponse } from "@/types/round";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: { token?: string; locale?: string };
  try {
    body = (await req.json()) as { token?: string; locale?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const p = typeof body.token === "string" ? openRound(body.token) : null;
  if (!p) return NextResponse.json({ error: "Invalid token" }, { status: 400 });
  if (p.r >= MAX_HINTS) {
    return NextResponse.json({ error: "All hints already revealed" }, { status: 400 });
  }

  const canonical = figureById(p.f);
  if (!canonical) return NextResponse.json({ error: "Unknown figure" }, { status: 400 });
  const figure = localizeFigure(canonical, parseLocale(body.locale));

  const next = { ...p, r: p.r + 1 };
  const res: RoundHintResponse = {
    hint: figure.hints[p.r],
    token: sealRound(next),
    hintsUsed: next.r,
  };
  return NextResponse.json(res);
}
