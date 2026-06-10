"use client";

import { useT } from "@/components/i18n/LocaleProvider";

/**
 * Clue progress as board pins: a red pin head for each revealed clue, an
 * empty pin-hole for each one remaining.
 */

interface Props {
  used: number;
  total: number;
}

export default function HintPips({ used, total }: Props) {
  const t = useT();
  return (
    <div
      className="mt-4 flex items-center justify-center gap-2"
      role="img"
      aria-label={t("hintPips.aria", { used: Math.min(used, total), total })}
    >
      <div className="flex gap-2">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-full ${
              i < used
                ? "bg-string shadow-[inset_-1px_-1px_2px_rgba(0,0,0,0.5)]"
                : "border border-edge bg-ink/60"
            }`}
          />
        ))}
      </div>
      <span className="font-type text-xs uppercase tracking-wider text-faded">
        {t("hintPips.clueOf", { used: Math.min(used, total), total })}
      </span>
    </div>
  );
}
