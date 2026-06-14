/**
 * Genre catalogue. Pure data — safe for both client and server imports.
 * Genres drive all three modes: the 5 daily challenges, Solo Play, and Battle rooms.
 */

export type GenreId =
  | "famous-people"
  | "bollywood-movies"
  | "hollywood-movies"
  | "bollywood-actors"
  | "hollywood-actors"
  | "indian-soaps"
  | "show-characters"
  | "famous-incidents"
  | "famous-places"
  | "sports-stars"
  | "indian-mythology"
  | "cartoons-anime"
  | "hindi-songs"
  | "english-songs"
  | "animals"
  | "us-presidents"
  | "american-sports"
  | "american-tv"
  | "superheroes"
  | "video-games"
  | "brands-logos"
  | "hot-topics";

export interface GenreDef {
  id: GenreId;
  label: string;
  emoji: string;
  /** One-line description shown on genre pickers. */
  blurb: string;
}

export const GENRES: GenreDef[] = [
  { id: "famous-people", label: "Famous People", emoji: "🎩", blurb: "Legends of history — scientists, leaders, artists." },
  { id: "bollywood-movies", label: "Bollywood Movies", emoji: "🎬", blurb: "Name the Hindi film from five clues." },
  { id: "hollywood-movies", label: "Hollywood Movies", emoji: "🍿", blurb: "Guess the blockbuster, classic, or cult hit." },
  { id: "bollywood-actors", label: "Bollywood Actors", emoji: "⭐", blurb: "Stars of Hindi cinema, past and present." },
  { id: "hollywood-actors", label: "Hollywood Actors", emoji: "🌟", blurb: "Icons of the silver screen worldwide." },
  { id: "indian-soaps", label: "Indian Daily Soaps", emoji: "📺", blurb: "The shows that ruled Indian living rooms." },
  { id: "show-characters", label: "Show Characters", emoji: "🎭", blurb: "Beloved characters from popular series." },
  { id: "famous-incidents", label: "Famous Incidents", emoji: "📰", blurb: "Moments that made history." },
  { id: "famous-places", label: "Famous Places", emoji: "🗺️", blurb: "Monuments, cities, and wonders of the world." },
  { id: "sports-stars", label: "Cricketers & Sports Stars", emoji: "🏏", blurb: "Cricket legends and global sporting icons." },
  { id: "indian-mythology", label: "Indian Mythology", emoji: "🪔", blurb: "Characters from the Ramayana, Mahabharata, and Puranas." },
  { id: "cartoons-anime", label: "Cartoons & Anime", emoji: "🐉", blurb: "Animated favourites from toons to anime." },
  { id: "hindi-songs", label: "Hindi Songs & Singers", emoji: "🎵", blurb: "Guess the Hindi song or the voice behind it." },
  { id: "english-songs", label: "English Songs & Singers", emoji: "🎸", blurb: "Guess the English hit or the artist behind it." },
  { id: "animals", label: "Animal Kingdom", emoji: "🐾", blurb: "Famous animals from history and creatures of the wild." },
  { id: "us-presidents", label: "US Presidents & Politicians", emoji: "🦅", blurb: "Leaders who shaped America, from founders to the modern era." },
  { id: "american-sports", label: "American Sports Legends", emoji: "🏈", blurb: "Icons of the NFL, NBA, MLB, the ring, and the court." },
  { id: "american-tv", label: "American Sitcoms & Dramas", emoji: "📻", blurb: "The shows everyone binged, quoted, and rewatched." },
  { id: "superheroes", label: "Superheroes & Comics", emoji: "🦸", blurb: "Caped crusaders and masked heroes of Marvel and DC." },
  { id: "video-games", label: "Video Games & Characters", emoji: "🎮", blurb: "Legendary games and the characters who star in them." },
  { id: "brands-logos", label: "Brands & Logos", emoji: "🏷️", blurb: "Guess the brand behind the logo, slogan, or origin story." },
  { id: "hot-topics", label: "Hot Topics", emoji: "🔥", blurb: "This year's biggest moments — cricket, cinema, OTT, and memes." },
];

export const GENRE_IDS: GenreId[] = GENRES.map((g) => g.id);

export function isGenreId(x: string): x is GenreId {
  return (GENRE_IDS as string[]).includes(x);
}

export function genreById(id: GenreId): GenreDef {
  return GENRES.find((g) => g.id === id) as GenreDef;
}

export function genreLabel(id: GenreId): string {
  return genreById(id).label;
}

/** Pool selector for Solo Play and Battle rooms: a single genre or everything mixed. */
export type PoolId = GenreId | "all";

