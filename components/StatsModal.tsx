"use client";

import { useState } from "react";
import AchievementsPanel from "@/components/AchievementsPanel";
import Modal from "@/components/Modal";
import { MAX_HINTS } from "@/lib/config";
import type { Stats } from "@/lib/stats";

interface Props {
  open: boolean;
  onClose: () => void;
  stats: Stats | null;
}

type Tab = "stats" | "awards";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="text-center">
      <p className="font-type text-2xl font-bold text-inkwell">{value}</p>
      <p className="font-type text-[10px] uppercase tracking-wider text-pencil">{label}</p>
    </div>
  );
}

export default function StatsModal({ open, onClose, stats }: Props) {
  const [tab, setTab] = useState<Tab>("stats");
  const winPct = stats && stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
  const maxDist = stats ? Math.max(1, ...stats.hintDist) : 1;

  return (
    <Modal open={open} title="Detective record" onClose={onClose}>
      <div className="mb-4 flex gap-1 rounded-sm border border-pencil/30 p-1" role="tablist">
        {(
          [
            { id: "stats", label: "Statistics" },
            { id: "awards", label: "Commendations" },
          ] as { id: Tab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-sm px-3 py-1.5 font-type text-xs uppercase tracking-wider ${
              tab === t.id ? "bg-stamp font-bold text-paper" : "text-pencil hover:text-inkwell"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "awards" ? (
        <AchievementsPanel stats={stats} />
      ) : !stats || stats.played === 0 ? (
        <p className="text-sm text-pencil">Open your first case to start your record.</p>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-4 gap-2">
            <Stat label="Cases" value={stats.played} />
            <Stat label="Closed %" value={winPct} />
            <Stat label="Streak" value={stats.currentStreak} />
            <Stat label="Best" value={stats.bestStreak} />
          </div>
          <div>
            <p className="mb-2 font-type text-xs uppercase tracking-widest text-pencil">
              Clues needed to close the case
            </p>
            <div className="space-y-1">
              {Array.from({ length: MAX_HINTS }, (_, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className="w-3 font-type text-pencil">{i + 1}</span>
                  <div className="h-4 flex-1 rounded-sm bg-paper2">
                    <div
                      className="flex h-4 items-center justify-end rounded-sm bg-stamp px-1 font-type text-[10px] font-bold text-paper"
                      style={{ width: `${((stats.hintDist[i] ?? 0) / maxDist) * 100}%`, minWidth: stats.hintDist[i] ? "1.1rem" : 0 }}
                    >
                      {stats.hintDist[i] || ""}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
