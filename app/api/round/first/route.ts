import { NextRequest, NextResponse } from "next/server";
import { localizeFigure } from "@/content/i18n";
import { MAX_HINTS } from "@/lib/config";
import { figureById } from "@/lib/server/pool";
import { openRound } from "@/lib/server/roundToken";
import { parseLocale } from "@/types/i18n";

export const runtime = "nodejs";

/**
 * Re-localize the hints already revealed for a round (challenge links and
 * room broadcasts deliver hints in the sender's language; receivers call this
 * to get them in their own). Returns hints 1..r — never more than the token
 * has already paid for.
 */
export async function POST(req: NextRequest) {
  let body: { token?: string; locale?: string };
  try {
    body = (await req.json()) as { token?: string; locale?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const p = typeof body.token === "string" ? openRound(body.token) : null;
  if (!p) return NextResponse.json({ error: "Invalid token" }, { status: 400 });

  const figure = figureById(p.f);
  if (!figure) return NextResponse.json({ error: "Unknown figure" }, { status: 400 });

  const localized = localizeFigure(figure, parseLocale(body.locale));
  return NextResponse.json({
    hints: localized.hints.slice(0, Math.min(p.r, MAX_HINTS)),
    category: localized.category,
  });
}
