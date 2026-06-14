import type { Metadata } from "next";
import Link from "next/link";
import ChallengePlay from "@/components/ChallengePlay";
import { figureById, genreOfFigure } from "@/lib/server/pool";
import { openRound } from "@/lib/server/roundToken";

export const metadata: Metadata = {
  title: "A challenge for you",
  description: "Five hints. Can you name the figure faster than your friend?",
  // Token URLs are infinite and ephemeral — keep them out of search indexes.
  robots: { index: false, follow: false },
};

interface Props {
  params: { token: string };
  searchParams: { by?: string; s?: string };
}

export default function ChallengePage({ params, searchParams }: Props) {
  const token = decodeURIComponent(params.token);
  const payload = openRound(token);
  const figure = payload ? figureById(payload.f) : null;

  if (!payload || !figure || payload.m !== "practice") {
    return (
      <main className="mx-auto w-full max-w-md px-4 py-12 text-center">
        <h1 className="font-type text-2xl font-bold text-gold">Invalid challenge link</h1>
        <p className="mt-3 text-sm text-faded">
          This link is broken or was tampered with. Ask your friend to send a new one.
        </p>
        <Link href="/" className="mt-6 inline-block text-sm text-gold underline">
          Play today&apos;s puzzle instead →
        </Link>
      </main>
    );
  }

  const by = typeof searchParams.by === "string" ? searchParams.by.slice(0, 30) : undefined;
  const s = Number.parseInt(searchParams.s ?? "", 10);
  const theirHints = Number.isInteger(s) && s >= 0 && s <= 5 ? s : undefined;

  return (
    <ChallengePlay
      token={token}
      firstHint={figure.hints[0]}
      category={figure.category}
      genre={genreOfFigure(figure.id) ?? undefined}
      image={figure.image}
      by={by}
      theirHints={theirHints}
    />
  );
}
