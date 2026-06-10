import { NextRequest, NextResponse } from "next/server";
import { poolFigures } from "@/lib/server/pool";
import { isGenreId } from "@/types/genres";

/**
 * Canonical names for the guess autocomplete, optionally scoped to a genre
 * (?genre=bollywood-movies). Public by design — names never reveal the answer.
 */
export const revalidate = 3600;

export async function GET(req: NextRequest) {
  const genre = req.nextUrl.searchParams.get("genre");
  const pool = genre && isGenreId(genre) ? poolFigures(genre) : poolFigures("all");
  const names = Array.from(new Set(pool.map((f) => f.name))).sort((a, b) => a.localeCompare(b));
  return NextResponse.json({ names });
}
