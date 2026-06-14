"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CaseImage from "@/components/CaseImage";
import GuessBox from "@/components/GuessBox";
import HintCard, { PIN_POSITIONS } from "@/components/HintCard";
import HintPips from "@/components/HintPips";
import { interp } from "@/components/i18n/interp";
import { useLocale } from "@/components/i18n/LocaleProvider";
import ProximityChips from "@/components/ProximityChips";
import ResultPanel from "@/components/ResultPanel";
import UnlockToast from "@/components/UnlockToast";
import { awardEvent, type AchievementDef } from "@/lib/achievements";
import { MAX_HINTS } from "@/lib/config";
import {
  freshSlotState,
  loadSlotState,
  saveSlotState,
  type GuessEntry,
  type SlotState,
} from "@/lib/dayState";
import { getDeviceId } from "@/lib/device";
import { normalizeName } from "@/lib/match";
import type { DailyAggregate } from "@/lib/percentile";
import { loadStats, recordResult, type Stats } from "@/lib/stats";
import type { DailySlotPublic, GuessResponse } from "@/types/game";

interface Props {
  puzzle: DailySlotPublic;
  /** Rendered inside the daily hub: returns to the case list. */
  onBack: () => void;
  /** Called whenever this slot's status changes, so the hub can refresh badges. */
  onStateChange?: () => void;
}

/** One of the day's five challenges: the hint board, guess box, and result panel. */
export default function Game({ puzzle, onBack, onStateChange }: Props) {
  const { locale, t } = useLocale();
  const [day, setDay] = useState<SlotState>(() => freshSlotState(puzzle));
  const [stats, setStats] = useState<Stats | null>(null);
  const [agg, setAgg] = useState<DailyAggregate | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nudge, setNudge] = useState(0);
  const [unlocks, setUnlocks] = useState<AchievementDef[]>([]);
  const hydrated = useRef(false);
  const guessAreaRef = useRef<HTMLDivElement>(null);

  const fetchAgg = useCallback(() => {
    fetch(`/api/aggregate?date=${puzzle.dateKey}&slot=${puzzle.slot}`)
      .then((r) => r.json())
      .then((d: { aggregate?: DailyAggregate | null }) => setAgg(d.aggregate ?? null))
      .catch(() => {
        /* global stats are optional */
      });
  }, [puzzle.dateKey, puzzle.slot]);

  // Restore this slot's progress.
  useEffect(() => {
    const saved = loadSlotState(puzzle.dateKey, puzzle.slot);
    if (saved) {
      setDay(saved);
      if (saved.status !== "playing") fetchAgg();
    }
    setStats(loadStats());
    hydrated.current = true;
  }, [puzzle.dateKey, puzzle.slot, fetchAgg]);

  // Persist progress on every change.
  useEffect(() => {
    if (!hydrated.current) return;
    saveSlotState(day);
    onStateChange?.();
  }, [day, onStateChange]);

  // Keep the guess box in view as hints stack up on small screens.
  useEffect(() => {
    if (!hydrated.current || day.hints.length < 2 || day.status !== "playing") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    guessAreaRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });
  }, [day.hints.length, day.status]);

  const send = useCallback(
    async (payload: { guess?: string; pass?: boolean }) => {
      if (busy || day.status !== "playing") return;
      setBusy(true);
      setError(null);
      try {
        const res = await fetch("/api/guess", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...payload,
            slot: puzzle.slot,
            token: day.token,
            deviceId: getDeviceId() ?? undefined,
            locale,
          }),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = (await res.json()) as GuessResponse;

        const entry: GuessEntry = payload.pass
          ? { text: "skipped", pass: true }
          : { text: payload.guess ?? "", pass: false };

        const next: SlotState = {
          ...day,
          guesses: [...day.guesses, entry],
          hintsUsed: data.hintsUsed,
          status: data.status,
          token: data.token ?? day.token,
          answer: data.answer ?? day.answer,
          hints: data.nextHint ? [...day.hints, data.nextHint] : day.hints,
          feedback: data.status === "playing" ? data.feedback ?? null : null,
        };
        setDay(next);

        if (!data.correct && !payload.pass) setNudge((n) => n + 1);

        if (data.status !== "playing") {
          const won = data.status === "won";
          const newStats = recordResult(next.dateKey, won, next.hintsUsed);
          setStats(newStats);
          setUnlocks(awardEvent({ type: "daily", won, hintsUsed: next.hintsUsed, stats: newStats }));
          fetchAgg();
        }
      } catch {
        setError(t("game.serverError"));
      } finally {
        setBusy(false);
      }
    },
    [busy, day, puzzle.slot, fetchAgg, locale, t],
  );

  const onGuess = useCallback(
    (text: string) => {
      const norm = normalizeName(text);
      if (!norm) return;
      if (day.guesses.some((g) => !g.pass && normalizeName(g.text) === norm)) {
        setError(t("game.alreadyTried"));
        setNudge((n) => n + 1);
        return;
      }
      void send({ guess: text });
    },
    [day.guesses, send, t],
  );

  const onPass = useCallback(() => {
    void send({ pass: true });
  }, [send]);

  const finished = day.status !== "playing";

  return (
    <section
      aria-label={t("game.challengeAria", {
        n: puzzle.slot + 1,
        genre: t(`genres.labels.${puzzle.genre}`),
      })}
    >
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="font-type text-xs uppercase tracking-wider text-faded hover:text-parchment"
        >
          {t("game.allCases")}
        </button>
        <p className="font-type text-xs uppercase tracking-[0.25em] text-faded">
          {interp(t("game.caseFileLine"), {
            number: <span className="text-gold">#{puzzle.puzzleNumber}</span>,
            slot: <span className="text-gold">{puzzle.slot + 1}</span>,
            total: <span className="text-gold">5</span>,
          })}
        </p>
      </div>
      <p className="mt-2 text-center font-type text-xs uppercase tracking-[0.25em] text-faded">
        <span className="text-gold">{t(`genres.labels.${puzzle.genre}`)}</span> ·{" "}
        {t("game.subjectClass")}{" "}
        <span className="capitalize text-gold">{puzzle.category.replace(/-/g, " ")}</span>
      </p>

      {!finished && <CaseImage image={puzzle.image} />}

      <section className="relative mt-5" aria-label={t("game.hintsAria")} aria-live="polite">
        {/* Red string connecting the evidence pins (peeks out between cards). */}
        {day.hints.length > 1 && (
          <svg
            className="evidence-thread"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points={day.hints
                .map(
                  (_, i) =>
                    `${PIN_POSITIONS[i % PIN_POSITIONS.length]},${
                      ((i + 0.06) / day.hints.length) * 100
                    }`,
                )
                .join(" ")}
              fill="none"
              stroke="#c62f23"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              opacity="0.7"
            />
          </svg>
        )}
        <div className="relative z-10 space-y-4">
          {day.hints.map((hint, i) => (
            <HintCard
              key={i}
              index={i}
              text={hint}
              latest={i === day.hints.length - 1 && !finished}
            />
          ))}
        </div>
      </section>

      {!finished && (
        <div ref={guessAreaRef}>
          <div className="mt-5">
            <GuessBox
              disabled={busy}
              genre={puzzle.genre}
              guessedNames={day.guesses.filter((g) => !g.pass).map((g) => g.text)}
              lastHint={day.hintsUsed >= MAX_HINTS}
              onGuess={onGuess}
              onPass={onPass}
              nudge={nudge}
              confirmPass={day.hintsUsed >= MAX_HINTS}
            />
          </div>
          {error && (
            <p className="mt-2 text-center font-type text-sm text-lose" role="alert">
              ⚠ {error}
            </p>
          )}
          {day.feedback && <ProximityChips feedback={day.feedback} />}
          {day.guesses.length > 0 && (
            <ul
              className="mt-4 flex flex-wrap justify-center gap-2"
              aria-label={t("game.prevGuessesAria")}
            >
              {day.guesses.map((g, i) => (
                <li
                  key={i}
                  className={`rounded-sm border border-edge bg-panel/70 px-3 py-1 font-type text-xs text-faded ${
                    g.pass ? "italic" : "line-through decoration-stamp/80 decoration-2"
                  }`}
                >
                  {g.pass ? t("game.skipped") : g.text}
                </li>
              ))}
            </ul>
          )}
          <HintPips used={day.hintsUsed} total={MAX_HINTS} />
        </div>
      )}

      {finished && day.answer && (
        <ResultPanel
          won={day.status === "won"}
          answer={day.answer}
          hintsUsed={day.hintsUsed}
          puzzleNumber={day.puzzleNumber}
          genreLabel={t(`genres.labels.${puzzle.genre}`)}
          stats={stats}
          agg={agg}
          onBack={onBack}
        />
      )}

      <UnlockToast unlocks={unlocks} onDone={() => setUnlocks([])} />
    </section>
  );
}
