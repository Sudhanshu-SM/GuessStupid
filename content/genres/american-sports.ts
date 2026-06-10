import "server-only";
import type { Figure } from "@/types/game";

/**
 * American Sports Legends pool — NBA, NFL, MLB, boxing, tennis. SERVER-ONLY.
 * Hint ladder: 1 cryptic · 2 era+domain · 3 origin/setting · 4 signature detail (no proper nouns) · 5 near-giveaway.
 * QA rules: no hint contains the answer's name; aliases cover common spellings/short forms.
 */
export const AMERICAN_SPORTS: Figure[] = [
  {
    id: "michael-jordan",
    name: "Michael Jordan",
    aliases: ["mj", "jordan", "air jordan", "micheal jordan"],
    category: "basketball-player",
    region: "North America",
    era: "1963–",
    difficulty: 1,
    hints: [
      "Cut from my high-school varsity team, I responded by becoming the reason people say 'greatest of all time'.",
      "I am a basketball player who dominated the 1990s NBA.",
      "I starred for North Carolina in college, then spent my prime with a team from Chicago.",
      "I won six championships in two three-peats, retired mid-career to play minor-league baseball, and my silhouette mid-dunk is a shoe logo.",
      "Number 23 of the Chicago Bulls — 'His Airness' — star of Space Jam and the face of a billion-dollar sneaker empire.",
    ],
    bio: "Six-time NBA champion with the Chicago Bulls, widely regarded as the greatest basketball player of all time.",
    wiki: "https://en.wikipedia.org/wiki/Michael_Jordan",
  },
  {
    id: "babe-ruth",
    name: "Babe Ruth",
    aliases: ["the babe", "george herman ruth", "bambino", "babe ruthe"],
    category: "baseball-player",
    region: "North America",
    era: "1895–1948",
    difficulty: 1,
    hints: [
      "A team sold me to pay for a Broadway show, and the buyers' rivals didn't win a title for 86 years — they blamed my curse.",
      "I was a baseball player of the 1920s and 30s, the sport's first true superstar.",
      "A rowdy kid from Baltimore reform school, I began as a star pitcher in Boston before moving to New York.",
      "I supposedly pointed to the bleachers and hit the next pitch exactly there; my 714 home runs stood as the record for decades.",
      "'The Sultan of Swat' — the Yankees legend whose name is shorthand for being the greatest at anything, and a candy bar people think is named after me.",
    ],
    bio: "The New York Yankees slugger who transformed baseball in the 1920s and remains its most mythic figure.",
    wiki: "https://en.wikipedia.org/wiki/Babe_Ruth",
  },
  {
    id: "tom-brady",
    name: "Tom Brady",
    aliases: ["brady", "tb12", "thomas brady"],
    category: "football-player",
    region: "North America",
    era: "1977–",
    difficulty: 1,
    hints: [
      "Six teams passed on me 198 times in one draft; I spent the next two decades making all of them regret it.",
      "I am an American football quarterback who played into my mid-40s.",
      "Drafted in the sixth round out of Michigan, I spent twenty years in New England before finishing in Florida.",
      "I won seven championship rings — more than any single franchise — engineered a 28–3 comeback, and was suspended over deflated balls.",
      "The Patriots and Buccaneers quarterback, the NFL's undisputed GOAT, once married to supermodel Gisele.",
    ],
    bio: "Seven-time Super Bowl champion quarterback with the Patriots and Buccaneers — the most decorated player in NFL history.",
    wiki: "https://en.wikipedia.org/wiki/Tom_Brady",
  },
  {
    id: "muhammad-ali",
    name: "Muhammad Ali",
    aliases: ["ali", "cassius clay", "muhammed ali", "mohammad ali"],
    category: "boxer",
    region: "North America",
    era: "1942–2016",
    difficulty: 1,
    hints: [
      "I told the world exactly which round my opponents would fall, and the world kept tuning in to check.",
      "I was a heavyweight boxer who ruled the ring from the 1960s to the 70s.",
      "Born in Louisville, Kentucky, I won Olympic gold at 18 and later changed my name after converting to Islam.",
      "Stripped of my title for refusing the Vietnam draft, I returned to win the 'Rumble in the Jungle' and the 'Thrilla in Manila'.",
      "'Float like a butterfly, sting like a bee' — the three-time heavyweight champion simply called The Greatest.",
    ],
    bio: "Three-time heavyweight champion and cultural icon who 'floated like a butterfly' — among the most celebrated athletes ever.",
    wiki: "https://en.wikipedia.org/wiki/Muhammad_Ali",
  },
  {
    id: "serena-williams",
    name: "Serena Williams",
    aliases: ["serena", "serena willams", "s williams"],
    category: "tennis-player",
    region: "North America",
    era: "1981–",
    difficulty: 1,
    hints: [
      "My father coached me on cracked public courts with a plan written before I was born — it worked 23 times over.",
      "I am a tennis player who dominated the women's game across three decades.",
      "I grew up practising in Compton, California, alongside an older sister who also became world No. 1.",
      "I won 23 Grand Slam singles titles — one while pregnant — and completed a non-calendar sweep of all four majors twice.",
      "The younger Williams sister, queen of the power serve, arguably the greatest women's tennis player in history.",
    ],
    bio: "Winner of 23 Grand Slam singles titles — the most of any player in the Open Era — and a global sports icon.",
    wiki: "https://en.wikipedia.org/wiki/Serena_Williams",
  },
];
