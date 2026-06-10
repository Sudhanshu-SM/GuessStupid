"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translate } from "@/i18n";
import { getStoredLocale, storeLocale } from "@/lib/locale";
import { DEFAULT_LOCALE, type Locale } from "@/types/i18n";

/**
 * App-wide locale context. The choice lives in localStorage (no routing, no
 * cookies), so it works offline and inside the installed PWA. Server-rendered
 * text is English; client components re-render in the stored locale after
 * hydration.
 */

export type Translate = (key: string, params?: Record<string, string | number>) => string;

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translate;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => undefined,
  t: (key, params) => translate(DEFAULT_LOCALE, key, params),
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // Start with the default to keep server and client HTML identical, then
  // adopt the stored locale right after hydration.
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    setLocaleState(getStoredLocale());
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    storeLocale(next);
  }, []);

  const t = useCallback<Translate>((key, params) => translate(locale, key, params), [locale]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}

/** Shorthand when a component only needs the translate function. */
export function useT(): Translate {
  return useLocale().t;
}
