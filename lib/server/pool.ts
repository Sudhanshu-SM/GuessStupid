import "server-only";
import { ALL_SUBJECTS, poolOf } from "@/content";
import type { Figure } from "@/types/game";
import { isGenreId, type GenreId, type PoolId } from "@/types/genres";

export function figureById(id: string): Figure | null {
  return ALL_SUBJECTS.find((s) => s.figure.id === id)?.figure ?? null;
}

/** The genre a subject belongs to, for genre-scoped autocomplete and proximity. */
export function genreOfFigure(id: string): GenreId | null {
  return ALL_SUBJECTS.find((s) => s.figure.id === id)?.genre ?? null;
}

export function poolFigures(pool: PoolId): Figure[] {
  if (pool === "all") return ALL_SUBJECTS.map((s) => s.figure);
  return poolOf(pool);
}

export function isValidPool(pool: string): pool is PoolId {
  return pool === "all" || isGenreId(pool);
}

/** Random subject from a pool, optionally avoiding the previous one. */
export function randomFigure(pool: PoolId, excludeId?: string): Figure | null {
  let candidates = poolFigures(pool);
  if (candidates.length === 0) return null;
  if (excludeId && candidates.length > 1) candidates = candidates.filter((f) => f.id !== excludeId);
  return candidates[Math.floor(Math.random() * candidates.length)];
}
