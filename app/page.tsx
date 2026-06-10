import type { Metadata } from "next";
import DailyHub from "@/components/DailyHub";
import HomeMemo from "@/components/HomeMemo";
import { GAME_NAME, GAME_TAGLINE, GAME_URL } from "@/lib/config";
import { getDailySetPublic } from "@/lib/server/daily";

/** Rendered per-request so the puzzles roll over exactly at UTC midnight. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: GAME_NAME,
  url: GAME_URL,
  description: `${GAME_TAGLINE} Five free daily guessing games: movies, actors, famous people, places, songs and more — five progressive hints each.`,
  applicationCategory: "GameApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function HomePage() {
  const set = getDailySetPublic();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DailyHub set={set} />

      <HomeMemo />
    </>
  );
}
