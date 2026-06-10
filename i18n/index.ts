/**
 * UI message registry. All catalogs are statically imported — they're small
 * (a few KB each) and this keeps locale switching instant and offline-safe.
 */
import type { Locale } from "@/types/i18n";
import type { Messages } from "./types";
import en from "./messages/en";
import hi from "./messages/hi";
import bn from "./messages/bn";
import es from "./messages/es";
import ja from "./messages/ja";
import or from "./messages/or";
import fr from "./messages/fr";
import de from "./messages/de";

export type { Messages } from "./types";

export const MESSAGES: Record<Locale, Messages> = { en, hi, bn, es, ja, or, fr, de };

/** Dotted-path lookup, e.g. lookup(en, "daily.closed"). */
export function lookup(messages: Messages, key: string): string | undefined {
  let node: unknown = messages;
  for (const part of key.split(".")) {
    if (typeof node !== "object" || node === null) return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string" ? node : undefined;
}

/** Replace {name} placeholders with values. Unknown placeholders are kept. */
export function format(template: string, params?: Record<string, string | number>): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (m, name: string) =>
    name in params ? String(params[name]) : m,
  );
}

/** Translate `key` in `locale`, falling back to English, then the key itself. */
export function translate(
  locale: Locale,
  key: string,
  params?: Record<string, string | number>,
): string {
  const template = lookup(MESSAGES[locale], key) ?? lookup(MESSAGES.en, key) ?? key;
  return format(template, params);
}
