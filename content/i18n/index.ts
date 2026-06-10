import "server-only";
import type { Figure } from "@/types/game";
import type { Locale } from "@/types/i18n";
import type { FigureL10n } from "./types";
import { HI } from "./hi";
import { BN } from "./bn";
import { ES } from "./es";
import { JA } from "./ja";
import { OR } from "./or";
import { FR } from "./fr";
import { DE } from "./de";

/**
 * Translated hints/bios per locale, keyed by figure id. English lives in
 * content/genres (the canonical source); names, aliases, eras, and wiki links
 * stay canonical in every language. Missing entries fall back to English —
 * a partially translated locale degrades gracefully, never crashes.
 */
const CONTENT: Partial<Record<Locale, Record<string, FigureL10n>>> = {
  hi: HI,
  bn: BN,
  es: ES,
  ja: JA,
  or: OR,
  fr: FR,
  de: DE,
};

/** The figure with hints and bio swapped to `locale` (English fallback). */
export function localizeFigure(figure: Figure, locale: Locale): Figure {
  const entry = CONTENT[locale]?.[figure.id];
  if (!entry) return figure;
  return { ...figure, hints: entry.hints, bio: entry.bio };
}
