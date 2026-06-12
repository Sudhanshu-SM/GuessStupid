import type { FigureL10n } from "../types";
import { BOLLYWOOD_ACTORS_BN } from "./bollywood-actors";
import { BOLLYWOOD_MOVIES_BN } from "./bollywood-movies";
import { FAMOUS_INCIDENTS_BN } from "./famous-incidents";
import { FAMOUS_PEOPLE_BN } from "./famous-people";
import { FAMOUS_PLACES_BN } from "./famous-places";
import { HOLLYWOOD_ACTORS_BN } from "./hollywood-actors";
import { HOLLYWOOD_MOVIES_BN } from "./hollywood-movies";
import { INDIAN_SOAPS_BN } from "./indian-soaps";
import { SHOW_CHARACTERS_BN } from "./show-characters";
import { SPORTS_STARS_BN } from "./sports-stars";

/** Bangla translations for every figure, keyed by figure id. */
export const BN: Record<string, FigureL10n> = {
  ...BOLLYWOOD_ACTORS_BN,
  ...BOLLYWOOD_MOVIES_BN,
  ...FAMOUS_INCIDENTS_BN,
  ...FAMOUS_PEOPLE_BN,
  ...FAMOUS_PLACES_BN,
  ...HOLLYWOOD_ACTORS_BN,
  ...HOLLYWOOD_MOVIES_BN,
  ...INDIAN_SOAPS_BN,
  ...SHOW_CHARACTERS_BN,
  ...SPORTS_STARS_BN,
};
