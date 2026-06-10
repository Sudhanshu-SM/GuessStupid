import "server-only";
import type { Figure } from "@/types/game";
import { GENRE_IDS, type GenreId } from "@/types/genres";
import { BOLLYWOOD_ACTORS } from "./genres/bollywood-actors";
import { BOLLYWOOD_MOVIES } from "./genres/bollywood-movies";
import { CARTOONS_ANIME } from "./genres/cartoons-anime";
import { ENGLISH_SONGS } from "./genres/english-songs";
import { FAMOUS_INCIDENTS } from "./genres/famous-incidents";
import { FAMOUS_PEOPLE } from "./genres/famous-people";
import { FAMOUS_PLACES } from "./genres/famous-places";
import { HINDI_SONGS } from "./genres/hindi-songs";
import { HOLLYWOOD_ACTORS } from "./genres/hollywood-actors";
import { HOLLYWOOD_MOVIES } from "./genres/hollywood-movies";
import { INDIAN_MYTHOLOGY } from "./genres/indian-mythology";
import { INDIAN_SOAPS } from "./genres/indian-soaps";
import { SHOW_CHARACTERS } from "./genres/show-characters";
import { SPORTS_STARS } from "./genres/sports-stars";

/**
 * The content registry: one pool of guessable subjects per genre.
 * SERVER-ONLY — answers must never reach the client bundle.
 */
export const POOLS: Record<GenreId, Figure[]> = {
  "famous-people": FAMOUS_PEOPLE,
  "bollywood-movies": BOLLYWOOD_MOVIES,
  "hollywood-movies": HOLLYWOOD_MOVIES,
  "bollywood-actors": BOLLYWOOD_ACTORS,
  "hollywood-actors": HOLLYWOOD_ACTORS,
  "indian-soaps": INDIAN_SOAPS,
  "show-characters": SHOW_CHARACTERS,
  "famous-incidents": FAMOUS_INCIDENTS,
  "famous-places": FAMOUS_PLACES,
  "sports-stars": SPORTS_STARS,
  "indian-mythology": INDIAN_MYTHOLOGY,
  "cartoons-anime": CARTOONS_ANIME,
  "hindi-songs": HINDI_SONGS,
  "english-songs": ENGLISH_SONGS,
};

export function poolOf(genre: GenreId): Figure[] {
  return POOLS[genre];
}

/** Every subject across every genre, tagged with its genre. */
export const ALL_SUBJECTS: { genre: GenreId; figure: Figure }[] = GENRE_IDS.flatMap((genre) =>
  POOLS[genre].map((figure) => ({ genre, figure })),
);
