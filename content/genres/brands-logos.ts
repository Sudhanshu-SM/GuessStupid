import "server-only";
import type { Figure } from "@/types/game";

/**
 * Brands & Logos pool — iconic (mostly American) brands. SERVER-ONLY.
 * Era = founding year. Hint ladder: 1 cryptic · 2 era+domain ·
 * 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const BRANDS_LOGOS: Figure[] = [
  {
    id: "coca-cola",
    name: "Coca-Cola",
    aliases: ["coke", "cocacola", "coca cola"],
    category: "brand",
    region: "North America",
    era: "1886",
    difficulty: 1,
    hints: [
      "I began as a pharmacist's headache tonic; now I outsell water in some countries and dress Santa in red.",
      "I am a brand born in 1886, among the most recognized words on the planet.",
      "I was invented in Atlanta, Georgia, and my secret formula supposedly sits in a vault there.",
      "My contour glass bottle is trademarked, my script logo hasn't changed in a century, and my 1971 ad taught the world to sing.",
      "The original cola in the red can — 'Open Happiness' — arch-rival of Pepsi.",
    ],
    bio: "The Atlanta soda born in 1886 that became the world's most recognized brand and the icon of American marketing.",
    wiki: "https://en.wikipedia.org/wiki/Coca-Cola",
  },
  {
    id: "mcdonalds",
    name: "McDonald's",
    aliases: ["mcdonalds", "mc donalds", "mickey ds", "maccas", "mcd"],
    category: "brand",
    region: "North America",
    era: "1940",
    difficulty: 1,
    hints: [
      "Two brothers perfected the system; a milkshake-machine salesman took it from them and fed the planet.",
      "I am a fast-food brand whose franchise empire took off in the 1950s.",
      "I began as a single burger stand in San Bernardino, California, before Ray Kroc franchised me worldwide.",
      "Economists price world currencies against my flagship burger, my mascot is a red-haired clown, and my fries have a cult following.",
      "The Golden Arches — Big Mac, Happy Meal, 'I'm lovin' it'.",
    ],
    bio: "The burger stand turned global empire under the Golden Arches — the world's largest fast-food chain.",
    wiki: "https://en.wikipedia.org/wiki/McDonald%27s",
  },
  {
    id: "nike",
    name: "Nike",
    aliases: ["nike inc", "nikee", "blue ribbon sports"],
    category: "brand",
    region: "North America",
    era: "1964",
    difficulty: 1,
    hints: [
      "A design student sold me my logo for $35; it may now be the best-known checkmark in human history.",
      "I am a sportswear brand founded in 1964, named after a Greek goddess.",
      "I began in Oregon as a running-shoe importer, with soles famously shaped on a waffle iron.",
      "My three-word slogan was inspired by a death-row inmate's last words, and a basketball legend's signature shoe built my empire.",
      "The Swoosh — 'Just Do It' — maker of Air Jordans.",
    ],
    bio: "The Oregon running-shoe company named for the Greek goddess of victory, now the world's largest sportswear brand.",
    wiki: "https://en.wikipedia.org/wiki/Nike,_Inc.",
  },
  {
    id: "apple",
    name: "Apple",
    aliases: ["apple inc", "apple computers", "apple company"],
    category: "brand",
    region: "North America",
    era: "1976",
    difficulty: 1,
    hints: [
      "I started in a garage, fired my own founder, rehired him, and became the first company worth a trillion dollars.",
      "I am a technology brand founded in 1976 by two friends named Steve.",
      "I was born in Cupertino, California, and my name was inspired by my founder's stint working in an orchard.",
      "My products famously start with a lowercase 'i', my stores have glass staircases, and my keynotes ended with 'one more thing'.",
      "The bitten-fruit logo — maker of the Mac, iPod and iPhone — 'Think Different'.",
    ],
    bio: "The Cupertino garage startup of Jobs and Wozniak that became the world's most valuable company, maker of the iPhone.",
    wiki: "https://en.wikipedia.org/wiki/Apple_Inc.",
  },
  {
    id: "harley-davidson",
    name: "Harley-Davidson",
    aliases: ["harley", "harley davidson", "harleydavidson", "hd motorcycles"],
    category: "brand",
    region: "North America",
    era: "1903",
    difficulty: 2,
    hints: [
      "My customers tattoo my logo on their bodies — name another vehicle that inspires that.",
      "I am an American vehicle brand founded in 1903, a symbol of the open road.",
      "I was born in a small wooden shed in Milwaukee, Wisconsin, built by two friends and their brothers.",
      "My V-twin engines have a trademark rumble, my riders wear my bar-and-shield patch, and Easy Rider made me a counterculture icon.",
      "The 'Hog' — America's legendary motorcycle, the machine of choice for bikers everywhere.",
    ],
    bio: "Milwaukee's legendary motorcycle maker since 1903 — the bar-and-shield 'Hog' that defines American biker culture.",
    wiki: "https://en.wikipedia.org/wiki/Harley-Davidson",
  },
];
