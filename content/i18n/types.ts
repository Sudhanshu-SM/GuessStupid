/** Shapes for translated game content. Safe to import anywhere (pure types). */

export interface FigureL10n {
  /** Exactly 5 hints, same ladder as the English original (vague → precise). */
  hints: [string, string, string, string, string];
  bio: string;
}

/** Figure id → translation, for one genre in one locale. */
export type GenreL10n = Record<string, FigureL10n>;
