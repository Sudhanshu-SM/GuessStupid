"use client";

import { useState } from "react";
import Confetti from "@/components/Confetti";
import Countdown from "@/components/Countdown";
import { useT } from "@/components/i18n/LocaleProvider";
import UnlockToast from "@/components/UnlockToast";
import { awardEvent, type AchievementDef } from "@/lib/achievements";
import { MAX_HINTS } from "@/lib/config";
import { percentBeaten, type DailyAggregate } from "@/lib/percentile";
import { buildShareText, shareSquares } from "@/lib/share";
import type { Stats } from "@/lib/stats";

interface Props {
  won: boolean;
  hintsUsed: number;
  puzzleNumber: number;
  /** Which genre this challenge came from — included in the share text. */
  genreLabel: string;
  answer: { name: string; bio: string; era: string; wiki: string };
  stats: Stats | null;
  agg?: DailyAggregate | null;
  /** Back to the daily hub's case list. */
  onBack?: () => void;
}

export default function ResultPanel({
  won,
  hintsUsed,
  puzzleNumber,
  genreLabel,
  answer,
  stats,
  agg,
  onBack,
}: Props) {
  const t = useT();
  const pct = percentBeaten(agg ?? null, won, hintsUsed);
  const [copied, setCopied] = useState(false);
  const [unlocks, setUnlocks] = useState<AchievementDef[]>([]);

  async function share() {
    const text = buildShareText(puzzleNumber, genreLabel, won, hintsUsed);
    setUnlocks(awardEvent({ type: "share" }));
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      throw new Error("no web share");
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        /* clipboard blocked — nothing else to do */
      }
    }
  }

  return (
    <section className="mt-6 space-y-5 animate-hint-in" aria-label={t("result.resultAria")}>
      {won && <Confetti />}

      {/* The suspect's dossier, with the verdict stamped across its corner. */}
      <div className="paper-sheet -rotate-[0.4deg] rounded-sm p-5 pb-6 pt-7 text-center">
        <span className="pushpin" style={{ left: "50%" }} aria-hidden="true" />
        <div
          className={`stamp stamp-slam absolute -top-3 right-2 z-10 text-xl ${won ? "" : "stamp-cold"}`}
          aria-hidden="true"
        >
          {won ? t("result.caseClosed") : t("result.coldCase")}
        </div>
        <p
          className={`font-type text-xs uppercase tracking-[0.3em] ${won ? "text-approve" : "text-stamp"}`}
        >
          {won
            ? hintsUsed === 1
              ? t("result.identifiedOne")
              : t("result.identifiedMany", { n: hintsUsed })
            : t("result.walkedFree")}
        </p>
        <h2 className="mt-2 font-type text-3xl text-inkwell">{answer.name}</h2>
        <p className="-rotate-1 font-hand text-xl text-stamp">{answer.era}</p>
        <p className="mt-3 text-sm leading-relaxed text-pencil">{answer.bio}</p>
        <a
          href={answer.wiki}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block font-type text-sm text-stamp underline underline-offset-2"
        >
          {t("result.readDossier")}
        </a>
      </div>

      {/* Share slip: the spoiler-free emoji grid, taped to the board. */}
      <div className="paper-sheet relative rotate-[0.6deg] rounded-sm p-5 pt-6 text-center">
        <span
          className="tape -top-2.5 left-1/2 -ml-11 -rotate-3"
          aria-hidden="true"
        />
        <p className="text-2xl tracking-widest" aria-hidden="true">
          {shareSquares(won, hintsUsed)}
        </p>
        <p className="mt-1 font-type text-xs uppercase tracking-wider text-pencil">
          {won ? `${hintsUsed}/${MAX_HINTS}` : `X/${MAX_HINTS}`}
          {stats
            ? t("result.streakLine", { current: stats.currentStreak, best: stats.bestStreak })
            : ""}
        </p>
        {agg && agg.players > 0 && (
          <p className="mt-1 font-type text-xs uppercase tracking-wider text-pencil">
            {t("result.detectives", { n: agg.players.toLocaleString() })}
            {pct !== null ? t("result.outsleuthed", { pct }) : ""}
          </p>
        )}
        <button
          type="button"
          onClick={share}
          className="mt-3 w-full rounded-sm border-2 border-inkwell/30 bg-stamp px-4 py-2.5 font-type uppercase tracking-[0.25em] text-paper shadow-paper transition-transform active:translate-y-px"
        >
          {copied ? t("result.copied") : t("result.leakFile")}
        </button>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mt-2 w-full rounded-lg border border-edge px-4 py-2.5 text-sm text-faded hover:text-parchment"
          >
            {t("result.backToToday")}
          </button>
        )}
      </div>

      <Countdown />
      <UnlockToast unlocks={unlocks} onDone={() => setUnlocks([])} />
    </section>
  );
}
