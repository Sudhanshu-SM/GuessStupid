"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useT } from "@/components/i18n/LocaleProvider";
import { normalizeName } from "@/lib/match";

interface Props {
  disabled: boolean;
  /** Scope the autocomplete to one genre's names (omit = all genres). */
  genre?: string;
  guessedNames: string[];
  /** True when the final hint is showing — the skip button becomes "Give up". */
  lastHint: boolean;
  onGuess: (text: string) => void;
  onPass: () => void;
  /** Overrides the skip/give-up button label (used by multiplayer rooms). */
  passLabel?: string;
  /** Increment to trigger a wrong-guess shake on the input. */
  nudge?: number;
  /** Require a second tap to confirm the pass action (give up). */
  confirmPass?: boolean;
}

export default function GuessBox({
  disabled,
  genre,
  guessedNames,
  lastHint,
  onGuess,
  onPass,
  passLabel,
  nudge = 0,
  confirmPass = false,
}: Props) {
  const t = useT();
  const [names, setNames] = useState<string[]>([]);
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [shaking, setShaking] = useState(false);
  const [armed, setArmed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const armTimer = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(genre ? `/api/figures?genre=${encodeURIComponent(genre)}` : "/api/figures")
      .then((r) => r.json())
      .then((d: { names?: string[] }) => {
        if (!cancelled) setNames(d.names ?? []);
      })
      .catch(() => {
        /* Autocomplete is a nicety; free-text guessing still works. */
      });
    return () => {
      cancelled = true;
    };
  }, [genre]);

  // Shake on every wrong guess (parent bumps `nudge` after the server confirms).
  useEffect(() => {
    if (nudge === 0) return;
    setShaking(true);
    const id = window.setTimeout(() => setShaking(false), 500);
    return () => window.clearTimeout(id);
  }, [nudge]);

  // The "are you sure?" arm state on the give-up button reverts after 3s.
  useEffect(() => {
    return () => {
      if (armTimer.current) window.clearTimeout(armTimer.current);
    };
  }, []);

  const guessedSet = useMemo(
    () => new Set(guessedNames.map(normalizeName)),
    [guessedNames],
  );

  const suggestions = useMemo(() => {
    const q = normalizeName(value);
    if (!q) return [];
    return names
      .filter((n) => normalizeName(n).includes(q) && !guessedSet.has(normalizeName(n)))
      .slice(0, 7);
  }, [value, names, guessedSet]);

  function submit(text: string) {
    const t = text.trim();
    if (!t || disabled) return;
    setValue("");
    setOpen(false);
    setActive(-1);
    onGuess(t);
    inputRef.current?.focus();
  }

  function handlePass() {
    if (disabled) return;
    if (confirmPass && !armed) {
      setArmed(true);
      armTimer.current = window.setTimeout(() => setArmed(false), 3000);
      return;
    }
    if (armTimer.current) window.clearTimeout(armTimer.current);
    setArmed(false);
    onPass();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) {
      if (e.key === "Enter") submit(value);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? suggestions.length - 1 : a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      submit(active >= 0 ? suggestions[active] : value);
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  const baseLabel = passLabel ?? (lastHint ? t("guessBox.giveUp") : t("guessBox.skip"));

  return (
    <div>
      <div className={`relative ${shaking ? "animate-shake" : ""}`}>
        <input
          ref={inputRef}
          type="text"
          value={value}
          disabled={disabled}
          placeholder={t("guessBox.placeholder")}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onKeyDown={onKeyDown}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          className={`w-full rounded-sm border-2 bg-paper px-4 py-3 font-type text-inkwell shadow-paper outline-none placeholder:text-pencil/70 focus:border-stamp ${
            shaking ? "border-stamp" : "border-paper2"
          }`}
          aria-label={t("guessBox.guessAria")}
          aria-expanded={open && suggestions.length > 0}
          role="combobox"
        />
        {open && suggestions.length > 0 && (
          <ul
            role="listbox"
            className="absolute z-30 mt-1 w-full overflow-hidden rounded-sm border-2 border-paper2 bg-paper shadow-paperlift"
          >
            {suggestions.map((name, i) => (
              <li key={name} role="option" aria-selected={i === active}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    submit(name);
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={`block w-full px-4 py-2 text-left font-type text-sm ${
                    i === active ? "bg-paper2 text-inkwell" : "text-pencil"
                  }`}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          disabled={disabled || !value.trim()}
          onClick={() => submit(value)}
          className="flex-1 rounded-sm border-2 border-inkwell/30 bg-stamp px-4 py-2.5 font-type uppercase tracking-[0.25em] text-paper shadow-paper transition-transform active:translate-y-px disabled:opacity-40"
        >
          {t("guessBox.accuse")}
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={handlePass}
          className={`rounded-sm border-2 border-dashed px-4 py-2.5 font-type text-xs uppercase tracking-wider disabled:opacity-40 ${
            armed
              ? "border-stamp font-bold text-stamp"
              : "border-edge text-faded hover:border-faded hover:text-parchment"
          }`}
        >
          {armed ? t("guessBox.confirm") : baseLabel}
        </button>
      </div>
    </div>
  );
}
