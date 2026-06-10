"use client";

import Link from "next/link";
import { useT } from "@/components/i18n/LocaleProvider";

/** Site footer: evidence-room note + legal links, in the player's language. */
export default function Footer() {
  const t = useT();
  return (
    <footer className="mt-12 border-t-2 border-dashed border-edge/80 py-6 text-center font-type text-[11px] uppercase tracking-[0.18em] text-faded">
      <p>{t("footer.evidenceRoom")}</p>
      <p className="mt-2 space-x-4">
        <Link
          href="/answers"
          className="underline decoration-stamp/70 underline-offset-4 hover:text-parchment"
        >
          {t("footer.yesterdaysAnswer")}
        </Link>
        <Link
          href="/about"
          className="underline decoration-stamp/70 underline-offset-4 hover:text-parchment"
        >
          {t("footer.about")}
        </Link>
        <Link
          href="/privacy"
          className="underline decoration-stamp/70 underline-offset-4 hover:text-parchment"
        >
          {t("footer.privacy")}
        </Link>
      </p>
    </footer>
  );
}
