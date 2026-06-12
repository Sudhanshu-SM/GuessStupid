import type { FigureL10n } from "../types";
import { AMERICAN_SPORTS_HI } from "./american-sports";
import { AMERICAN_TV_HI } from "./american-tv";
import { ANIMALS_HI } from "./animals";
import { BOLLYWOOD_ACTORS_HI } from "./bollywood-actors";
import { BOLLYWOOD_MOVIES_HI } from "./bollywood-movies";
import { BRANDS_LOGOS_HI } from "./brands-logos";
import { CARTOONS_ANIME_HI } from "./cartoons-anime";
import { ENGLISH_SONGS_HI } from "./english-songs";
import { FAMOUS_INCIDENTS_HI } from "./famous-incidents";
import { FAMOUS_PEOPLE_HI } from "./famous-people";
import { FAMOUS_PLACES_HI } from "./famous-places";
import { HINDI_SONGS_HI } from "./hindi-songs";
import { HOLLYWOOD_ACTORS_HI } from "./hollywood-actors";
import { HOLLYWOOD_MOVIES_HI } from "./hollywood-movies";
import { INDIAN_MYTHOLOGY_HI } from "./indian-mythology";
import { INDIAN_SOAPS_HI } from "./indian-soaps";
import { SHOW_CHARACTERS_HI } from "./show-characters";
import { SPORTS_STARS_HI } from "./sports-stars";
import { SUPERHEROES_HI } from "./superheroes";
import { US_PRESIDENTS_HI } from "./us-presidents";
import { VIDEO_GAMES_HI } from "./video-games";

/** Hindi translations for every figure, keyed by figure id. */
export const HI: Record<string, FigureL10n> = {
  ...AMERICAN_SPORTS_HI,
  ...AMERICAN_TV_HI,
  ...ANIMALS_HI,
  ...BOLLYWOOD_ACTORS_HI,
  ...BOLLYWOOD_MOVIES_HI,
  ...BRANDS_LOGOS_HI,
  ...CARTOONS_ANIME_HI,
  ...ENGLISH_SONGS_HI,
  ...FAMOUS_INCIDENTS_HI,
  ...FAMOUS_PEOPLE_HI,
  ...FAMOUS_PLACES_HI,
  ...HINDI_SONGS_HI,
  ...HOLLYWOOD_ACTORS_HI,
  ...HOLLYWOOD_MOVIES_HI,
  ...INDIAN_MYTHOLOGY_HI,
  ...INDIAN_SOAPS_HI,
  ...SHOW_CHARACTERS_HI,
  ...SPORTS_STARS_HI,
  ...SUPERHEROES_HI,
  ...US_PRESIDENTS_HI,
  ...VIDEO_GAMES_HI,
};
