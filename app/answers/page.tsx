import type { Metadata } from "next";
import Link from "next/link";
import { GAME_NAME, LAUNCH_DATE_UTC } from "@/lib/config";
import { dateKeyOfEpochDay, epochDay, utcDateKey } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Today's Answer & Past Solutions",
  description: `Looking for today's ${GAME_NAME} answer? Yesterday's solution and every past puzzle answer, revealed with all five hints explained.`,
  alternates: { canonical: "/answers" },
};

export const dynamic = "force-dynamic";

export default function AnswersPage() {
  const todayDay = epochDay(utcDateKey());
  const launchDay = epochDay(LAUNCH_DATE_UTC);
  const count = todayDay - launchDay;

  const entries = Array.from({ length: Math.max(0, count) }, (_, i) => {
    const day = todayDay - 1 - i;
    return { dateKey: dateKeyOfEpochDay(day), number: day - launchDay + 1 };
  });

  return (
    <main className="mx-auto w-full max-w-md px-4">
      <h1 className="mt-6 text-center font-type text-2xl font-bold text-gold">{GAME_NAME} Answers</h1>
      <p className="mt-2 text-center text-sm leading-relaxed text-faded">
        Stuck on today&apos;s puzzle? No spoilers here until the day is over — today&apos;s
        answer appears at midnight UTC. Until then, the best hint is the next hint:{" "}
        <Link href="/" className="text-gold underline">keep playing</Link>.
      </p>

      {entries.length === 0 ? (
        <p className="mt-10 text-center text-sm text-faded">
          No past answers yet — puzzle #1 is still live. Come back tomorrow!
        </p>
      ) : (
        <>
          <h2 className="mt-8 font-type text-sm uppercase tracking-widest text-faded">
            Solved cases
          </h2>
          <ul className="mt-3 space-y-2">
            {entries.map((e) => (
              <li key={e.dateKey}>
                <Link
                  href={`/answers/${e.dateKey}`}
                  className="flex items-center justify-between rounded-lg border border-edge bg-panel px-4 py-3 hover:border-gold/60"
                >
                  <span className="font-semibold">Puzzle #{e.number} answers</span>
                  <span className="text-sm text-faded">{e.dateKey}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
