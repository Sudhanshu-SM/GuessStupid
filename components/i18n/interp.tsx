import { Fragment } from "react";

/**
 * JSX interpolation for translated strings containing rich parts, e.g.
 * interp(t("home.beyond"), { solo: <Link …>…</Link>, battles: <Link …>…</Link> }).
 * Splits on {name} placeholders and substitutes React nodes.
 */
export function interp(
  template: string,
  parts: Record<string, React.ReactNode>,
): React.ReactNode {
  const tokens = template.split(/(\{\w+\})/g);
  return (
    <>
      {tokens.map((tok, i) => {
        const m = /^\{(\w+)\}$/.exec(tok);
        if (m && m[1] in parts) return <Fragment key={i}>{parts[m[1]]}</Fragment>;
        return <Fragment key={i}>{tok}</Fragment>;
      })}
    </>
  );
}
