import "server-only";
import type { Figure } from "@/types/game";

/**
 * Animal Kingdom pool — a mix of famous individual animals from history
 * ("famous-animal") and iconic species ("animal-species"). SERVER-ONLY.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const ANIMALS: Figure[] = [
  {
    id: "hachiko",
    name: "Hachiko",
    aliases: ["hachiko the dog", "hachi", "hachikou"],
    category: "famous-animal",
    region: "Asia",
    era: "1923–1935",
    difficulty: 1,
    hints: [
      "Every evening I waited at the same spot for someone who, for nine years, was never going to come.",
      "I am an animal from 1920s–30s Japan, remembered as the ultimate symbol of loyalty.",
      "I belonged to a Tokyo university professor and met him daily at a busy railway station.",
      "After my owner died at work, I kept returning to the station gates each day until my own death; a bronze statue now stands where I waited.",
      "An Akita dog whose statue outside Shibuya Station is Tokyo's most famous meeting point — Richard Gere played my owner in a 2009 film.",
    ],
    bio: "The Akita dog who waited at Shibuya Station for his late owner every day for nine years, becoming Japan's enduring symbol of loyalty.",
    wiki: "https://en.wikipedia.org/wiki/Hachik%C5%8D",
  },
  {
    id: "laika",
    name: "Laika",
    aliases: ["laika the dog", "layka", "laika space dog"],
    category: "famous-animal",
    region: "Europe",
    era: "1957",
    difficulty: 1,
    hints: [
      "Plucked from cold streets, I went higher than any creature before me — with no way back ever planned.",
      "I am an animal from the 1950s, a pioneer of the Space Race.",
      "I was a stray from Moscow, chosen and trained by Soviet scientists.",
      "I rode a capsule launched one month after the first artificial satellite, becoming the first living being to orbit the Earth.",
      "The Soviet space dog aboard Sputnik 2 in 1957; my name roughly means 'barker' in Russian.",
    ],
    bio: "The Moscow stray who became the first animal to orbit Earth aboard Sputnik 2 in 1957, paving the way for human spaceflight.",
    wiki: "https://en.wikipedia.org/wiki/Laika",
  },
  {
    id: "dolly-the-sheep",
    name: "Dolly the Sheep",
    aliases: ["dolly", "dolly sheep", "dolly the cloned sheep"],
    category: "famous-animal",
    region: "Europe",
    era: "1996–2003",
    difficulty: 2,
    hints: [
      "I had three mothers and no father, and my birth made philosophers as nervous as scientists were proud.",
      "I am an animal born in the 1990s whose existence was a landmark of genetic science.",
      "I was created at a research institute near Edinburgh, Scotland.",
      "I was the first mammal cloned from an adult body cell, and I was named after a famous country singer.",
      "The cloned Finn-Dorset ewe from the Roslin Institute, born 1996 — my namesake is Dolly Parton.",
    ],
    bio: "The first mammal cloned from an adult cell, born at Scotland's Roslin Institute in 1996 — a milestone that ignited the global cloning debate.",
    wiki: "https://en.wikipedia.org/wiki/Dolly_(sheep)",
  },
  {
    id: "platypus",
    name: "Platypus",
    aliases: ["platypuses", "duck billed platypus", "duck-billed platypus", "platipus"],
    category: "animal-species",
    region: "Oceania",
    era: "Modern day",
    difficulty: 1,
    hints: [
      "When my pelt first reached London, scientists declared me a hoax stitched together from spare parts.",
      "I am a living species so strange that I sit in a mammal order with only four other members.",
      "I am found only in the rivers and streams of eastern Australia and Tasmania.",
      "I am a furry mammal that lays eggs, hunts underwater with an electro-sensing bill, and the males carry venomous ankle spurs.",
      "The duck-billed, beaver-tailed, egg-laying monotreme of Australia — also a secret agent in a popular cartoon.",
    ],
    bio: "Australia's egg-laying, duck-billed mammal — so improbable that 18th-century European scientists initially dismissed it as a fake.",
    wiki: "https://en.wikipedia.org/wiki/Platypus",
  },
  {
    id: "axolotl",
    name: "Axolotl",
    aliases: ["axolotls", "axolotyl", "ajolote", "mexican walking fish"],
    category: "animal-species",
    region: "North America",
    era: "Modern day",
    difficulty: 2,
    hints: [
      "I never grow up — and if you take a piece of me, I'll simply grow it back.",
      "I am a living amphibian species, a favourite of both biologists and the internet.",
      "In the wild I survive only in the canals of one lake system near Mexico City.",
      "I keep my feathery external gills and aquatic form my whole life, can regenerate limbs and even parts of my heart and brain, and I'm named after an Aztec god.",
      "The smiling Mexican salamander — a 'walking fish' that isn't a fish, now a Minecraft mob and meme star.",
    ],
    bio: "The neotenic Mexican salamander famed for regenerating limbs and organs — critically endangered in the wild, beloved everywhere online.",
    wiki: "https://en.wikipedia.org/wiki/Axolotl",
  },
];
