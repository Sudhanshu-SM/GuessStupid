/**
 * Locale catalogue. Pure data — safe for both client and server imports.
 * Add a new language here, then provide i18n/messages/<code>.ts and
 * content/i18n/<code>/ translations.
 */

export type Locale = "en" | "hi" | "bn" | "es" | "ja" | "or" | "fr" | "de";

export interface LocaleDef {
  code: Locale;
  /** English name, for tooling/diagnostics. */
  label: string;
  /** Native name, shown in the language picker. */
  nativeLabel: string;
}

export const LOCALES: LocaleDef[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "bn", label: "Bangla", nativeLabel: "বাংলা" },
  { code: "es", label: "Spanish", nativeLabel: "Español" },
  { code: "ja", label: "Japanese", nativeLabel: "日本語" },
  { code: "or", label: "Odia", nativeLabel: "ଓଡ଼ିଆ" },
  { code: "fr", label: "French", nativeLabel: "Français" },
  { code: "de", label: "German", nativeLabel: "Deutsch" },
];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(x: unknown): x is Locale {
  return typeof x === "string" && LOCALES.some((l) => l.code === x);
}

/** Coerce any untrusted value (query param, request body) to a valid locale. */
export function parseLocale(x: unknown): Locale {
  return isLocale(x) ? x : DEFAULT_LOCALE;
}
