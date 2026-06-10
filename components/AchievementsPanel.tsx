"use client";

import { useEffect, useState } from "react";
import { ACHIEVEMENTS, loadAchievements, type AchState } from "@/lib/achievements";
import type { Stats } from "@/lib/stats";

/** Badge grid shown in the Achievements tab of the stats modal. */

export default function AchievementsPanel({ stats }: { stats: Stats | null }) {
  const [state, setState] = useState<AchState | null>(null);

  // Read on mount so the grid reflects unlocks from any mode.
  useEffect(() => {
    setState(loadAchievements());
  }, []);

  if (!state) return null;

  const unlockedCount = Object.keys(state.unlocked).length;

  return (
    <div>
      <p className="text-center font-type text-xs uppercase tracking-wider text-pencil">
        {unlockedCount} of {ACHIEVEMENTS.length} earned
      </p>
      <ul className="mt-3 grid max-h-[55vh] grid-cols-3 gap-2 overflow-y-auto pr-1">
        {ACHIEVEMENTS.map((a) => {
          const unlocked = Boolean(state.unlocked[a.id]);
          const prog =
            a.goal !== undefined && a.progress
              ? Math.min(a.progress(stats, state.counters), a.goal)
              : null;
          return (
            <li
              key={a.id}
              className={`rounded-sm border p-2 text-center ${
                unlocked ? "border-stamp/60 bg-paper2/60" : "border-pencil/30 opacity-60"
              }`}
            >
              <p className="text-2xl" aria-hidden="true">
                {unlocked ? a.icon : "🔒"}
              </p>
              <p className="mt-1 text-[11px] font-semibold leading-tight text-inkwell">{a.name}</p>
              <p className="mt-0.5 text-[10px] leading-tight text-pencil">{a.desc}</p>
              {prog !== null && !unlocked && (
                <p className="mt-0.5 font-type text-[10px] font-bold text-stamp">
                  {prog}/{a.goal}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
