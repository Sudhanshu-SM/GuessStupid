/** Pure guess-matching helpers. Safe to use on client (for dedupe) and server (for validation). */

/** Lowercase, strip diacritics, collapse punctuation/whitespace. */
export function normalizeName(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Iterative two-row Levenshtein distance. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const curr: number[] = [i];
    for (let j = 1; j <= n; j++) {
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev = curr;
  }
  return prev[n];
}

/** Does a guess match a single target name? Exact normalized match, or 1 typo for longer names. */
export function namesMatch(guess: string, target: string): boolean {
  const g = normalizeName(guess);
  const t = normalizeName(target);
  if (!g || !t) return false;
  if (g === t) return true;
  if (t.length > 5 && levenshtein(g, t) <= 1) return true;
  return false;
}

/** Does a guess match any of the accepted names (canonical + aliases)? */
export function matchesAny(guess: string, names: string[]): boolean {
  return names.some((n) => namesMatch(guess, n));
}
