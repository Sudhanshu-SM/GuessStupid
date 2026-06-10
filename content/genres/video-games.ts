import "server-only";
import type { Figure } from "@/types/game";

/**
 * Video Games & Characters pool — iconic games and game characters. SERVER-ONLY.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const VIDEO_GAMES: Figure[] = [
  {
    id: "mario",
    name: "Mario",
    aliases: ["super mario", "mario bros", "mario brothers"],
    category: "game-character",
    region: "Asia",
    era: "1981",
    difficulty: 1,
    hints: [
      "I'm a plumber who almost never does plumbing — mostly I jump on mushrooms and rescue the same person repeatedly.",
      "I am a video-game character who debuted in a 1981 arcade game, originally called 'Jumpman'.",
      "I was created in Japan by Nintendo's Shigeru Miyamoto and first appeared dodging barrels thrown by a giant ape.",
      "I wear a red cap and blue overalls, grow big by eating mushrooms, throw fireballs after grabbing a flower, and my brother wears green.",
      "It's-a me — the moustachioed mascot of Nintendo, forever saving Princess Peach from Bowser.",
    ],
    bio: "Nintendo's moustachioed mascot and the best-selling video game character in history, created by Shigeru Miyamoto.",
    wiki: "https://en.wikipedia.org/wiki/Mario",
  },
  {
    id: "pac-man",
    name: "Pac-Man",
    aliases: ["pacman", "pac man", "puck man"],
    category: "video-game",
    region: "Asia",
    era: "1980",
    difficulty: 1,
    hints: [
      "My designer saw a pizza missing one slice and built a global icon out of dinner.",
      "I am a 1980 arcade game, one of the most recognizable video games ever made.",
      "I was created in Japan by Namco, designed deliberately to attract players beyond the usual shoot-em-up crowd.",
      "I am a yellow circle eating dots in a maze while four colourful ghosts chase me — unless I grab a power pellet and chase them.",
      "Waka-waka-waka — the dot-muncher pursued by Blinky, Pinky, Inky and Clyde.",
    ],
    bio: "Namco's 1980 maze-chase arcade phenomenon — the yellow dot-muncher that made video games a pop-culture force.",
    wiki: "https://en.wikipedia.org/wiki/Pac-Man",
  },
  {
    id: "minecraft",
    name: "Minecraft",
    aliases: ["mine craft", "minecraft game", "mincraft"],
    category: "video-game",
    region: "Europe",
    era: "2011",
    difficulty: 1,
    hints: [
      "In my world, punching a tree is step one of every great civilisation.",
      "I am a 2011 sandbox video game, the best-selling game of all time.",
      "I was created by a Swedish programmer known as 'Notch' and later bought by Microsoft for $2.5 billion.",
      "My world is made entirely of cubes; players mine by day and hide from exploding green creatures by night.",
      "Creepers, Endermen, diamond pickaxes and blocky worlds — the game where Steve builds anything imaginable.",
    ],
    bio: "The Swedish-born block-building sandbox that became the best-selling video game ever, now a Microsoft franchise.",
    wiki: "https://en.wikipedia.org/wiki/Minecraft",
  },
  {
    id: "the-legend-of-zelda",
    name: "The Legend of Zelda",
    aliases: ["zelda", "legend of zelda", "loz"],
    category: "video-game",
    region: "Asia",
    era: "1986",
    difficulty: 2,
    hints: [
      "Everyone thinks the hero is named after me — but I'm the princess he keeps rescuing, and the title is mine.",
      "I am a video-game series that began in 1986 and redefined adventure games.",
      "I was created at Nintendo, inspired by my designer's childhood exploring caves and forests around Kyoto.",
      "My hero is a green-clad, pointy-eared swordsman collecting pieces of a golden triangle; it's dangerous to go alone, so an old man gives him a sword.",
      "Link, Hyrule, the Triforce and Ocarina of Time — Nintendo's legendary fantasy saga named after its princess.",
    ],
    bio: "Nintendo's landmark adventure saga of Link, Princess Zelda and the Triforce, running from 1986 to Breath of the Wild and beyond.",
    wiki: "https://en.wikipedia.org/wiki/The_Legend_of_Zelda",
  },
  {
    id: "grand-theft-auto",
    name: "Grand Theft Auto",
    aliases: ["gta", "grand theft auto series", "gta v", "gta 5"],
    category: "video-game",
    region: "Europe",
    era: "1997",
    difficulty: 2,
    hints: [
      "My name is literally a felony, and politicians have been blaming me for everything since the 90s.",
      "I am a video-game series that began in 1997 and grew into entertainment's biggest launches.",
      "Despite my all-American settings, I am made by a studio in Edinburgh, Scotland.",
      "My open-world cities parody Miami, LA and New York; players steal cars, run missions, and my fifth entry earned $1 billion in three days.",
      "Vice City, San Andreas, Los Santos — Rockstar's crime sandbox whose initials are three letters every gamer knows.",
    ],
    bio: "Rockstar's open-world crime saga — its fifth entry is among the most profitable entertainment products ever released.",
    wiki: "https://en.wikipedia.org/wiki/Grand_Theft_Auto",
  },
];
