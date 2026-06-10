"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * Dependency-free win celebration: ~70 colored pieces fall across the
 * viewport once, then the whole layer unmounts. Hidden entirely under
 * prefers-reduced-motion (see globals.css).
 */

/* Case-closed celebration: shredded paper, red string offcuts, brass. */
const COLORS = ["#f4ead0", "#e6d8b4", "#fffbe9", "#c62f23", "#c9a050", "#b03326"];
const PIECES = 70;
const LIFETIME_MS = 4200;

interface Piece {
  left: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  spin: number;
}

export default function Confetti() {
  const [alive, setAlive] = useState(true);

  const pieces = useMemo<Piece[]>(
    () =>
      Array.from({ length: PIECES }, () => ({
        left: Math.random() * 100,
        size: 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: Math.random() * 0.5,
        duration: 2.2 + Math.random() * 1.4,
        spin: 360 + Math.floor(Math.random() * 720),
      })),
    [],
  );

  useEffect(() => {
    const id = window.setTimeout(() => setAlive(false), LIFETIME_MS);
    return () => window.clearTimeout(id);
  }, []);

  if (!alive) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece absolute top-0 block rounded-[1px]"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.6,
              backgroundColor: p.color,
              "--confetti-delay": `${p.delay}s`,
              "--confetti-duration": `${p.duration}s`,
              "--confetti-spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
