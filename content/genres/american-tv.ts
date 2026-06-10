import "server-only";
import type { Figure } from "@/types/game";

/**
 * American Sitcoms & Dramas pool. SERVER-ONLY — never import from client components.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const AMERICAN_TV: Figure[] = [
  {
    id: "friends",
    name: "Friends",
    aliases: ["friends tv show", "friends series", "f.r.i.e.n.d.s"],
    category: "sitcom",
    region: "North America",
    era: "1994–2004",
    difficulty: 1,
    hints: [
      "Six people drink an improbable amount of coffee in an apartment no one could actually afford.",
      "I am a 1990s American sitcom, one of the most-watched and most-rerun shows ever made.",
      "I am set in Manhattan, mostly in two apartments across the hall and a coffee house with an orange couch.",
      "My running gags include 'we were on a break', a song called 'Smelly Cat', and a question everyone claps four times after.",
      "Ross, Rachel, Monica, Chandler, Joey and Phoebe at Central Perk — 'I'll be there for you'.",
    ],
    bio: "The beloved NBC sitcom about six friends in Manhattan that ran ten seasons and never left syndication.",
    wiki: "https://en.wikipedia.org/wiki/Friends",
  },
  {
    id: "the-office-us",
    name: "The Office",
    aliases: ["the office us", "office us", "the ofice", "office tv show"],
    category: "sitcom",
    region: "North America",
    era: "2005–2013",
    difficulty: 1,
    hints: [
      "A camera crew filmed a failing paper company for nine years and somehow nobody ever asked why.",
      "I am a 2000s American mockumentary sitcom, remade from a British original.",
      "I am set in Scranton, Pennsylvania, at the regional branch of a mid-size paper supplier.",
      "My boss declares bankruptcy by shouting the word, my salesman puts a stapler in jelly, and a teapot proves a long, slow love story.",
      "Michael Scott, Jim, Pam and Dwight at Dunder Mifflin — 'that's what she said'.",
    ],
    bio: "NBC's mockumentary about the Dunder Mifflin paper company, a slow-burn hit that became a streaming juggernaut.",
    wiki: "https://en.wikipedia.org/wiki/The_Office_(American_TV_series)",
  },
  {
    id: "breaking-bad",
    name: "Breaking Bad",
    aliases: ["breakingbad", "braking bad", "breaking bad series"],
    category: "tv-drama",
    region: "North America",
    era: "2008–2013",
    difficulty: 1,
    hints: [
      "A man celebrates his 50th birthday with a cancer diagnosis and decides chemistry pays better than teaching.",
      "I am a 2000s American crime drama, often ranked the greatest TV series ever made.",
      "I am set in Albuquerque, New Mexico, amid car washes, fast-food chicken joints and desert RV cook sites.",
      "My antihero's product is famously blue, his partner says 'yeah, science!', and he insists he is the one who knocks.",
      "Walter White and Jesse Pinkman, 'Say my name' — the show that spun off Better Call Saul.",
    ],
    bio: "AMC's saga of chemistry teacher Walter White's transformation into drug lord Heisenberg — a landmark of modern television.",
    wiki: "https://en.wikipedia.org/wiki/Breaking_Bad",
  },
  {
    id: "game-of-thrones",
    name: "Game of Thrones",
    aliases: ["got", "game of throne", "gameofthrones"],
    category: "tv-drama",
    region: "North America",
    era: "2011–2019",
    difficulty: 1,
    hints: [
      "I taught the world never to get attached to a main character — especially not at a wedding.",
      "I am a 2010s American fantasy drama, once the most-watched and most-pirated show on Earth.",
      "I was adapted from an unfinished book saga and filmed across Northern Ireland, Croatia, Iceland and Spain.",
      "My realm has seven kingdoms, an ice wall guarded by men in black, dragons reborn from a funeral pyre, and a pointy iron chair everyone dies for.",
      "Winter came, Jon Snow knew nothing, and the Mother of Dragons burned a city — HBO's Westeros epic.",
    ],
    bio: "HBO's adaptation of George R. R. Martin's saga — eight seasons of thrones, dragons, and shocking deaths that defined a TV decade.",
    wiki: "https://en.wikipedia.org/wiki/Game_of_Thrones",
  },
  {
    id: "stranger-things",
    name: "Stranger Things",
    aliases: ["strangerthings", "stranger thing", "strange things"],
    category: "tv-drama",
    region: "North America",
    era: "2016–2025",
    difficulty: 2,
    hints: [
      "A boy vanishes, a girl with a shaved head appears, and suddenly everyone's ceiling lights are a communication device.",
      "I am a 2010s American sci-fi horror series, a flagship of the streaming era.",
      "I am set in the small fictional town of Hawkins, Indiana, in the 1980s, near a very suspicious government lab.",
      "My heroes play tabletop dungeon games, fight monsters from an upside-down mirror world, and one of them loves Eggo waffles.",
      "Eleven, Hopper and the Demogorgon — the Netflix hit that put Kate Bush back at No. 1.",
    ],
    bio: "Netflix's 80s-soaked sci-fi phenomenon about the kids of Hawkins, Indiana and the monsters of the Upside Down.",
    wiki: "https://en.wikipedia.org/wiki/Stranger_Things",
  },
];
