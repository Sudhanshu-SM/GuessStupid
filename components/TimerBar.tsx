"use client";

import { useEffect, useState } from "react";

/**
 * Thin countdown bar for multiplayer rooms: shows time remaining until the
 * next hint (or until the round ends after the final hint).
 */

interface Props {
  /** Epoch ms when the countdown hits zero. */
  deadline: number;
  /** Full duration of this countdown window, in ms. */
  duration: number;
  label: string;
}

export default function TimerBar({ deadline, duration, label }: Props) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, []);

  const remaining = Math.max(0, deadline - now);
  const pct = duration > 0 ? Math.max(0, Math.min(100, (remaining / duration) * 100)) : 0;
  const secs = Math.ceil(remaining / 1000);

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between font-type text-xs uppercase tracking-wider text-faded">
        <span>{label}</span>
        <span className="text-gold">{secs}s</span>
      </div>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-edge" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gold transition-[width] duration-200 ease-linear"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
