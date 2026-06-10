"use client";

import Link from "next/link";
import { interp } from "@/components/i18n/interp";
import { useT } from "@/components/i18n/LocaleProvider";
import { GAME_NAME, MAX_HINTS } from "@/lib/config";

/** The home page's memo + FAQ sheet, rendered client-side so it follows the locale. */
export default function HomeMemo() {
  const t = useT();
  return (
    <section className="paper-sheet relative mx-auto mt-16 w-full max-w-md rotate-[0.4deg] rounded-sm p-6 text-sm leading-relaxed text-pencil">
      <span className="tape -top-2.5 left-6 -rotate-6" aria-hidden="true" />
      <span className="tape -top-2.5 right-6 rotate-3" aria-hidden="true" />
      <p className="font-type text-[10px] uppercase tracking-[0.35em] text-stamp" aria-hidden="true">
        {t("home.memoLabel")}
      </p>
      <h2 className="mt-1 font-type text-lg font-bold text-inkwell">
        {t("home.title", { gameName: GAME_NAME })}
      </h2>
      <p className="mt-2">{t("home.intro", { gameName: GAME_NAME, maxHints: MAX_HINTS })}</p>
      <p className="mt-3">
        {interp(t("home.beyond"), {
          solo: (
            <Link href="/solo" className="text-stamp underline">
              {t("home.soloLink")}
            </Link>
          ),
          battles: (
            <Link href="/room" className="text-stamp underline">
              {t("home.battlesLink")}
            </Link>
          ),
        })}
      </p>

      <h2 className="mt-8 font-type text-lg font-bold text-inkwell">{t("home.faqTitle")}</h2>
      <h3 className="mt-3 font-semibold text-inkwell">{t("home.faqWhenQ")}</h3>
      <p className="mt-1">{t("home.faqWhenA")}</p>
      <h3 className="mt-3 font-semibold text-inkwell">{t("home.faqFreeQ", { gameName: GAME_NAME })}</h3>
      <p className="mt-1">{t("home.faqFreeA", { gameName: GAME_NAME })}</p>
      <h3 className="mt-3 font-semibold text-inkwell">{t("home.faqGenresQ")}</h3>
      <p className="mt-1">
        {interp(t("home.faqGenresA"), {
          solo: (
            <Link href="/solo" className="text-stamp underline">
              {t("home.soloLink")}
            </Link>
          ),
          battles: (
            <Link href="/room" className="text-stamp underline">
              {t("home.faqGenresBattlesLink")}
            </Link>
          ),
        })}
      </p>
      <h3 className="mt-3 font-semibold text-inkwell">{t("home.faqMultiQ")}</h3>
      <p className="mt-1">
        {interp(t("home.faqMultiA"), {
          room: (
            <Link href="/room" className="text-stamp underline">
              {t("home.roomLink")}
            </Link>
          ),
        })}
      </p>
      <p className="mt-6 rotate-[-1deg] text-right font-hand text-xl text-stamp" aria-hidden="true">
        {t("home.signoff")}
      </p>
    </section>
  );
}
