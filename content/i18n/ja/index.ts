import type { FigureL10n } from "../types";
import { AMERICAN_SPORTS_JA } from "./american-sports";
import { AMERICAN_TV_JA } from "./american-tv";
import { ANIMALS_JA } from "./animals";
import { BOLLYWOOD_ACTORS_JA } from "./bollywood-actors";
import { BOLLYWOOD_MOVIES_JA } from "./bollywood-movies";
import { BRANDS_LOGOS_JA } from "./brands-logos";
import { CARTOONS_ANIME_JA } from "./cartoons-anime";
import { ENGLISH_SONGS_JA } from "./english-songs";
import { FAMOUS_PEOPLE_JA } from "./famous-people";

/** Japanese translations for every figure, keyed by figure id. */
export const JA: Record<string, FigureL10n> = {
  ...AMERICAN_SPORTS_JA,
  ...AMERICAN_TV_JA,
  ...ANIMALS_JA,
  ...BOLLYWOOD_ACTORS_JA,
  ...BOLLYWOOD_MOVIES_JA,
  ...BRANDS_LOGOS_JA,
  ...CARTOONS_ANIME_JA,
  ...ENGLISH_SONGS_JA,
  ...FAMOUS_PEOPLE_JA,
};
