"use client";

import { useEffect, useRef, useState } from "react";
import CaseImage from "@/components/CaseImage";
import Confetti from "@/components/Confetti";
import GuessBox from "@/components/GuessBox";
import HintCard, { PIN_POSITIONS } from "@/components/HintCard";
import HintPips from "@/components/HintPips";
import { useT } from "@/components/i18n/LocaleProvider";
import ProximityChips from "@/components/ProximityChips";
import { MAX_HINTS } from "@/lib/config";
import { normalizeName } from "@/lib/match";
import type { FigureImage, GuessFeedback, GuessStatus } from "@/types/game";

/**
 * Generic hint-and-guess board used by Solo Play and challenge links.
 * The transport is injected via `send`, so the board doesn't care which API
 * backs it. (The daily game keeps its own component: it adds streaks,
 * persistence, and global stats.)
 */

export interface BoardAction {
  guess?: string;
  pass?: boolean;
}

export interface BoardAnswer {
  name: string;
  bio: string;
  era: string;
  wiki: string;
}

export interface BoardResult {
  status: GuessStatus;
  hintsUsed: number;
  nextHint?: string;
  token?: string;
  answer?: BoardAnswer;
  challengeToken?: string;
  error?: string;
  feedback?: GuessFeedback;
}

export interface FinishedInfo {
  won: boolean;
  hintsUsed: number;
  answer: BoardAnswer;
  challengeToken?: string;
}

interface Props {
  firstHint: string;
  category: string;
  /** Genre id — scopes the guess autocomplete to the round's genre. */
  genre?: string;
  /** Optional visual clue shown above the hints. */
  image?: FigureImage;
  initialToken?: string;
  send: (action: BoardAction, token: string | undefined, hintsUsed: number) => Promise<BoardResult>;
  /** Extra content rendered under the result card (play-again buttons, comparisons…). */
  resultExtra?: (info: FinishedInfo) => React.ReactNode;
  /** Called once when the round ends — for recording results/achievements. */
  onFinish?: (info: FinishedInfo) => void;
}

export default function RoundBoard({
  firstHint,
  category,
  genre,
  image,
  initialToken,
  send,
  resultExtra,
  onFinish,
}: Props) {
  const t = useT();
  const [hints, setHints] = useState<string[]>([firstHint]);
  const [guesses, setGuesses] = useState<{ text: string; pass: boolean }[]>([]);
  const [token, setToken] = useState<string | undefined>(initialToken);
  const [status, setStatus] = useState<GuessStatus>("playing");
  const [finished, setFinished] = useState<FinishedInfo | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<GuessFeedback | null>(null);
  const [nudge, setNudge] = useState(0);
  const guessAreaRef = useRef<HTMLDivElement>(null);

  const hintsUsed = hints.length;

  // Keep the guess box in view as hints stack up on small screens.
  useEffect(() => {
    if (hints.length < 2 || status !== "playing") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    guessAreaRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });
  }, [hints.length, status]);

  async function act(action: BoardAction) {
    if (busy || status !== "playing") return;
    if (action.guess) {
      const norm = normalizeName(action.guess);
      if (!norm) return;
      if (guesses.some((g) => !g.pass && normalizeName(g.text) === norm)) {
        setError(t("game.alreadyTried"));
        setNudge((n) => n + 1);
        return;
      }
    }
    setBusy(true);
    setError(null);
    try {
      const r = await send(action, token, hintsUsed);
      if (r.error) {
        setError(r.error);
        return;
      }
      setGuesses((g) => [
        ...g,
        action.pass ? { text: "skipped", pass: true } : { text: action.guess ?? "", pass: false },
      ]);
      if (r.token) setToken(r.token);
      if (r.nextHint) setHints((h) => [...h, r.nextHint as string]);
      setStatus(r.status);
      if (action.guess && r.status === "playing") {
        setNudge((n) => n + 1);
        setFeedback(r.feedback ?? null);
      } else if (action.pass) {
        setFeedback(null);
      }
      if (r.status !== "playing" && r.answer) {
        const info: FinishedInfo = {
          won: r.status === "won",
          hintsUsed: r.hintsUsed,
          answer: r.answer,
          challengeToken: r.challengeToken,
        };
        setFinished(info);
        setFeedback(null);
        onFinish?.(info);
      }
    } catch {
      setError(t("game.serverErrorShort"));
    } finally {
      setBusy(false);
    }
  }

  const done = status !== "playing";

  return (
    <div>
      <p className="mt-2 text-center font-type text-xs uppercase tracking-[0.25em] text-faded">
        {t("game.subjectClass")} <span className="capitalize text-gold">{category}</span>
      </p>

      {!done && <CaseImage image={image} />}

      <section className="relative mt-5" aria-label={t("game.hintsAria")} aria-live="polite">
        {hints.length > 1 && (
          <svg
            className="evidence-thread"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points={hints
                .map(
                  (_, i) =>
                    `${PIN_POSITIONS[i % PIN_POSITIONS.length]},${((i + 0.06) / hints.length) * 100}`,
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
          {hints.map((hint, i) => (
            <HintCard key={i} index={i} text={hint} latest={i === hints.length - 1 && !done} />
          ))}
        </div>
      </section>

      {!done && (
        <div ref={guessAreaRef}>
          <div className="mt-5">
            <GuessBox
              disabled={busy}
              genre={genre}
              guessedNames={guesses.filter((g) => !g.pass).map((g) => g.text)}
              lastHint={hintsUsed >= MAX_HINTS}
              onGuess={(text) => void act({ guess: text })}
              onPass={() => void act({ pass: true })}
              nudge={nudge}
              confirmPass={hintsUsed >= MAX_HINTS}
            />
          </div>
          {error && (
            <p className="mt-2 text-center font-type text-sm text-lose" role="alert">
              ⚠ {error}
            </p>
          )}
          {feedback && <ProximityChips feedback={feedback} />}
          {guesses.length > 0 && (
            <ul
              className="mt-4 flex flex-wrap justify-center gap-2"
              aria-label={t("game.prevGuessesAria")}
            >
              {guesses.map((g, i) => (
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
          <HintPips used={hintsUsed} total={MAX_HINTS} />
        </div>
      )}

      {done && finished && (
        <section className="mt-6 space-y-4 animate-hint-in" aria-label={t("result.resultAria")}>
          {finished.won && <Confetti />}
          <div className="paper-sheet -rotate-[0.4deg] rounded-sm p-5 pb-6 pt-7 text-center">
            <span className="pushpin" style={{ left: "50%" }} aria-hidden="true" />
            <div
              className={`stamp stamp-slam absolute -top-3 right-2 z-10 text-xl ${
                finished.won ? "" : "stamp-cold"
              }`}
              aria-hidden="true"
            >
              {finished.won ? t("result.caseClosed") : t("result.coldCase")}
            </div>
            <p
              className={`font-type text-xs uppercase tracking-[0.3em] ${
                finished.won ? "text-approve" : "text-stamp"
              }`}
            >
              {finished.won
                ? finished.hintsUsed === 1
                  ? t("result.identifiedOne")
                  : t("result.identifiedMany", { n: finished.hintsUsed })
                : t("result.walkedFree")}
            </p>
            <h2 className="mt-2 font-type text-3xl text-inkwell">{finished.answer.name}</h2>
            <p className="-rotate-1 font-hand text-xl text-stamp">{finished.answer.era}</p>
            <p className="mt-3 text-sm leading-relaxed text-pencil">{finished.answer.bio}</p>
            <a
              href={finished.answer.wiki}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-type text-sm text-stamp underline underline-offset-2"
            >
              {t("result.readDossier")}
            </a>
          </div>
          {resultExtra?.(finished)}
        </section>
      )}
    </div>
  );
}
