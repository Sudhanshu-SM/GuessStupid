"use client";

/**
 * Realtime multiplayer battle rooms over Supabase Realtime (presence + broadcast).
 * Host-authoritative: the host picks the genre, fetches each round from
 * /api/round/new and broadcasts the encrypted round token; every client
 * validates its own guesses against /api/round/guess, so answers never reach
 * any browser early.
 */

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import GuessBox from "@/components/GuessBox";
import HintCard from "@/components/HintCard";
import { useT } from "@/components/i18n/LocaleProvider";
import ProximityChips from "@/components/ProximityChips";
import TimerBar from "@/components/TimerBar";
import UnlockToast from "@/components/UnlockToast";
import { awardEvent, type AchievementDef } from "@/lib/achievements";
import { MAX_HINTS } from "@/lib/config";
import { getDeviceId } from "@/lib/device";
import { getStoredLocale } from "@/lib/locale";
import { normalizeName } from "@/lib/match";
import { browserSupabase } from "@/lib/supabaseBrowser";
import type { GuessFeedback } from "@/types/game";
import { GENRES, type PoolId } from "@/types/genres";
import type { RoundGuessResponse, RoundHintResponse } from "@/types/round";

const ROUNDS = 5;
const HINT_INTERVAL_MS = 20_000;
const GRACE_AFTER_LAST_HINT_MS = 30_000;
const BETWEEN_ROUNDS_MS = 6_000;
const NAME_KEY = "gs-name-v1";
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

type Stage = "entry" | "lobby" | "round" | "between" | "podium";

interface RoundState {
  n: number;
  token: string;
  category: string;
  /** Genre of this round's subject (set by the host's genre pick). */
  genre?: string;
  genreLabel?: string;
  hints: string[];
  status: "playing" | "won" | "lost";
  guesses: string[];
  myScore?: number;
  answer?: { name: string; bio: string; era: string; wiki: string };
  /** Proximity feedback for my latest recognized wrong guess. */
  feedback?: GuessFeedback | null;
}

interface HintTimer {
  deadline: number;
  duration: number;
  /** True once the last hint is out — the label switches to the final countdown. */
  final: boolean;
}

interface FeedItem {
  deviceId: string;
  name: string;
  hintsUsed: number;
  score: number;
  seconds: number;
}

async function post<T>(url: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...body, locale: getStoredLocale() }),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return (await res.json()) as T;
}

function makeCode(): string {
  let code = "";
  for (let i = 0; i < 5; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return code;
}

export default function RoomPage() {
  const t = useT();
  const supabase = browserSupabase();
  const deviceId = useRef<string>("");
  const channelRef = useRef<RealtimeChannel | null>(null);
  const roundRef = useRef<RoundState | null>(null);
  const stageRef = useRef<Stage>("entry");
  const busyRef = useRef(false);
  const isHostRef = useRef(false);
  const doneRef = useRef<Set<string>>(new Set());
  const timersRef = useRef<number[]>([]);

  const genreRef = useRef<PoolId>("all");

  const [stage, setStage] = useState<Stage>("entry");
  const [genre, setGenre] = useState<PoolId>("all");
  const [name, setName] = useState("");
  const [codeInput, setCodeInput] = useState("");
  const [code, setCode] = useState("");
  const [isHost, setIsHost] = useState(false);
  const [players, setPlayers] = useState<Record<string, { name: string; host: boolean }>>({});
  const [scores, setScores] = useState<Record<string, { name: string; total: number }>>({});
  const [round, setRound] = useState<RoundState | null>(null);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [hostLeft, setHostLeft] = useState(false);
  const [hintTimer, setHintTimer] = useState<HintTimer | null>(null);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [nudge, setNudge] = useState(0);
  const [unlocks, setUnlocks] = useState<AchievementDef[]>([]);

  // Keep refs in sync for use inside channel handlers.
  useEffect(() => {
    roundRef.current = round;
  }, [round]);
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);
  useEffect(() => {
    isHostRef.current = isHost;
  }, [isHost]);
  useEffect(() => {
    genreRef.current = genre;
  }, [genre]);

  // Visible countdown to the next hint (or, after the last hint, to round end).
  // Resets whenever a new hint lands — deliberately NOT on guesses.
  const roundN = round?.n;
  const hintCount = round?.hints.length ?? 0;
  useEffect(() => {
    if (stage !== "round" || hintCount === 0) {
      setHintTimer(null);
      return;
    }
    const final = hintCount >= MAX_HINTS;
    const duration = final ? GRACE_AFTER_LAST_HINT_MS : HINT_INTERVAL_MS;
    setHintTimer({
      deadline: Date.now() + duration,
      duration,
      final,
    });
  }, [stage, roundN, hintCount]);

  // Award "Champion of the Arena" when I top the final podium.
  useEffect(() => {
    if (stage !== "podium" || hostLeft) return;
    const top = Object.entries(scores)
      .map(([id, s]) => ({ id, total: s.total }))
      .sort((a, b) => b.total - a.total)[0];
    if (top && top.id === deviceId.current && top.total > 0) {
      setUnlocks(awardEvent({ type: "roomWin" }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  useEffect(() => {
    deviceId.current = getDeviceId() ?? `anon-${Math.random().toString(36).slice(2, 10)}`;
    try {
      const saved = window.localStorage.getItem(NAME_KEY);
      if (saved) setName(saved);
      const fromUrl = new URLSearchParams(window.location.search).get("code");
      if (fromUrl) setCodeInput(fromUrl.toUpperCase().slice(0, 5));
    } catch {
      /* ignore */
    }
    return () => {
      clearTimers();
      const sb = browserSupabase();
      if (sb && channelRef.current) void sb.removeChannel(channelRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function clearTimers() {
    for (const t of timersRef.current) window.clearTimeout(t);
    timersRef.current = [];
  }

  function after(ms: number, fn: () => void) {
    timersRef.current.push(window.setTimeout(fn, ms));
  }

  // ---------- Channel event handlers (read refs, not state) ----------

  const revealUpTo = useCallback(async (n: number, index: number) => {
    if (busyRef.current) {
      window.setTimeout(() => void revealUpTo(n, index), 400);
      return;
    }
    const r = roundRef.current;
    if (!r || r.n !== n || r.hints.length >= index) return;
    busyRef.current = true;
    try {
      let token = r.token;
      let hints = r.hints;
      while (hints.length < Math.min(index, MAX_HINTS)) {
        const res = await post<RoundHintResponse>("/api/round/hint", { token });
        token = res.token;
        hints = [...hints, res.hint];
      }
      setRound((prev) => (prev && prev.n === n ? { ...prev, token, hints } : prev));
    } catch {
      /* hint fetch failed — next tick will retry */
    } finally {
      busyRef.current = false;
    }
  }, []);

  const finishMyRound = useCallback(async (n: number) => {
    const r = roundRef.current;
    if (!r || r.n !== n || r.status !== "playing") return;
    try {
      const res = await post<RoundGuessResponse>("/api/round/guess", { token: r.token, giveup: true });
      setRound((prev) =>
        prev && prev.n === n ? { ...prev, status: "lost", answer: res.answer } : prev,
      );
    } catch {
      setRound((prev) => (prev && prev.n === n ? { ...prev, status: "lost" } : prev));
    }
  }, []);

  const hostMaybeEndRound = useCallback((n: number) => {
    if (!isHostRef.current || !channelRef.current) return;
    const present = Object.keys(
      channelRef.current.presenceState() as Record<string, unknown>,
    );
    const allDone = present.length > 0 && present.every((id) => doneRef.current.has(id));
    if (allDone) {
      clearTimers();
      void channelRef.current.send({
        type: "broadcast",
        event: "end_round",
        payload: { n },
      });
    }
  }, []);

  const hostStartRound = useCallback(async (n: number) => {
    const ch = channelRef.current;
    if (!ch) return;
    doneRef.current = new Set();
    try {
      const res = await post<{
        token: string;
        hint: string;
        category: string;
        genre: string;
        genreLabel: string;
      }>("/api/round/new", { mode: "room", genre: genreRef.current });
      void ch.send({
        type: "broadcast",
        event: "round",
        payload: {
          n,
          token: res.token,
          hint: res.hint,
          category: res.category,
          genre: res.genre,
          genreLabel: res.genreLabel,
        },
      });
      // Hint schedule: hint 2..5, then a grace period, then force round end.
      for (let idx = 2; idx <= MAX_HINTS; idx++) {
        after(HINT_INTERVAL_MS * (idx - 1), () => {
          void ch.send({ type: "broadcast", event: "hint", payload: { n, index: idx } });
        });
      }
      after(HINT_INTERVAL_MS * (MAX_HINTS - 1) + GRACE_AFTER_LAST_HINT_MS, () => {
        void ch.send({ type: "broadcast", event: "end_round", payload: { n } });
      });
    } catch {
      setNotice(t("room.cantStartRound"));
    }
  }, [t]);

  const hostAfterRound = useCallback(
    (n: number) => {
      if (!isHostRef.current || !channelRef.current) return;
      after(BETWEEN_ROUNDS_MS, () => {
        const ch = channelRef.current;
        if (!ch) return;
        if (n < ROUNDS) {
          void hostStartRound(n + 1);
        } else {
          void ch.send({ type: "broadcast", event: "podium", payload: {} });
        }
      });
    },
    [hostStartRound],
  );

  // ---------- Joining ----------

  const joinRoom = useCallback(
    (roomCode: string, asHost: boolean) => {
      if (!supabase) return;
      const trimmedName = name.trim().slice(0, 20) || t("room.player");
      try {
        window.localStorage.setItem(NAME_KEY, trimmedName);
      } catch {
        /* ignore */
      }

      const ch = supabase.channel(`gs-room-${roomCode}`, {
        config: { broadcast: { self: true }, presence: { key: deviceId.current } },
      });

      ch.on("presence", { event: "sync" }, () => {
        const state = ch.presenceState() as Record<
          string,
          Array<{ name?: string; host?: boolean }>
        >;
        const map: Record<string, { name: string; host: boolean }> = {};
        let hostPresent = false;
        for (const [id, metas] of Object.entries(state)) {
          const meta = metas[0] ?? {};
          map[id] = { name: meta.name ?? t("room.player"), host: meta.host === true };
          if (meta.host === true) hostPresent = true;
        }
        setPlayers(map);
        if (
          !hostPresent &&
          !isHostRef.current &&
          (stageRef.current === "round" || stageRef.current === "between")
        ) {
          clearTimers();
          setHostLeft(true);
          setStage("podium");
        }
      });

      ch.on("broadcast", { event: "round" }, ({ payload }) => {
        const p = payload as {
          n: number;
          token: string;
          hint: string;
          category: string;
          genre?: string;
          genreLabel?: string;
        };
        setFeed([]);
        setNotice(null);
        setRound({
          n: p.n,
          token: p.token,
          category: p.category,
          genre: p.genre,
          genreLabel: p.genreLabel,
          hints: [p.hint],
          status: "playing",
          guesses: [],
        });
        setStage("round");
        // The broadcast hint is English; swap in the localized first hint.
        const locale = getStoredLocale();
        if (locale !== "en") {
          fetch("/api/round/first", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: p.token, locale }),
          })
            .then((r) => r.json())
            .then((d: { hints?: string[] }) => {
              if (!d.hints?.length) return;
              setRound((prev) =>
                prev && prev.n === p.n ? { ...prev, hints: d.hints as string[] } : prev,
              );
            })
            .catch(() => {
              /* keep the English hint */
            });
        }
      });

      ch.on("broadcast", { event: "hint" }, ({ payload }) => {
        const p = payload as { n: number; index: number };
        void revealUpTo(p.n, p.index);
      });

      ch.on("broadcast", { event: "solved" }, ({ payload }) => {
        const p = payload as FeedItem & { n: number };
        const r = roundRef.current;
        if (!r || r.n !== p.n) return;
        setFeed((f) =>
          f.some((x) => x.deviceId === p.deviceId) ? f : [...f, p],
        );
        setScores((s) => ({
          ...s,
          [p.deviceId]: {
            name: p.name,
            total: (s[p.deviceId]?.total ?? 0) + p.score,
          },
        }));
        doneRef.current.add(p.deviceId);
        hostMaybeEndRound(p.n);
      });

      ch.on("broadcast", { event: "failed" }, ({ payload }) => {
        const p = payload as { n: number; deviceId: string };
        doneRef.current.add(p.deviceId);
        hostMaybeEndRound(p.n);
      });

      ch.on("broadcast", { event: "end_round" }, ({ payload }) => {
        const p = payload as { n: number };
        void finishMyRound(p.n).then(() => {
          setStage("between");
          hostAfterRound(p.n);
        });
      });

      ch.on("broadcast", { event: "podium" }, () => {
        clearTimers();
        setStage("podium");
      });

      ch.subscribe((status) => {
        if (status === "SUBSCRIBED") {
          void ch.track({ name: trimmedName, host: asHost });
          setStage("lobby");
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          setNotice(t("room.connectionProblem"));
        }
      });

      channelRef.current = ch;
      setCode(roomCode);
      setIsHost(asHost);
      setScores({});
      setHostLeft(false);
    },
    [supabase, name, revealUpTo, finishMyRound, hostMaybeEndRound, hostAfterRound, t],
  );

  // ---------- Player actions ----------

  async function submitGuess(text: string) {
    const r = roundRef.current;
    if (!r || r.status !== "playing" || busyRef.current) return;
    const norm = normalizeName(text);
    if (!norm || r.guesses.some((g) => normalizeName(g) === norm)) return;
    busyRef.current = true;
    setBusy(true);
    try {
      const res = await post<RoundGuessResponse>("/api/round/guess", {
        token: r.token,
        guess: text,
      });
      if (res.correct && res.answer) {
        setRound((prev) =>
          prev && prev.n === r.n
            ? { ...prev, status: "won", answer: res.answer, myScore: res.score ?? 0 }
            : prev,
        );
        void channelRef.current?.send({
          type: "broadcast",
          event: "solved",
          payload: {
            n: r.n,
            deviceId: deviceId.current,
            name: name.trim().slice(0, 20) || t("room.player"),
            hintsUsed: res.hintsUsed,
            score: res.score ?? 0,
            seconds: res.seconds ?? 0,
          },
        });
      } else {
        setRound((prev) =>
          prev && prev.n === r.n
            ? { ...prev, guesses: [...prev.guesses, text], feedback: res.feedback ?? null }
            : prev,
        );
        setNudge((n) => n + 1);
      }
    } catch {
      setNotice(t("room.cantReach"));
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  async function giveUpRound() {
    const r = roundRef.current;
    if (!r || r.status !== "playing") return;
    await finishMyRound(r.n);
    void channelRef.current?.send({
      type: "broadcast",
      event: "failed",
      payload: { n: r.n, deviceId: deviceId.current },
    });
  }

  function startGame() {
    setScores({});
    void hostStartRound(1);
  }

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/room?code=${code}`);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  // ---------- Render ----------

  if (!supabase) {
    return (
      <main className="mx-auto w-full max-w-md px-4 py-12 text-center">
        <h1 className="font-type text-2xl font-bold text-gold">{t("room.title")}</h1>
        <p className="mt-3 text-sm text-faded">{t("room.notConfigured")}</p>
        <Link href="/" className="mt-6 inline-block text-sm text-gold underline">
          {t("room.playDailies")}
        </Link>
      </main>
    );
  }

  const standings = Object.entries(scores)
    .map(([id, s]) => ({ id, ...s }))
    .sort((a, b) => b.total - a.total);

  return (
    <main className="mx-auto w-full max-w-md px-4">
      <h1 className="mt-6 text-center font-type text-2xl font-bold text-gold">
        {t("room.title")}
      </h1>

      {stage === "entry" && (
        <div className="mt-6 space-y-4">
          <p className="text-center text-sm text-faded">
            {t("room.intro", { rounds: ROUNDS, secs: HINT_INTERVAL_MS / 1000 })}
          </p>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("room.yourName")}
            maxLength={20}
            className="w-full rounded-lg border border-edge bg-panel px-4 py-3 outline-none placeholder:text-faded focus:border-gold"
            aria-label={t("room.yourName")}
          />
          <button
            type="button"
            disabled={!name.trim()}
            onClick={() => joinRoom(makeCode(), true)}
            className="w-full rounded-lg bg-gold px-4 py-3 font-semibold text-ink disabled:opacity-40"
          >
            {t("room.createRoom")}
          </button>
          <div className="flex gap-2">
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase().slice(0, 5))}
              placeholder={t("room.roomCode")}
              className="flex-1 rounded-lg border border-edge bg-panel px-4 py-3 uppercase tracking-widest outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-faded focus:border-gold"
              aria-label={t("room.roomCode")}
            />
            <button
              type="button"
              disabled={!name.trim() || codeInput.length !== 5}
              onClick={() => joinRoom(codeInput, false)}
              className="rounded-lg border border-edge px-4 py-3 text-sm font-semibold text-faded hover:text-parchment disabled:opacity-40"
            >
              {t("room.join")}
            </button>
          </div>
          {notice && <p className="text-center text-sm text-lose">{notice}</p>}
        </div>
      )}

      {stage === "lobby" && (
        <div className="mt-6 space-y-4 text-center">
          <p className="text-sm text-faded">{t("room.roomCode")}</p>
          <p className="text-4xl font-bold tracking-[0.3em] text-gold">{code}</p>
          <button
            type="button"
            onClick={() => void copyInvite()}
            className="mx-auto block rounded-lg border border-edge px-4 py-2 text-sm text-faded hover:border-faded hover:text-parchment"
          >
            {copiedInvite ? t("room.linkCopied") : t("room.copyInvite")}
          </button>
          <p className="text-xs text-faded">{t("room.friendsHint")}</p>
          <div className="rounded-xl border border-edge bg-panel p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-faded">
              {t("room.players", { n: Object.keys(players).length })}
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {Object.entries(players).map(([id, p]) => (
                <li key={id}>
                  {p.name} {p.host && <span className="text-gold">{t("room.hostTag")}</span>}
                  {id === deviceId.current && (
                    <span className="text-faded">{t("room.youTag")}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {isHost ? (
            <>
              <div className="rounded-xl border border-edge bg-panel p-4 text-left">
                <label
                  htmlFor="room-genre"
                  className="text-xs font-semibold uppercase tracking-widest text-faded"
                >
                  {t("room.battleGenre")}
                </label>
                <select
                  id="room-genre"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value as PoolId)}
                  className="mt-2 w-full rounded-lg border border-edge bg-panel px-3 py-2.5 text-sm outline-none focus:border-gold"
                >
                  <option value="all">{t("room.everythingOption")}</option>
                  {GENRES.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.emoji} {t(`genres.labels.${g.id}`)}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={startGame}
                className="w-full rounded-lg bg-gold px-4 py-3 font-semibold text-ink"
              >
                {t("room.startBattle")}
              </button>
            </>
          ) : (
            <p className="text-sm text-faded">{t("room.waitingHost")}</p>
          )}
          {notice && <p className="text-sm text-lose">{notice}</p>}
        </div>
      )}

      {(stage === "round" || stage === "between") && round && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm text-faded">
            <span>
              {t("room.roundOf", { n: round.n, total: ROUNDS })}{" "}
              <span className="text-gold">
                {round.genre ? t(`genres.labels.${round.genre}`) : round.genreLabel ?? round.category}
              </span>
            </span>
            <span>
              {t("room.yourPts", { n: (scores[deviceId.current]?.total ?? 0).toLocaleString() })}
            </span>
          </div>

          <section className="mt-3 space-y-3" aria-label="Hints" aria-live="polite">
            {round.hints.map((hint, i) => (
              <HintCard
                key={i}
                index={i}
                text={hint}
                latest={i === round.hints.length - 1 && round.status === "playing"}
              />
            ))}
          </section>

          {stage === "round" && hintTimer && (
            <TimerBar
              deadline={hintTimer.deadline}
              duration={hintTimer.duration}
              label={hintTimer.final ? t("room.finalHint") : t("room.nextHintIn")}
            />
          )}

          {stage === "round" && round.status === "playing" && (
            <div className="mt-4">
              <GuessBox
                disabled={busy}
                genre={round.genre}
                guessedNames={round.guesses}
                lastHint={round.hints.length >= MAX_HINTS}
                onGuess={(t) => void submitGuess(t)}
                onPass={() => void giveUpRound()}
                passLabel={t("room.giveUpRound")}
                nudge={nudge}
                confirmPass
              />
              {round.feedback && <ProximityChips feedback={round.feedback} />}
              {round.guesses.length > 0 && (
                <ul className="mt-3 flex flex-wrap justify-center gap-2">
                  {round.guesses.map((g, i) => (
                    <li
                      key={i}
                      className="rounded-full border border-edge px-3 py-1 text-xs text-faded line-through"
                    >
                      {g}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {round.status === "won" && stage === "round" && (
            <p className="mt-4 rounded-xl border border-edge bg-panel p-4 text-center text-sm">
              <span className="font-semibold text-win">{t("room.gotIt")}</span>{" "}
              {t("room.gotItPts", { n: (round.myScore ?? 0).toLocaleString() })}
            </p>
          )}

          {feed.length > 0 && (
            <div className="mt-4 rounded-xl border border-edge bg-panel p-3 text-xs text-faded">
              {feed.map((f) => (
                <p key={f.deviceId}>
                  <span className="text-parchment">{f.name}</span>{" "}
                  {f.hintsUsed === 1 ? t("room.solvedOne") : t("room.solvedMany", { n: f.hintsUsed })}{" "}
                  · {f.seconds}s · +{f.score}
                </p>
              ))}
            </div>
          )}

          {stage === "between" && (
            <div className="mt-4 space-y-3 animate-hint-in">
              {round.answer && (
                <div className="rounded-xl border border-edge bg-panel p-4 text-center">
                  <p className="text-xs uppercase tracking-widest text-faded">
                    {t("room.answerWas")}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-gold">{round.answer.name}</p>
                  <p className="text-xs text-faded">{round.answer.era}</p>
                </div>
              )}
              <div className="rounded-xl border border-edge bg-panel p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-faded">
                  {t("room.standings")}
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  {standings.length === 0 && (
                    <li className="text-faded">{t("room.noPoints")}</li>
                  )}
                  {standings.map((s, i) => (
                    <li key={s.id} className="flex justify-between">
                      <span>
                        {i + 1}. {s.name}
                        {s.id === deviceId.current && (
                          <span className="text-faded">{t("room.youTag")}</span>
                        )}
                      </span>
                      <span className="font-semibold">{s.total.toLocaleString()}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-center text-xs text-faded">
                {round.n < ROUNDS ? t("room.nextRound") : t("room.finalResults")}
              </p>
            </div>
          )}
        </div>
      )}

      {stage === "podium" && (
        <div className="mt-6 space-y-4 text-center animate-hint-in">
          {hostLeft && <p className="text-sm text-lose">{t("room.hostLeftMsg")}</p>}
          <h2 className="text-xl font-bold">{t("room.finalStandings")}</h2>
          <div className="rounded-xl border border-edge bg-panel p-4">
            {standings.length === 0 ? (
              <p className="text-sm text-faded">{t("room.nobodyScored")}</p>
            ) : (
              <ul className="space-y-2">
                {standings.map((s, i) => (
                  <li key={s.id} className="flex items-center justify-between text-sm">
                    <span>
                      <span className="mr-2">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`}</span>
                      {s.name}
                      {s.id === deviceId.current && (
                        <span className="text-faded">{t("room.youTag")}</span>
                      )}
                    </span>
                    <span className="font-bold">{s.total.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {isHost && !hostLeft && (
            <button
              type="button"
              onClick={startGame}
              className="w-full rounded-lg bg-gold px-4 py-3 font-semibold text-ink"
            >
              {t("room.playAgain")}
            </button>
          )}
          <Link href="/" className="inline-block text-sm text-gold underline">
            {t("room.backToDaily")}
          </Link>
        </div>
      )}

      <UnlockToast unlocks={unlocks} onDone={() => setUnlocks([])} />
    </main>
  );
}
