"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import { LOCALES, parseLocale } from "@/types/i18n";

/** Compact language dropdown, styled like a margin note on the case board. */
export default function LanguagePicker() {
  const { locale, setLocale, t } = useLocale();
  return (
    <select
      value={locale}
      onChange={(e) => setLocale(parseLocale(e.target.value))}
      aria-label={t("nav.languageAria")}
      className="rounded-sm border border-edge bg-panel px-1.5 py-1 font-type text-[11px] uppercase tracking-wider text-faded outline-none hover:text-parchment focus:border-gold"
    >
      {LOCALES.map((l) => (
        <option key={l.code} value={l.code}>
          {l.nativeLabel}
        </option>
      ))}
    </select>
  );
}
