import type { Metadata } from "next";
import Link from "next/link";
import { GAME_NAME, MAX_HINTS } from "@/lib/config";

export const metadata: Metadata = {
  title: "About",
  description: `What ${GAME_NAME} is, how the daily guessing games work, and how to get in touch.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="font-type text-2xl font-bold text-gold">About {GAME_NAME}</h1>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-faded">
        <p>
          {GAME_NAME} is a free daily guessing game. Each day we open five case files,
          each from a different genre — famous people, Bollywood and Hollywood movies and
          actors, cricket legends, iconic places, hit songs, mythology, and more — and
          give you {MAX_HINTS} hints per case, starting cryptic and getting more precise.
        </p>
        <p>
          A wrong guess or a skip reveals the next hint. Solve each puzzle in as few
          hints as possible, build a streak, and share your results with friends. Beyond
          the dailies there&apos;s Solo Play (unlimited rounds in your favourite genre)
          and live multiplayer battle rooms.
        </p>
        <p>
          New puzzles go live at midnight UTC, and everyone in the world gets the same
          five — so compare scores, not spoilers.
        </p>
        <p>
          Questions, hint corrections, or subject suggestions:{" "}
          <a href="mailto:sudhanshu26112004@gmail.com" className="text-gold underline">
            get in touch
          </a>
          .
        </p>
      </div>
      <Link href="/" className="mt-6 inline-block text-sm text-gold underline">
        ← Back to today&apos;s cases
      </Link>
    </main>
  );
}
