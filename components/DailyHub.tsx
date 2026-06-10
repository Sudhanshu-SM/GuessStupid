"use client";

import { useCallback, useEffect, useState } from "react";
import Game from "@/components/Game";
import Header from "@/components/Header";
import HowToPlay from "@/components/HowToPlay";
import { interp } from "@/components/i18n/interp";
import { useLocale } from "@/components/i18n/LocaleProvider";
import StatsModal from "@/components/StatsModal";
import UnlockToast from "@/components/UnlockToast";
import { awardEvent, type AchievementDef } from "@/lib/achievements";
import { loadSlotSummaries, type SlotSummary } from "@/lib/dayState";
import { buildDailySummaryText, shareSquares } from "@/lib/share";
import { loadStats, type Stats } from "@/lib/stats";
import { GENRES } from "@/types/genres";
import type { DailySetPublic } from "@/types/game";

const HELP_KEY = "gs-seen-help-v1";

function emojiOf(genreId: string): string {
  return GENRES.find((g) => g.id === genreId)?.emoji ?? "🗂️";
}

/**
 * The daily desk: today's five case files, one per genre. Pick a file to play;
 * solved files show the spoiler-free result. All five done → share the day.
 */
export default function DailyHub({ set }: { set: DailySetPublic }) {
  const { locale, t } = useLocale();
  const [locSet, setLocSet] = useState(set);
  const [selected, setSelected] = useState<number | null>(null);
  const [summaries, setSummaries] = useState<SlotSummary[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [copied, setCopied] = useState(false);
  const [unlocks, setUnlocks] = useState<AchievementDef[]>([]);

  // Swap in the localized daily set whenever the locale isn't English.
  useEffect(() => {
    if (locale === "en") {
      setLocSet(set);
      return;
    }
    let cancelled = false;
    fetch(`/api/daily?locale=${locale}`)
      .then((r) => r.json())
      .then((d: { set?: DailySetPublic }) => {
        if (!cancelled && d.set) setLocSet(d.set);
      })
      .catch(() => {
        /* fall back to the English set */
      });
    return () => {
      cancelled = true;
    };
  }, [locale, set]);

  const refresh = useCallback(() => {
    setSummaries(loadSlotSummaries(set.dateKey, set.slots.length));
    setStats(loadStats());
  }, [set.dateKey, set.slots.length]);

  // Hydrate; show the briefing on the first ever visit.
  useEffect(() => {
    refresh();
    try {
      if (!window.localStorage.getItem(HELP_KEY)) {
        setShowHelp(true);
        window.localStorage.setItem(HELP_KEY, "1");
      }
    } catch {
      /* storage blocked */
    }
  }, [refresh]);

  const finishedCount = summaries.filter((s) => s.started && s.status !== "playing").length;
  const wonCount = summaries.filter((s) => s.status === "won").length;
  const allDone = summaries.length > 0 && finishedCount === set.slots.length;

  // Perfect day: all five solved.
  useEffect(() => {
    if (allDone && wonCount === set.slots.length) {
      setUnlocks((u) => [...u, ...awardEvent({ type: "perfectDay" })]);
    }
  }, [allDone, wonCount, set.slots.length]);

  async function shareDay() {
    const rows = locSet.slots.map((s, i) => ({
      genreLabel: t(`genres.labels.${s.genre}`),
      won: summaries[i]?.status === "won",
      hintsUsed: summaries[i]?.hintsUsed ?? 5,
    }));
    const wins = rows.filter((r) => r.won).length;
    const text = buildDailySummaryText(
      locSet.puzzleNumber,
      rows,
      t("share.daySummary", { n: wins, total: rows.length }),
    );
    setUnlocks((u) => [...u, ...awardEvent({ type: "share" })]);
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
        /* clipboard blocked */
      }
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-4">
      <Header onHelp={() => setShowHelp(true)} onStats={() => setShowStats(true)} />

      {selected !== null ? (
        <Game
          key={selected}
          puzzle={locSet.slots[selected]}
          onBack={() => {
            setSelected(null);
            refresh();
          }}
          onStateChange={refresh}
        />
      ) : (
        <>
          <p className="mt-2 text-center font-type text-xs uppercase tracking-[0.25em] text-faded">
            {interp(t("daily.caseLine"), {
              number: <span className="text-gold">#{locSet.puzzleNumber}</span>,
            })}
          </p>
          <p className="mt-1 text-center text-sm text-faded">{t("daily.subtitle")}</p>

          <ul className="mt-5 space-y-3" aria-label={t("daily.challengesAria")}>
            {locSet.slots.map((slot, i) => {
              const sum = summaries[i];
              const finished = sum?.started && sum.status !== "playing";
              const inProgress = sum?.started && sum.status === "playing" && sum.hintsUsed > 1;
              return (
                <li key={slot.slot}>
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    className="paper-sheet relative w-full rounded-sm p-4 text-left transition-transform hover:-translate-y-0.5"
                    style={{ transform: `rotate(${i % 2 === 0 ? 0.4 : -0.4}deg)` }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl" aria-hidden="true">
                          {emojiOf(slot.genre)}
                        </span>
                        <div>
                          <p className="font-type text-sm font-bold text-inkwell">
                            {t(`genres.labels.${slot.genre}`)}
                          </p>
                          <p className="font-type text-[10px] uppercase tracking-[0.25em] text-pencil">
                            {t("daily.fileOf", { i: i + 1, total: 5 })}
                          </p>
                        </div>
                      </div>
                      {finished ? (
                        <div className="text-right">
                          <span
                            className={`stamp text-xs ${sum.status === "won" ? "" : "stamp-cold"}`}
                          >
                            {sum.status === "won" ? t("daily.closed") : t("daily.cold")}
                          </span>
                          <p className="mt-1 text-sm tracking-widest" aria-hidden="true">
                            {shareSquares(sum.status === "won", sum.hintsUsed)}
                          </p>
                        </div>
                      ) : (
                        <span className="font-type text-xs uppercase tracking-wider text-stamp">
                          {inProgress ? t("daily.resume") : t("daily.openFile")}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {allDone && (
            <div className="paper-sheet relative mt-5 rotate-[0.5deg] rounded-sm p-5 text-center">
              <span className="tape -top-2.5 left-1/2 -ml-11 -rotate-3" aria-hidden="true" />
              <p className="font-type text-xs uppercase tracking-[0.3em] text-pencil">
                {t("daily.dayComplete", { won: wonCount, total: locSet.slots.length })}
              </p>
              <button
                type="button"
                onClick={shareDay}
                className="mt-3 w-full rounded-sm border-2 border-inkwell/30 bg-stamp px-4 py-2.5 font-type uppercase tracking-[0.25em] text-paper shadow-paper transition-transform active:translate-y-px"
              >
                {copied ? t("daily.copied") : t("daily.shareDay")}
              </button>
            </div>
          )}
        </>
      )}

      <HowToPlay open={showHelp} onClose={() => setShowHelp(false)} />
      <StatsModal open={showStats} onClose={() => setShowStats(false)} stats={stats} />
      <UnlockToast unlocks={unlocks} onDone={() => setUnlocks([])} />
    </main>
  );
}
