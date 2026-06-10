import "server-only";
import type { Figure } from "@/types/game";

/**
 * English songs & artists pool. SERVER-ONLY — never import from client components.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const ENGLISH_SONGS: Figure[] = [
  {
    id: "bohemian-rhapsody",
    name: "Bohemian Rhapsody",
    aliases: ["bohemian rapsody", "bohemian rhapsody queen", "bo rhap"],
    category: "english-song",
    region: "Europe",
    era: "1975",
    difficulty: 1,
    hints: [
      "Radio bosses said I was far too long to play; half a century later, stadiums still sing my every word back.",
      "I am a 1970s rock single that fused piano balladry, opera and headbanging into one track.",
      "I was recorded across studios in England by a London band fronted by a Zanzibar-born singer.",
      "I have no chorus; instead I drift from a cappella to ballad to a mock-operatic courtroom of made-up words, all in six minutes.",
      "Queen's masterpiece, written by Freddie Mercury — 'Galileo! Galileo!' — reborn through Wayne's World and a 2018 Oscar-winning biopic named after me.",
    ],
    bio: "Queen's genre-defying 1975 epic written by Freddie Mercury, often ranked among the greatest songs ever recorded.",
    wiki: "https://en.wikipedia.org/wiki/Bohemian_Rhapsody",
  },
  {
    id: "the-beatles",
    name: "The Beatles",
    aliases: ["beatles", "beetles", "fab four"],
    category: "english-singer",
    region: "Europe",
    era: "1960–1970",
    difficulty: 1,
    hints: [
      "Four haircuts from a port city caused so much screaming that we eventually couldn't hear ourselves play.",
      "We were a 1960s rock band, the engine of what America called a 'British Invasion'.",
      "We came from Liverpool, sharpened our act in Hamburg's clubs, and conquered the USA on a Sunday-night TV variety show.",
      "We stopped touring in 1966, grew moustaches, made concept albums in a famous London studio — and our name puns on an insect.",
      "John, Paul, George and Ringo. Abbey Road, 'Hey Jude', Sgt. Pepper. The Fab Four.",
    ],
    bio: "Liverpool rock band of John Lennon, Paul McCartney, George Harrison and Ringo Starr — the best-selling music act of all time.",
    wiki: "https://en.wikipedia.org/wiki/The_Beatles",
  },
  {
    id: "imagine",
    name: "Imagine",
    aliases: ["imagine lennon", "imagine john lennon"],
    category: "english-song",
    region: "Europe",
    era: "1971",
    difficulty: 2,
    hints: [
      "I am the anthem people reach for when the world breaks — soft as a lullaby, radical as a manifesto.",
      "I am a 1971 piano ballad by a former member of the world's biggest band.",
      "I was written and recorded at a country estate in England, at a white grand piano.",
      "My lyrics ask you to picture a world with no countries, no religion and no possessions, with everyone living as one.",
      "John Lennon's signature solo song, later co-credited to Yoko Ono; my one-word title is an invitation to dream.",
    ],
    bio: "John Lennon's 1971 utopian piano ballad, his best-selling solo single and one of the most covered songs in history.",
    wiki: "https://en.wikipedia.org/wiki/Imagine_(John_Lennon_song)",
  },
  {
    id: "billie-jean",
    name: "Billie Jean",
    aliases: ["billy jean", "billie jeans"],
    category: "english-song",
    region: "North America",
    era: "1983",
    difficulty: 2,
    hints: [
      "My bassline is recognisable within two seconds, and a single sequined glove owes me much of its fame.",
      "I am a 1980s pop song from the best-selling album of all time.",
      "I was recorded in Los Angeles, born from a paternity claim my singer insisted was false.",
      "In my video, pavement tiles light up under the singer's feet; my lyrics insist 'the kid is not my son'.",
      "Michael Jackson's Thriller-era smash; he debuted the moonwalk to me at Motown 25 in 1983, and my title is a woman's name.",
    ],
    bio: "Michael Jackson's 1983 hit from Thriller, famous for its bassline, its light-up-pavement video, and the televised debut of the moonwalk.",
    wiki: "https://en.wikipedia.org/wiki/Billie_Jean",
  },
  {
    id: "bob-dylan",
    name: "Bob Dylan",
    aliases: ["dylan", "robert zimmerman", "bob dillon"],
    category: "english-singer",
    region: "North America",
    era: "1941–",
    difficulty: 3,
    hints: [
      "I plugged in an electric guitar, half the audience booed, and popular music split into a before and an after.",
      "I am a singer-songwriter who emerged from the early-1960s folk revival.",
      "Born in Minnesota, I reinvented myself in the coffeehouses of New York's Greenwich Village.",
      "My nasal voice and harmonica carried a generation's protest anthems, and I traded my birth surname for one honouring a Welsh poet.",
      "'Blowin' in the Wind', 'Like a Rolling Stone', 'The Times They Are A-Changin'' — and the 2016 Nobel Prize in Literature.",
    ],
    bio: "American singer-songwriter whose folk and rock anthems reshaped popular music, and the first musician awarded the Nobel Prize in Literature.",
    wiki: "https://en.wikipedia.org/wiki/Bob_Dylan",
  },
];
