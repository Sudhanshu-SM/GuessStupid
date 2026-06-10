"use client";

import Link from "next/link";
import { useState } from "react";
import RoundBoard, { type FinishedInfo } from "@/components/RoundBoard";
import UnlockToast from "@/components/UnlockToast";
import { awardEvent, type AchievementDef } from "@/lib/achievements";
import { sendRoundAction } from "@/lib/roundClient";

interface Props {
  token: string;
  firstHint: string;
  category: string;
  /** Genre id — scopes the guess autocomplete. */
  genre?: string;
  /** Challenger's display name, if the link carried one. */
  by?: string;
  /** Challenger's hint count (1–5), if carried. 0 = challenger failed. */
  theirHints?: number;
}

export default function ChallengePlay({ token, firstHint, category, genre, by, theirHints }: Props) {
  const [copied, setCopied] = useState(false);
  const [unlocks, setUnlocks] = useState<AchievementDef[]>([]);

  function onFinish(info: FinishedInfo) {
    if (theirHints === undefined) return;
    const beatThem = info.won && (theirHints === 0 || info.hintsUsed < theirHints);
    if (beatThem) setUnlocks(awardEvent({ type: "challengeWin" }));
  }

  async function copyRematch(t: string, mine: number, won: boolean) {
    try {
      const s = won ? String(mine) : "0";
      const url = `${window.location.origin}/c/${encodeURIComponent(t)}?by=${encodeURIComponent("a rival")}&s=${s}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  function comparison(info: FinishedInfo) {
    if (theirHints === undefined) return null;
    const challenger = by || "Your challenger";
    if (!info.won && theirHints === 0) return `${challenger} failed too. Call it a draw.`;
    if (!info.won) return `${challenger} got it in ${theirHints} — this round is theirs.`;
    if (theirHints === 0) return `${challenger} failed. You win!`;
    if (info.hintsUsed < theirHints) return `You: ${info.hintsUsed} hints · ${challenger}: ${theirHints}. You win!`;
    if (info.hintsUsed === theirHints) return `Both of you needed ${info.hintsUsed} hints. Dead heat.`;
    return `You: ${info.hintsUsed} hints · ${challenger}: ${theirHints}. They take it.`;
  }

  return (
    <main className="mx-auto w-full max-w-md px-4">
      <h1 className="mt-6 text-center font-type text-2xl font-bold text-gold">Challenge</h1>
      <p className="mt-1 text-center text-sm text-faded">
        {by ? `${by} challenges you: who is this?` : "A friend challenges you: who is this?"}
      </p>

      <RoundBoard
        firstHint={firstHint}
        category={category}
        genre={genre}
        initialToken={token}
        send={sendRoundAction}
        onFinish={onFinish}
        resultExtra={(info) => (
          <div className="space-y-3">
            {comparison(info) && (
              <p className="rounded-xl border border-edge bg-panel p-4 text-center text-sm font-semibold">
                {comparison(info)}
              </p>
            )}
            {info.challengeToken && (
              <button
                type="button"
                onClick={() => void copyRematch(info.challengeToken as string, info.hintsUsed, info.won)}
                className="w-full rounded-lg border border-edge px-4 py-2.5 text-sm text-faded hover:text-parchment"
              >
                {copied ? "Link copied!" : "Pass it on — challenge someone else"}
              </button>
            )}
            <Link
              href="/"
              className="block w-full rounded-lg bg-gold px-4 py-2.5 text-center font-semibold text-ink"
            >
              Play today&apos;s daily puzzle
            </Link>
          </div>
        )}
      />

      <UnlockToast unlocks={unlocks} onDone={() => setUnlocks([])} />
    </main>
  );
}
