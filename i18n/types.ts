import type en from "./messages/en";

/**
 * The catalog shape every locale must satisfy, derived from the English
 * source of truth. Lives apart from i18n/index.ts so locale files can import
 * the type without creating an import cycle.
 */
type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type Messages = Widen<typeof en>;
