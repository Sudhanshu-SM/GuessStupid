import type { FigureL10n } from "../types";
import { AMERICAN_SPORTS_ES } from "./american-sports";
import { AMERICAN_TV_ES } from "./american-tv";
import { ANIMALS_ES } from "./animals";
import { BOLLYWOOD_ACTORS_ES } from "./bollywood-actors";
import { BOLLYWOOD_MOVIES_ES } from "./bollywood-movies";
import { BRANDS_LOGOS_ES } from "./brands-logos";
import { CARTOONS_ANIME_ES } from "./cartoons-anime";
import { ENGLISH_SONGS_ES } from "./english-songs";
import { FAMOUS_INCIDENTS_ES } from "./famous-incidents";
import { FAMOUS_PEOPLE_ES } from "./famous-people";
import { FAMOUS_PLACES_ES } from "./famous-places";
import { HINDI_SONGS_ES } from "./hindi-songs";
import { HOLLYWOOD_ACTORS_ES } from "./hollywood-actors";
import { HOLLYWOOD_MOVIES_ES } from "./hollywood-movies";
import { INDIAN_MYTHOLOGY_ES } from "./indian-mythology";
import { INDIAN_SOAPS_ES } from "./indian-soaps";
import { SHOW_CHARACTERS_ES } from "./show-characters";
import { SPORTS_STARS_ES } from "./sports-stars";
import { SUPERHEROES_ES } from "./superheroes";
import { US_PRESIDENTS_ES } from "./us-presidents";
import { VIDEO_GAMES_ES } from "./video-games";

/** Spanish translations for every figure, keyed by figure id. */
export const ES: Record<string, FigureL10n> = {
  ...AMERICAN_SPORTS_ES,
  ...AMERICAN_TV_ES,
  ...ANIMALS_ES,
  ...BOLLYWOOD_ACTORS_ES,
  ...BOLLYWOOD_MOVIES_ES,
  ...BRANDS_LOGOS_ES,
  ...CARTOONS_ANIME_ES,
  ...ENGLISH_SONGS_ES,
  ...FAMOUS_INCIDENTS_ES,
  ...FAMOUS_PEOPLE_ES,
  ...FAMOUS_PLACES_ES,
  ...HINDI_SONGS_ES,
  ...HOLLYWOOD_ACTORS_ES,
  ...HOLLYWOOD_MOVIES_ES,
  ...INDIAN_MYTHOLOGY_ES,
  ...INDIAN_SOAPS_ES,
  ...SHOW_CHARACTERS_ES,
  ...SPORTS_STARS_ES,
  ...SUPERHEROES_ES,
  ...US_PRESIDENTS_ES,
  ...VIDEO_GAMES_ES,
};
