import { MAX_HINTS } from "@/lib/config";
import { getStoredLocale } from "@/lib/locale";
import type { BoardAction, BoardResult } from "@/components/RoundBoard";
import type { FigureImage } from "@/types/game";
import type { GenreId } from "@/types/genres";
import type { RoundGuessResponse, RoundHintResponse } from "@/types/round";

/** Client transport for round-token games (solo play + challenges). */

async function post<T>(url: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...body, locale: getStoredLocale() }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error ?? `Request failed (${res.status})`);
  }
  return (await res.json()) as T;
}

export async function sendRoundAction(
  action: BoardAction,
  token: string | undefined,
  hintsUsed: number,
): Promise<BoardResult> {
  if (!token) return { status: "playing", hintsUsed, error: "Missing round token" };

  if (action.pass) {
    if (hintsUsed >= MAX_HINTS) {
      const r = await post<RoundGuessResponse>("/api/round/guess", { token, giveup: true });
      return r;
    }
    const r = await post<RoundHintResponse>("/api/round/hint", { token });
    return { status: "playing", hintsUsed: r.hintsUsed, nextHint: r.hint, token: r.token };
  }

  return post<RoundGuessResponse>("/api/round/guess", { token, guess: action.guess });
}

export interface NewRound {
  token: string;
  hint: string;
  category: string;
  genre: GenreId;
  genreLabel: string;
  image?: FigureImage;
}

export async function startRound(genre: string, excludeId?: string): Promise<NewRound> {
  return post<NewRound>("/api/round/new", { genre, excludeId });
}
