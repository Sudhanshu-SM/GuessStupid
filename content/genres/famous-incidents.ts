import "server-only";
import type { Figure } from "@/types/game";

/**
 * Famous incidents pool. SERVER-ONLY — never import from client components.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const FAMOUS_INCIDENTS: Figure[] = [
  {
    id: "apollo-11-moon-landing",
    name: "Apollo 11 Moon Landing",
    aliases: ["moon landing", "apollo 11", "apollo eleven", "first moon landing"],
    category: "incident",
    region: "Global",
    era: "1969",
    difficulty: 1,
    hints: [
      "For one night, the whole planet looked up together as footprints appeared where no foot had ever stepped.",
      "I am a 1960s milestone of spaceflight, the finish line of a superpower race.",
      "I was launched from Florida, directed from a control room in Texas, and watched live by some 600 million people.",
      "A four-legged craft separated from its mothership and touched down on a grey, airless surface with barely any fuel to spare.",
      "July 1969. Armstrong's 'one small step', Aldrin at his side, Collins circling above the Sea of Tranquility.",
    ],
    bio: "NASA's Apollo 11 mission put the first humans on the Moon on 20 July 1969, with Neil Armstrong and Buzz Aldrin walking its surface.",
    wiki: "https://en.wikipedia.org/wiki/Apollo_11",
  },
  {
    id: "independence-of-india",
    name: "Independence of India",
    aliases: ["indian independence", "india independence", "independence day 1947", "1947 independence"],
    category: "incident",
    region: "Asia",
    era: "1947",
    difficulty: 1,
    tags: ["india"],
    hints: [
      "At the stroke of midnight, a fifth of humanity awoke to a new dawn — and I was the moment the clock struck.",
      "I am a 1940s political milestone: the end of an empire's rule over its largest colony.",
      "I unfolded across a vast South Asian subcontinent, even as a painful partition drew new borders through it.",
      "Two centuries of colonial rule ended; a tricolour flag with a navy-blue wheel rose over a red sandstone fort as another flag came down.",
      "Midnight, 15 August 1947. Nehru spoke of a 'tryst with destiny' as British rule ended and Gandhi's long struggle bore fruit.",
    ],
    bio: "On 15 August 1947, India became free of British colonial rule after a decades-long freedom movement, with Jawaharlal Nehru as its first Prime Minister.",
    wiki: "https://en.wikipedia.org/wiki/Indian_independence_movement",
  },
  {
    id: "fall-of-the-berlin-wall",
    name: "Fall of the Berlin Wall",
    aliases: ["berlin wall", "berlin wall fall", "the wall coming down"],
    category: "incident",
    region: "Europe",
    era: "1989",
    difficulty: 2,
    hints: [
      "Most events build something; I am famous because something came down — and a divided world came down with it.",
      "I am a 1980s political turning point, the symbolic climax of the Cold War.",
      "I took place in a divided German capital, where East and West had stared at each other across concrete for decades.",
      "Crowds with hammers and chisels danced atop a graffiti-covered concrete barrier that had separated families since 1961, while border guards stood aside.",
      "9 November 1989. Checkpoint Charlie swung open, East Germans poured west, and within a year Germany was reunified.",
    ],
    bio: "On 9 November 1989, East Germany opened its border, and crowds began dismantling the barrier that had divided Berlin since 1961 — a defining moment in the end of the Cold War.",
    wiki: "https://en.wikipedia.org/wiki/Fall_of_the_Berlin_Wall",
  },
  {
    id: "sinking-of-the-titanic",
    name: "Sinking of the Titanic",
    aliases: ["titanic", "rms titanic", "titanic disaster"],
    category: "incident",
    region: "Europe",
    era: "1912",
    difficulty: 2,
    hints: [
      "I turned the proudest machine of an age into a lesson in humility, over two hours and forty minutes in the freezing dark.",
      "I am an early-20th-century maritime disaster from the golden age of ocean liners.",
      "I unfolded in the North Atlantic, four days into a maiden voyage from Southampton toward New York.",
      "The largest ship of her time grazed an iceberg shortly before midnight; her lifeboats had room for barely half the souls aboard.",
      "15 April 1912. Around 1,500 lives were lost as the band reportedly played on; James Cameron's 1997 film about me won 11 Oscars.",
    ],
    bio: "The RMS Titanic struck an iceberg and went down in the North Atlantic on 15 April 1912, killing about 1,500 people on its maiden voyage.",
    wiki: "https://en.wikipedia.org/wiki/Sinking_of_the_Titanic",
  },
  {
    id: "salt-march",
    name: "Salt March",
    aliases: ["dandi march", "salt satyagraha", "dandi"],
    category: "incident",
    region: "Asia",
    era: "1930",
    difficulty: 3,
    tags: ["india"],
    hints: [
      "I proved that an empire could be shaken by something small enough to hold in a closed fist.",
      "I am a 1930s act of nonviolent protest, a landmark of a colony's freedom movement.",
      "I wound 240 miles through the villages of western India, from a riverside ashram to the Arabian Sea coast.",
      "A frail man with a walking stick led thousands on foot for 24 days, ending at a beach where he picked up a pinch of white crystal the law said he could not make.",
      "1930. Gandhi walked from Sabarmati Ashram to a seaside village in Gujarat to break the British monopoly on a kitchen staple.",
    ],
    bio: "In March–April 1930, Mahatma Gandhi led a 240-mile nonviolent protest to the sea at Dandi to defy the British salt tax, galvanising India's freedom movement.",
    wiki: "https://en.wikipedia.org/wiki/Salt_March",
  },
];
