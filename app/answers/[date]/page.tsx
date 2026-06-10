import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GAME_NAME, LAUNCH_DATE_UTC } from "@/lib/config";
import { epochDay, utcDateKey } from "@/lib/dates";
import { DAILY_SLOTS, getDailyFigure, getDailyGenre, getPuzzleNumber } from "@/lib/server/daily";
import { genreLabel } from "@/types/genres";

export const dynamic = "force-dynamic";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isRevealable(date: string): boolean {
  // Strictly past puzzles only — today's answers must never render here.
  return DATE_RE.test(date) && date >= LAUNCH_DATE_UTC && date < utcDateKey();
}

function prettyDate(dateKey: string): string {
  return new Date(`${dateKey}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function generateMetadata({ params }: { params: { date: string } }): Metadata {
  if (!isRevealable(params.date)) return { title: "Answers not available yet" };
  const number = getPuzzleNumber(params.date);
  return {
    title: `Puzzle #${number} Answers (${prettyDate(params.date)})`,
    description: `All five solutions to ${GAME_NAME} #${number} from ${prettyDate(params.date)} — every genre, with all five hints explained.`,
    alternates: { canonical: `/answers/${params.date}` },
  };
}

export default function AnswerPage({ params }: { params: { date: string } }) {
  if (!isRevealable(params.date)) notFound();

  const number = getPuzzleNumber(params.date);
  const daysAgo = epochDay(utcDateKey()) - epochDay(params.date);
  const slots = Array.from({ length: DAILY_SLOTS }, (_, slot) => ({
    slot,
    genre: getDailyGenre(params.date, slot),
    figure: getDailyFigure(params.date, slot),
  }));

  return (
    <main className="mx-auto w-full max-w-md px-4">
      <p className="mt-6 text-center font-type text-xs uppercase tracking-widest text-faded">
        {GAME_NAME} · Case #{number} · {prettyDate(params.date)}
        {daysAgo === 1 ? " (yesterday)" : ""}
      </p>
      <h1 className="mt-2 text-center font-type text-2xl font-bold text-gold">
        The day&apos;s five answers
      </h1>

      <div className="mt-6 space-y-8">
        {slots.map(({ slot, genre, figure }) => (
          <section key={slot} aria-label={`File ${slot + 1}: ${genreLabel(genre)}`}>
            <p className="font-type text-xs uppercase tracking-widest text-faded">
              File {slot + 1}/{DAILY_SLOTS} · <span className="text-gold">{genreLabel(genre)}</span>
            </p>
            <h2 className="mt-1 font-type text-2xl font-bold text-gold">{figure.name}</h2>
            <p className="text-sm text-faded">{figure.era}</p>

            <div className="mt-3 rounded-xl border border-edge bg-panel p-5">
              <p className="text-sm leading-relaxed">{figure.bio}</p>
              <a
                href={figure.wiki}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-gold underline"
              >
                Read the full story →
              </a>
            </div>

            <details className="mt-3">
              <summary className="cursor-pointer font-type text-xs uppercase tracking-widest text-faded hover:text-parchment">
                The five pieces of evidence
              </summary>
              <ol className="mt-3 space-y-3">
                {figure.hints.map((hint, i) => (
                  <li key={i} className="rounded-sm border border-edge bg-panel p-4">
                    <p className="font-type text-xs uppercase tracking-widest text-gold">
                      Evidence #{i + 1}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">{hint}</p>
                  </li>
                ))}
              </ol>
            </details>
          </section>
        ))}
      </div>

      <div className="mt-8 space-y-2">
        <Link
          href="/"
          className="block w-full rounded-lg bg-gold px-4 py-2.5 text-center font-semibold text-ink"
        >
          Play today&apos;s five challenges
        </Link>
        <Link
          href="/answers"
          className="block py-2 text-center text-sm text-gold underline"
        >
          All past answers
        </Link>
      </div>
    </main>
  );
}
