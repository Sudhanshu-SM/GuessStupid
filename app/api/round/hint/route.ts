import { NextRequest, NextResponse } from "next/server";
import { MAX_HINTS } from "@/lib/config";
import { figureById } from "@/lib/server/pool";
import { openRound, sealRound } from "@/lib/server/roundToken";
import type { RoundHintResponse } from "@/types/round";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: { token?: string };
  try {
    body = (await req.json()) as { token?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const p = typeof body.token === "string" ? openRound(body.token) : null;
  if (!p) return NextResponse.json({ error: "Invalid token" }, { status: 400 });
  if (p.r >= MAX_HINTS) {
    return NextResponse.json({ error: "All hints already revealed" }, { status: 400 });
  }

  const figure = figureById(p.f);
  if (!figure) return NextResponse.json({ error: "Unknown figure" }, { status: 400 });

  const next = { ...p, r: p.r + 1 };
  const res: RoundHintResponse = {
    hint: figure.hints[p.r],
    token: sealRound(next),
    hintsUsed: next.r,
  };
  return NextResponse.json(res);
}
