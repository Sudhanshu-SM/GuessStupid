"use client";

import { GAME_NAME } from "@/lib/config";

interface Props {
  onHelp: () => void;
  onStats: () => void;
}

/** Case-file masthead: CLASSIFIED banner, typewriter logo, paper buttons. */
export default function Header({ onHelp, onStats }: Props) {
  return (
    <header className="flex items-center justify-between py-5">
      <button
        type="button"
        onClick={onHelp}
        aria-label="How to play"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-paper font-type font-bold text-inkwell shadow-paper transition-transform hover:-rotate-12"
      >
        ?
      </button>
      <div className="text-center">
        <p className="font-type text-[10px] uppercase tracking-[0.5em] text-stamp" aria-hidden="true">
          ★ Classified ★
        </p>
        <h1 className="font-type text-3xl tracking-wide text-parchment">{GAME_NAME}</h1>
        <p className="-rotate-2 font-hand text-lg leading-tight text-gold" aria-hidden="true">
          who is it this time?
        </p>
      </div>
      <button
        type="button"
        onClick={onStats}
        aria-label="Your statistics"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-paper font-type font-bold text-inkwell shadow-paper transition-transform hover:rotate-12"
      >
        ▤
      </button>
    </header>
  );
}
