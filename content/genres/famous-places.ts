import "server-only";
import type { Figure } from "@/types/game";

/**
 * Famous places pool. SERVER-ONLY — never import from client components.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const FAMOUS_PLACES: Figure[] = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    aliases: ["taj", "the taj", "tajmahal"],
    category: "place",
    region: "Asia",
    era: "1632–1653",
    difficulty: 1,
    tags: ["india"],
    hints: [
      "I am grief made permanent — proof that an emperor's heartbreak can outshine his throne.",
      "I am a 17th-century Mughal monument, a masterpiece of Indo-Islamic architecture.",
      "I stand on the bank of the Yamuna river, in a north Indian city now famous mostly because of me.",
      "I am a white marble mausoleum with a great central dome and four minarets, and I seem to change colour from dawn to moonlight.",
      "Shah Jahan built me at Agra in memory of his beloved empress; I am a wonder of the world and India's most photographed building.",
    ],
    bio: "A white marble mausoleum in Agra built by Mughal emperor Shah Jahan for his wife Mumtaz Mahal, and one of the New Seven Wonders of the World.",
    wiki: "https://en.wikipedia.org/wiki/Taj_Mahal",
  },
  {
    id: "eiffel-tower",
    name: "Eiffel Tower",
    aliases: ["eiffel", "the eiffel", "tour eiffel"],
    category: "place",
    region: "Europe",
    era: "1889",
    difficulty: 1,
    hints: [
      "Artists once petitioned to have me demolished as a monstrosity; now an entire nation's identity leans on my iron shoulders.",
      "I am a 19th-century feat of engineering, built as the grand entrance to a world exposition.",
      "I stand on the Champ de Mars beside the Seine, in a capital the world associates with romance.",
      "I am a lattice of wrought iron around 330 metres tall, and every evening on the hour I sparkle with thousands of lights.",
      "Built for the 1889 World's Fair in Paris and named after my chief engineer, I was the tallest structure on Earth for 41 years.",
    ],
    bio: "A wrought-iron lattice landmark in Paris designed by Gustave Eiffel's company for the 1889 World's Fair, now among the most visited monuments on Earth.",
    wiki: "https://en.wikipedia.org/wiki/Eiffel_Tower",
  },
  {
    id: "great-wall-of-china",
    name: "Great Wall of China",
    aliases: ["great wall", "the great wall"],
    category: "place",
    region: "Asia",
    era: "c. 220 BC – 1644",
    difficulty: 2,
    hints: [
      "I was built to keep invaders out; today I welcome ten million visitors a year instead.",
      "I am an ancient military fortification, begun more than two millennia ago and extended dynasty after dynasty.",
      "I snake across the mountains, grasslands and deserts of East Asia, guarding the northern frontier of its oldest continuous civilisation.",
      "I am a stone-and-brick rampart studded with watchtowers, stretching over 21,000 kilometres — the longest thing humans have ever built.",
      "Begun under Qin Shi Huang and rebuilt by the Ming dynasty, I am Beijing's most famous day trip; the 'visible from space' story about me is a myth.",
    ],
    bio: "A vast system of fortifications stretching over 21,000 km across northern China, built and rebuilt from the Qin dynasty through the Ming.",
    wiki: "https://en.wikipedia.org/wiki/Great_Wall_of_China",
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu",
    aliases: ["machu pichu", "macchu picchu", "machu picchu peru"],
    category: "place",
    region: "South America",
    era: "c. 1450",
    difficulty: 2,
    hints: [
      "Clouds hid me so well that the empire that built me fell without my conquerors ever finding me.",
      "I am a 15th-century royal estate from the height of a great Andean empire.",
      "I sit on a mountain ridge in Peru, 2,430 metres above a winding river valley.",
      "My dry-stone temples and terraces were fitted without mortar, so precisely that a knife blade cannot slip between the stones.",
      "The 'Lost City of the Incas', revealed to the world by Hiram Bingham in 1911; trekkers reach me via the Inca Trail from Cusco.",
    ],
    bio: "A 15th-century Inca citadel set high in the Peruvian Andes, abandoned during the Spanish conquest and brought to global attention in 1911.",
    wiki: "https://en.wikipedia.org/wiki/Machu_Picchu",
  },
  {
    id: "petra",
    name: "Petra",
    aliases: ["petra jordan", "rose city", "the rose city"],
    category: "place",
    region: "Middle East",
    era: "c. 300 BC",
    difficulty: 3,
    hints: [
      "I was carved, not built — a whole city chiselled out of living rock, then lost to the outside world for centuries.",
      "I am an ancient trading capital that flourished on the incense routes around the time of the Romans.",
      "I hide among the desert canyons of southern Jordan, entered through a single narrow gorge.",
      "My most famous facade, cut into rose-pink sandstone, appears suddenly at the end of a kilometre-long crack in the mountains.",
      "The Nabataeans' rose-red city; my Treasury starred in Indiana Jones and the Last Crusade, and I became a wonder of the world in 2007.",
    ],
    bio: "An ancient Nabataean city in southern Jordan famed for its rock-cut architecture, rediscovered for the West in 1812 and named a New Seven Wonder in 2007.",
    wiki: "https://en.wikipedia.org/wiki/Petra",
  },
];
