"use client";

import { useEffect } from "react";
import { useT } from "@/components/i18n/LocaleProvider";
import type { AchievementDef } from "@/lib/achievements";

/**
 * Bottom-center toast for freshly unlocked achievements.
 * Caller owns the list; the toast clears it after a few seconds.
 */

interface Props {
  unlocks: AchievementDef[];
  onDone: () => void;
}

export default function UnlockToast({ unlocks, onDone }: Props) {
  const t = useT();
  useEffect(() => {
    if (unlocks.length === 0) return;
    const id = window.setTimeout(onDone, 4000);
    return () => window.clearTimeout(id);
  }, [unlocks, onDone]);

  if (unlocks.length === 0) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-6 z-50 flex flex-col items-center gap-2 px-4"
      role="status"
      aria-live="polite"
    >
      {unlocks.map((a) => (
        <div
          key={a.id}
          className="paper-sheet flex -rotate-1 items-center gap-3 rounded-sm px-4 py-3 shadow-paperlift animate-hint-in"
        >
          <span className="text-2xl" aria-hidden="true">{a.icon}</span>
          <div>
            <p className="font-type text-xs font-bold uppercase tracking-widest text-stamp">
              {t("achievements.toastTitle")}
            </p>
            <p className="text-sm font-bold text-inkwell">{t(`achievements.names.${a.id}`)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
