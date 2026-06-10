"use client";

import { useT } from "@/components/i18n/LocaleProvider";

interface Props {
  index: number;
  text: string;
  latest: boolean;
}

/**
 * Pushpin x-positions (% of card width) per hint index. Scattered so the
 * board looks hand-pinned; Game.tsx draws the red string through the same
 * coordinates. Length must stay >= MAX_HINTS.
 */
export const PIN_POSITIONS = [50, 22, 78, 35, 65];

/** Per-index tilt so the cards look slapped onto the board, not laid out. */
const TILTS = ["-rotate-1", "rotate-1", "-rotate-[0.6deg]", "rotate-[1.4deg]", "-rotate-[1.2deg]"];

/** One piece of evidence: a ruled index card pinned to the corkboard. */
export default function HintCard({ index, text, latest }: Props) {
  const t = useT();
  return (
    <div
      className={`paper-card rounded-sm pb-3 pl-10 pr-4 pt-4 ${TILTS[index % TILTS.length]} ${
        latest ? "z-20 shadow-paperlift animate-hint-in" : ""
      }`}
    >
      <span
        className="pushpin"
        style={{ left: `${PIN_POSITIONS[index % PIN_POSITIONS.length]}%` }}
        aria-hidden="true"
      />
      {latest && (
        <span
          className="absolute -top-2 right-3 rotate-6 font-hand text-xl font-bold text-stamp"
          aria-hidden="true"
        >
          {t("hintCard.newTag")}
        </span>
      )}
      <p className="font-type text-[11px] uppercase tracking-[0.3em] text-stamp">
        {t("hintCard.evidence", { n: index + 1 })}
      </p>
      <p className="font-type text-[15px] leading-[27px]">{text}</p>
    </div>
  );
}
