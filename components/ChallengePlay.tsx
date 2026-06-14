"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import RoundBoard, { type FinishedInfo } from "@/components/RoundBoard";
import UnlockToast from "@/components/UnlockToast";
import { awardEvent, type AchievementDef } from "@/lib/achievements";
import { sendRoundAction } from "@/lib/roundClient";
import type { FigureImage } from "@/types/game";

interface Props {
  token: string;
  firstHint: string;
  category: string;
  /** Genre id — scopes the guess autocomplete. */
  genre?: string;
  /** Optional visual clue shown with the case. */
  image?: FigureImage;
  /** Challenger's display name, if the link carried one. */
  by?: string;
  /** Challenger's hint count (1–5), if carried. 0 = challenger failed. */
  theirHints?: number;
}

export default function ChallengePlay({ token, firstHint, category, genre, image, by, theirHints }: Props) {
  const { locale, t } = useLocale();
  const [copied, setCopied] = useState(false);
  const [unlocks, setUnlocks] = useState<AchievementDef[]>([]);
  const [hints, setHints] = useState<string[] | null>(null);

  // Fetch the localized first hint when the player isn't on English.
  useEffect(() => {
    if (locale === "en") {
      setHints([firstHint]);
      return;
    }
    let cancelled = false;
    fetch("/api/round/first", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, locale }),
    })
      .then((r) => r.json())
      .then((d: { hints?: string[] }) => {
        if (!cancelled) setHints(d.hints?.length ? d.hints : [firstHint]);
      })
      .catch(() => {
        if (!cancelled) setHints([firstHint]);
      });
    return () => {
      cancelled = true;
    };
  }, [locale, token, firstHint]);

  function onFinish(info: FinishedInfo) {
    if (theirHints === undefined) return;
    const beatThem = info.won && (theirHints === 0 || info.hintsUsed < theirHints);
    if (beatThem) setUnlocks(awardEvent({ type: "challengeWin" }));
  }

  async function copyRematch(tok: string, mine: number, won: boolean) {
    try {
      const s = won ? String(mine) : "0";
      const url = `${window.location.origin}/c/${encodeURIComponent(tok)}?by=${encodeURIComponent(t("challenge.rival"))}&s=${s}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  function comparison(info: FinishedInfo) {
    if (theirHints === undefined) return null;
    const challenger = by || t("challenge.yourChallenger");
    if (!info.won && theirHints === 0) return t("challenge.bothFailed", { name: challenger });
    if (!info.won) return t("challenge.theyWon", { name: challenger, n: theirHints });
    if (theirHints === 0) return t("challenge.theyFailed", { name: challenger });
    if (info.hintsUsed < theirHints)
      return t("challenge.youWin", { mine: info.hintsUsed, name: challenger, theirs: theirHints });
    if (info.hintsUsed === theirHints) return t("challenge.deadHeat", { n: info.hintsUsed });
    return t("challenge.theyTakeIt", { mine: info.hintsUsed, name: challenger, theirs: theirHints });
  }

  return (
    <main className="mx-auto w-full max-w-md px-4">
      <h1 className="mt-6 text-center font-type text-2xl font-bold text-gold">
        {t("challenge.title")}
      </h1>
      <p className="mt-1 text-center text-sm text-faded">
        {by ? t("challenge.challengesYou", { name: by }) : t("challenge.friendChallenges")}
      </p>

      {hints !== null && (
        <RoundBoard
          key={hints[0]}
          firstHint={hints[0]}
          category={category}
          genre={genre}
          image={image}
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
                  {copied ? t("challenge.linkCopied") : t("challenge.passItOn")}
                </button>
              )}
              <Link
                href="/"
                className="block w-full rounded-lg bg-gold px-4 py-2.5 text-center font-semibold text-ink"
              >
                {t("challenge.playDaily")}
              </Link>
            </div>
          )}
        />
      )}

      <UnlockToast unlocks={unlocks} onDone={() => setUnlocks([])} />
    </main>
  );
}
