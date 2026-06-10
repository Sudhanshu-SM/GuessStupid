import type { Metadata } from "next";
import Link from "next/link";
import DailyHub from "@/components/DailyHub";
import { GAME_NAME, GAME_TAGLINE, GAME_URL, MAX_HINTS } from "@/lib/config";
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

      <section className="paper-sheet relative mx-auto mt-16 w-full max-w-md rotate-[0.4deg] rounded-sm p-6 text-sm leading-relaxed text-pencil">
        <span className="tape -top-2.5 left-6 -rotate-6" aria-hidden="true" />
        <span className="tape -top-2.5 right-6 rotate-3" aria-hidden="true" />
        <p className="font-type text-[10px] uppercase tracking-[0.35em] text-stamp" aria-hidden="true">
          Memo · for new detectives
        </p>
        <h2 className="mt-1 font-type text-lg font-bold text-inkwell">
          {GAME_NAME}: five daily guessing games
        </h2>
        <p className="mt-2">
          Every day at midnight UTC, {GAME_NAME} opens five case files, each from a
          different genre — Bollywood and Hollywood movies and actors, famous people,
          cricket legends, iconic places, hit songs, mythology, and more. Everyone in the
          world gets the same five puzzles. Each starts with one cryptic hint and gives
          you up to {MAX_HINTS}, each more revealing than the last. A wrong guess (or a
          skip) costs you the next hint, so the best players crack the case early. Think
          Wordle, but five times a day and never boring.
        </p>
        <p className="mt-3">
          Solve cases to grow your daily streak, see how you rank against every other
          player, and share your spoiler-free emoji results. Beyond the dailies, there&apos;s{" "}
          <Link href="/solo" className="text-stamp underline">Solo Play</Link> — unlimited
          rounds in any genre you choose — and{" "}
          <Link href="/room" className="text-stamp underline">multiplayer battles</Link>{" "}
          where you race friends in a live room.
        </p>

        <h2 className="mt-8 font-type text-lg font-bold text-inkwell">Frequently asked questions</h2>
        <h3 className="mt-3 font-semibold text-inkwell">When do new puzzles come out?</h3>
        <p className="mt-1">
          Five new challenges appear daily at midnight UTC — the same moment for every
          player worldwide.
        </p>
        <h3 className="mt-3 font-semibold text-inkwell">Is {GAME_NAME} free?</h3>
        <p className="mt-1">
          Yes — the daily challenges, Solo Play, and multiplayer battles are all free,
          with no account required.
        </p>
        <h3 className="mt-3 font-semibold text-inkwell">What genres can I play?</h3>
        <p className="mt-1">
          Famous people, Bollywood and Hollywood movies and actors, Indian daily soaps,
          show characters, famous incidents and places, cricketers and sports stars,
          Indian mythology, cartoons and anime, and Hindi and English songs. In{" "}
          <Link href="/solo" className="text-stamp underline">Solo Play</Link> and{" "}
          <Link href="/room" className="text-stamp underline">battles</Link> you pick the
          genre yourself.
        </p>
        <h3 className="mt-3 font-semibold text-inkwell">How does multiplayer work?</h3>
        <p className="mt-1">
          Create a <Link href="/room" className="text-stamp underline">room</Link>, pick a
          genre, share the 5-letter code, and play five rounds head-to-head. Hints reveal
          every 20 seconds; guessing correctly with fewer hints and in less time scores
          more points.
        </p>
        <p className="mt-6 rotate-[-1deg] text-right font-hand text-xl text-stamp" aria-hidden="true">
          — good luck, detective.
        </p>
      </section>
    </>
  );
}
