import { DEFAULT_LOCALE, parseLocale, type Locale } from "@/types/i18n";

/**
 * Client-side locale persistence. Plain functions (not hooks) so non-React
 * code — fetch helpers, share text builders — can read the current locale.
 */

export const LOCALE_KEY = "gs-locale-v1";

export function getStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    return parseLocale(window.localStorage.getItem(LOCALE_KEY));
  } catch {
    return DEFAULT_LOCALE;
  }
}

export function storeLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_KEY, locale);
  } catch {
    /* private mode — the choice just won't persist */
  }
}
