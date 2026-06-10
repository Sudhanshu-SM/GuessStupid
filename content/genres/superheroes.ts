import "server-only";
import type { Figure } from "@/types/game";

/**
 * Superheroes & Comic Characters pool — Marvel and DC icons. SERVER-ONLY.
 * Era = first comic appearance. Hint ladder: 1 cryptic · 2 era+domain ·
 * 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const SUPERHEROES: Figure[] = [
  {
    id: "spider-man",
    name: "Spider-Man",
    aliases: ["spiderman", "spider man", "peter parker", "spidey"],
    category: "marvel-hero",
    region: "North America",
    era: "1962",
    difficulty: 1,
    hints: [
      "One field-trip bug bite ruined my hand-eye coordination excuse forever — now I do my homework upside down.",
      "I am a comic-book superhero who debuted in 1962 and became my publisher's flagship character.",
      "I am a nerdy teenager from Queens, New York, raised by my aunt and uncle after losing my parents.",
      "My uncle's death taught me that with great power comes great responsibility; I swing between skyscrapers on home-made web shooters.",
      "The red-and-blue wall-crawler — Peter Parker, your friendly neighborhood hero, nemesis of the Green Goblin.",
    ],
    bio: "Marvel's flagship hero since 1962 — teenager Peter Parker, who learned that with great power comes great responsibility.",
    wiki: "https://en.wikipedia.org/wiki/Spider-Man",
  },
  {
    id: "batman",
    name: "Batman",
    aliases: ["bat man", "bruce wayne", "the dark knight", "the batman"],
    category: "dc-hero",
    region: "North America",
    era: "1939",
    difficulty: 1,
    hints: [
      "My only superpower is generational wealth and an unhealthy relationship with one bad evening at the theatre.",
      "I am a comic-book vigilante who first appeared in 1939 in a detective anthology.",
      "I operate from a cave beneath a stately manor outside a crime-ridden fictional city.",
      "An orphaned billionaire by night, I dress as a nocturnal flying mammal, answer a searchlight signal, and refuse to use guns.",
      "The Dark Knight of Gotham — Bruce Wayne, with Robin at his side and the Joker as his greatest foe.",
    ],
    bio: "DC's caped crusader — billionaire Bruce Wayne, defending Gotham as the World's Greatest Detective since 1939.",
    wiki: "https://en.wikipedia.org/wiki/Batman",
  },
  {
    id: "superman",
    name: "Superman",
    aliases: ["super man", "clark kent", "man of steel", "kal el", "kal-el"],
    category: "dc-hero",
    region: "North America",
    era: "1938",
    difficulty: 1,
    hints: [
      "My disguise is a pair of glasses, and somehow the sharpest reporters on Earth keep falling for it.",
      "I am the comic-book hero who started the entire superhero genre in 1938.",
      "Rocketed from a dying planet as a baby, I was raised on a Kansas farm before moving to a big city newsroom.",
      "I'm faster than a speeding bullet and allergic to glowing green rocks from home; my day job is reporting alongside Lois.",
      "The Man of Steel from Krypton — Clark Kent of the Daily Planet, with the red cape and the S-shield.",
    ],
    bio: "The original superhero — the Last Son of Krypton, raised as Clark Kent, whose 1938 debut launched the genre.",
    wiki: "https://en.wikipedia.org/wiki/Superman",
  },
  {
    id: "wonder-woman",
    name: "Wonder Woman",
    aliases: ["wonderwoman", "diana prince", "diana of themyscira"],
    category: "dc-hero",
    region: "North America",
    era: "1941",
    difficulty: 2,
    hints: [
      "I was sculpted from clay, raised without men, and my favourite accessory legally compels honesty.",
      "I am a comic-book superheroine who debuted in 1941, the genre's first great female icon.",
      "I am an Amazon princess from a hidden island, who left home after an American pilot crashed on its shores.",
      "I fight with indestructible bracelets, a golden lasso of truth, and an invisible jet; a 2017 film finally gave me a solo blockbuster.",
      "Princess Diana of Themyscira — DC's Amazon warrior, played on screen by Gal Gadot.",
    ],
    bio: "DC's Amazon princess Diana, comics' most iconic heroine since 1941, armed with the Lasso of Truth.",
    wiki: "https://en.wikipedia.org/wiki/Wonder_Woman",
  },
  {
    id: "iron-man",
    name: "Iron Man",
    aliases: ["ironman", "tony stark", "iron-man"],
    category: "marvel-hero",
    region: "North America",
    era: "1963",
    difficulty: 1,
    hints: [
      "Shrapnel headed for my heart forced the world's most expensive mid-life crisis: I built myself a new chest.",
      "I am a comic-book superhero from 1963, an arms dealer turned armored avenger.",
      "I am a genius billionaire industrialist from New York, kidnapped in a war zone where I built my first escape suit in a cave.",
      "My suits are powered by a glowing chest reactor, my AI butler keeps me alive, and I publicly revealed my identity at a press conference.",
      "Tony Stark — the armored Avenger who launched the Marvel movie universe in 2008 and snapped Thanos away with 'I am...' me.",
    ],
    bio: "Genius billionaire Tony Stark, whose armored alter ego launched the Marvel Cinematic Universe in 2008.",
    wiki: "https://en.wikipedia.org/wiki/Iron_Man",
  },
];
