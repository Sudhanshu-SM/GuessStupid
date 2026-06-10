"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import { GAME_NAME } from "@/lib/config";

interface Props {
  onHelp: () => void;
  onStats: () => void;
}

/** Case-file masthead: CLASSIFIED banner, typewriter logo, paper buttons. */
export default function Header({ onHelp, onStats }: Props) {
  const t = useT();
  return (
    <header className="flex items-center justify-between py-5">
      <button
        type="button"
        onClick={onHelp}
        aria-label={t("header.howToPlayAria")}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-paper font-type font-bold text-inkwell shadow-paper transition-transform hover:-rotate-12"
      >
        ?
      </button>
      <div className="text-center">
        <p className="font-type text-[10px] uppercase tracking-[0.5em] text-stamp" aria-hidden="true">
          {t("header.classified")}
        </p>
        <h1 className="font-type text-3xl tracking-wide text-parchment">{GAME_NAME}</h1>
        <p className="-rotate-2 font-hand text-lg leading-tight text-gold" aria-hidden="true">
          {t("header.tagline")}
        </p>
      </div>
      <button
        type="button"
        onClick={onStats}
        aria-label={t("header.statsAria")}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-paper font-type font-bold text-inkwell shadow-paper transition-transform hover:rotate-12"
      >
        ▤
      </button>
    </header>
  );
}
