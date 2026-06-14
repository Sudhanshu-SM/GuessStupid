"use client";

import { useCallback, useState } from "react";
import { useT } from "@/components/i18n/LocaleProvider";
import RoundBoard, { type FinishedInfo } from "@/components/RoundBoard";
import UnlockToast from "@/components/UnlockToast";
import { awardEvent, type AchievementDef } from "@/lib/achievements";
import { sendRoundAction, startRound, type NewRound } from "@/lib/roundClient";
import { GENRES, type PoolId } from "@/types/genres";

/** Solo Play: unlimited rounds, the player picks the genre. No streaks at stake. */
export default function SoloPage() {
  const t = useT();
  const [pool, setPool] = useState<PoolId>("all");
  const [round, setRound] = useState<NewRound | null>(null);
  const [roundKey, setRoundKey] = useState(0);
  const [lastFigureId, setLastFigureId] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [unlocks, setUnlocks] = useState<AchievementDef[]>([]);

  const begin = useCallback(async (p: PoolId, excludeId?: string) => {
    setLoading(true);
    setError(null);
    try {
      const r = await startRound(p, excludeId);
      setRound(r);
      setRoundKey((k) => k + 1);
    } catch {
      setError(t("solo.cantStart"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  async function copyChallenge(token: string) {
    try {
      const url = `${window.location.origin}/c/${encodeURIComponent(token)}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  function resultExtra(info: FinishedInfo) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => void begin(pool, lastFigureId)}
          className="w-full rounded-lg bg-gold px-4 py-2.5 font-semibold text-ink"
        >
          {t("solo.playAnother")}
        </button>
        <button
          type="button"
          onClick={() => setRound(null)}
          className="w-full rounded-lg border border-edge px-4 py-2.5 text-sm text-faded hover:text-parchment"
        >
          {t("solo.switchGenre")}
        </button>
        {info.challengeToken && (
          <button
            type="button"
            onClick={() => void copyChallenge(info.challengeToken as string)}
            className="w-full rounded-lg border border-edge px-4 py-2.5 text-sm text-faded hover:text-parchment"
          >
            {copied ? t("solo.linkCopied") : t("solo.challengeFriend")}
          </button>
        )}
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-md px-4">
      <h1 className="mt-6 text-center font-type text-2xl font-bold text-gold">
        {t("solo.title")}
      </h1>

      {!round ? (
        <>
          <p className="mt-1 text-center text-sm text-faded">{t("solo.subtitle")}</p>

          <ul className="mt-4 space-y-2" aria-label={t("solo.genresAria")}>
            <li>
              <button
                type="button"
                onClick={() => setPool("all")}
                aria-pressed={pool === "all"}
                className={`w-full rounded-sm border px-4 py-2.5 text-left transition-colors ${
                  pool === "all"
                    ? "border-gold bg-gold/10"
                    : "border-dashed border-edge hover:border-edge/0 hover:bg-panel"
                }`}
              >
                <span className="mr-2" aria-hidden="true">🎲</span>
                <span className="font-type text-sm font-bold uppercase tracking-wider">
                  {t("solo.everything")}
                </span>
                <span className="ml-2 text-xs text-faded">{t("solo.everythingBlurb")}</span>
              </button>
            </li>
            {GENRES.map((g) => (
              <li key={g.id}>
                <button
                  type="button"
                  onClick={() => setPool(g.id)}
                  aria-pressed={pool === g.id}
                  className={`w-full rounded-sm border px-4 py-2.5 text-left transition-colors ${
                    pool === g.id
                      ? "border-gold bg-gold/10"
                      : "border-dashed border-edge hover:border-edge/0 hover:bg-panel"
                  }`}
                >
                  <span className="mr-2" aria-hidden="true">{g.emoji}</span>
                  <span className="font-type text-sm font-bold uppercase tracking-wider">
                    {t(`genres.labels.${g.id}`)}
                  </span>
                  <span className="ml-2 text-xs text-faded">{t(`genres.blurbs.${g.id}`)}</span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            disabled={loading}
            onClick={() => void begin(pool)}
            className="sticky bottom-4 mt-6 w-full rounded-lg bg-gold px-4 py-3 font-semibold text-ink shadow-paper disabled:opacity-40"
          >
            {loading ? t("solo.pulling") : t("solo.openCase")}
          </button>
        </>
      ) : (
        <p className="mt-1 text-center font-type text-xs uppercase tracking-[0.25em] text-faded">
          {t("solo.genrePrefix")}{" "}
          <span className="text-gold">{t(`genres.labels.${round.genre}`)}</span>
        </p>
      )}

      {error && (
        <p className="mt-2 text-center text-sm text-lose" role="alert">
          {error}
        </p>
      )}

      {round && (
        <RoundBoard
          key={roundKey}
          firstHint={round.hint}
          category={round.category}
          genre={round.genre}
          image={round.image}
          initialToken={round.token}
          send={(action, token, hintsUsed) => {
            const result = sendRoundAction(action, token, hintsUsed);
            void result.then((r) => {
              if (r.status !== "playing" && r.answer) {
                setLastFigureId((r.answer as unknown as { id?: string }).id);
              }
            });
            return result;
          }}
          onFinish={(info) => {
            if (info.won) setUnlocks(awardEvent({ type: "practiceWin" }));
          }}
          resultExtra={resultExtra}
        />
      )}

      <UnlockToast unlocks={unlocks} onDone={() => setUnlocks([])} />
    </main>
  );
}
