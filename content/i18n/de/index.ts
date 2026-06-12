import type { FigureL10n } from "../types";
import { AMERICAN_SPORTS_DE } from "./american-sports";
import { AMERICAN_TV_DE } from "./american-tv";
import { ANIMALS_DE } from "./animals";
import { BOLLYWOOD_ACTORS_DE } from "./bollywood-actors";
import { BOLLYWOOD_MOVIES_DE } from "./bollywood-movies";
import { BRANDS_LOGOS_DE } from "./brands-logos";
import { CARTOONS_ANIME_DE } from "./cartoons-anime";
import { ENGLISH_SONGS_DE } from "./english-songs";
import { FAMOUS_INCIDENTS_DE } from "./famous-incidents";
import { FAMOUS_PEOPLE_DE } from "./famous-people";
import { FAMOUS_PLACES_DE } from "./famous-places";
import { HINDI_SONGS_DE } from "./hindi-songs";
import { HOLLYWOOD_ACTORS_DE } from "./hollywood-actors";
import { HOLLYWOOD_MOVIES_DE } from "./hollywood-movies";
import { INDIAN_MYTHOLOGY_DE } from "./indian-mythology";
import { INDIAN_SOAPS_DE } from "./indian-soaps";
import { SHOW_CHARACTERS_DE } from "./show-characters";
import { SPORTS_STARS_DE } from "./sports-stars";

/** German translations for every figure, keyed by figure id. */
export const DE: Record<string, FigureL10n> = {
  ...AMERICAN_SPORTS_DE,
  ...AMERICAN_TV_DE,
  ...ANIMALS_DE,
  ...BOLLYWOOD_ACTORS_DE,
  ...BOLLYWOOD_MOVIES_DE,
  ...BRANDS_LOGOS_DE,
  ...CARTOONS_ANIME_DE,
  ...ENGLISH_SONGS_DE,
  ...FAMOUS_INCIDENTS_DE,
  ...FAMOUS_PEOPLE_DE,
  ...FAMOUS_PLACES_DE,
  ...HINDI_SONGS_DE,
  ...HOLLYWOOD_ACTORS_DE,
  ...HOLLYWOOD_MOVIES_DE,
  ...INDIAN_MYTHOLOGY_DE,
  ...INDIAN_SOAPS_DE,
  ...SHOW_CHARACTERS_DE,
  ...SPORTS_STARS_DE,
};
