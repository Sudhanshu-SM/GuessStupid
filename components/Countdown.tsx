"use client";

import { useEffect, useState } from "react";
import { useT } from "@/components/i18n/LocaleProvider";
import { msUntilNextUtcMidnight } from "@/lib/dates";

function format(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function Countdown() {
  const t = useT();
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    setRemaining(msUntilNextUtcMidnight());
    const id = window.setInterval(() => {
      const ms = msUntilNextUtcMidnight();
      setRemaining(ms);
      if (ms <= 1000) window.location.reload();
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="text-center font-type text-xs uppercase tracking-[0.25em] text-faded">
      {t("countdown.nextCase")}{" "}
      <span className="text-gold">{remaining === null ? "—" : format(remaining)}</span>
    </p>
  );
}
