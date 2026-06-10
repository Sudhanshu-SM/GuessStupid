import "server-only";
import type { Figure } from "@/types/game";

/**
 * US Presidents & Politicians pool. SERVER-ONLY — never import from client components.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const US_PRESIDENTS: Figure[] = [
  {
    id: "abraham-lincoln",
    name: "Abraham Lincoln",
    aliases: ["lincoln", "abe lincoln", "abraham lincon", "president lincoln"],
    category: "us-president",
    region: "North America",
    era: "1809–1865",
    difficulty: 1,
    hints: [
      "I split rails as a boy and split a nation's chains as a man — then a theatre balcony ended my second act.",
      "I was a 19th-century American president who led the country through its bloodiest war.",
      "I was born in a one-room Kentucky log cabin and practised law in Illinois before politics.",
      "I issued the proclamation that freed the enslaved, delivered a two-minute address at a battlefield cemetery, and wore a famous stovepipe hat.",
      "The 16th US president — 'Honest Abe' — assassinated at Ford's Theatre in 1865; my face is on the penny and Mount Rushmore.",
    ],
    bio: "The 16th US president who preserved the Union through the Civil War and abolished slavery, assassinated in 1865.",
    wiki: "https://en.wikipedia.org/wiki/Abraham_Lincoln",
  },
  {
    id: "george-washington",
    name: "George Washington",
    aliases: ["washington", "president washington", "general washington"],
    category: "us-president",
    region: "North America",
    era: "1732–1799",
    difficulty: 1,
    hints: [
      "I could have been a king; instead I went home to my farm — twice — and that made all the difference.",
      "I was an 18th-century general turned head of state, the first of my kind in my country.",
      "I was a Virginia planter who commanded a ragtag colonial army against the world's strongest empire.",
      "I crossed an icy river on Christmas night to win a surprise battle, and the legend says I never told a lie about a cherry tree.",
      "The first US president, Revolutionary War commander — my face is on the one-dollar bill and the quarter, and a capital city bears my name.",
    ],
    bio: "Commander of the Continental Army and first president of the United States, called the 'Father of His Country'.",
    wiki: "https://en.wikipedia.org/wiki/George_Washington",
  },
  {
    id: "theodore-roosevelt",
    name: "Theodore Roosevelt",
    aliases: ["teddy roosevelt", "teddy", "roosevelt", "t roosevelt", "theodore roosvelt"],
    category: "us-president",
    region: "North America",
    era: "1858–1919",
    difficulty: 2,
    hints: [
      "I survived an assassin's bullet mid-speech and finished talking for an hour — the bull moose was not done.",
      "I was an American president at the turn of the 20th century, the youngest ever to hold the office.",
      "A sickly asthmatic child from New York City, I built myself into a rancher, soldier, and big-game hunter.",
      "I charged up a Cuban hill with my volunteer cavalry, busted trusts, built a canal, and a stuffed bear toy was named after me.",
      "The 26th US president — 'Speak softly and carry a big stick' — Rough Rider, national-parks champion, fourth face on Mount Rushmore.",
    ],
    bio: "The 26th US president — Rough Rider, trust-buster, and conservationist who put over 200 million acres under federal protection.",
    wiki: "https://en.wikipedia.org/wiki/Theodore_Roosevelt",
  },
  {
    id: "john-f-kennedy",
    name: "John F. Kennedy",
    aliases: ["jfk", "kennedy", "john kennedy", "jack kennedy", "president kennedy"],
    category: "us-president",
    region: "North America",
    era: "1917–1963",
    difficulty: 1,
    hints: [
      "I promised the Moon, stared down missiles, and never saw how either story ended.",
      "I was a mid-20th-century American president, the youngest ever elected.",
      "I came from a wealthy Boston Irish-Catholic political dynasty and was a decorated Navy PT-boat commander.",
      "I told citizens to ask what they could do for their country, faced down a 13-day nuclear standoff over Cuba, and rode in an open limousine in Dallas.",
      "The 35th US president, assassinated in November 1963 — husband of Jackie, brother of Bobby; an airport and a space center carry my initials.",
    ],
    bio: "The 35th US president who launched the Moon program and defused the Cuban Missile Crisis, assassinated in Dallas in 1963.",
    wiki: "https://en.wikipedia.org/wiki/John_F._Kennedy",
  },
  {
    id: "benjamin-franklin",
    name: "Benjamin Franklin",
    aliases: ["ben franklin", "franklin", "benjamin franklen"],
    category: "us-politician",
    region: "North America",
    era: "1706–1790",
    difficulty: 2,
    hints: [
      "I'm on the biggest banknote, yet I was never president — I was too busy taming lightning.",
      "I was an 18th-century American statesman, printer, scientist, and inventor.",
      "A Boston-born printer's apprentice, I made my fortune in Philadelphia publishing an almanac of witty proverbs.",
      "I flew a kite in a thunderstorm, invented bifocals and a famous stove, and charmed France into bankrolling a revolution.",
      "The Founding Father on the $100 bill — 'early to bed, early to rise' — signer of the Declaration of Independence.",
    ],
    bio: "Founding Father, inventor, and diplomat — printer of Poor Richard's Almanack and the face of the $100 bill.",
    wiki: "https://en.wikipedia.org/wiki/Benjamin_Franklin",
  },
];
