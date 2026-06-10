import type { Config } from "tailwindcss";

/**
 * "Cold Case" design system — the whole game is styled as a detective's
 * conspiracy corkboard: dark evidence room base + paper artifacts on top.
 *
 * Two palettes:
 *  1. Base (dark) — original token names kept (`ink`, `panel`, `edge`,
 *     `parchment`, `faded`, `gold`) so every existing component re-themes
 *     automatically with no class changes.
 *  2. Paper layer (light) — `paper*`, `inkwell`, `pencil`, `stamp`, `string`,
 *     `tape`, `approve`, `steel` for the pinned index cards, rubber stamps
 *     and red string. Decorative texture classes live in globals.css.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Base: the evidence room at night ──
        ink: "#16100b",       // page background (under corkboard texture)
        panel: "#261b10",     // dark leather folders / untouched panels
        edge: "#43321f",      // worn borders
        parchment: "#f0e7d3", // light text on dark
        faded: "#ab9a7c",     // muted khaki text
        gold: "#c9a050",      // brass accents
        win: "#4ade80",
        lose: "#f87171",
        // ── Paper layer: everything pinned to the board ──
        paper: "#f4ead0",     // index card / memo sheet
        paper2: "#e6d8b4",    // aged paper, hovers, folder tabs
        inkwell: "#2a2014",   // typewriter text on paper
        pencil: "#6d5d45",    // secondary text on paper
        stamp: "#b03326",     // rubber-stamp red
        string: "#c62f23",    // the red string
        tape: "#ead795",      // masking tape
        approve: "#2f6e4f",   // green verdict stamp (legible on paper)
        steel: "#7b8794",     // COLD CASE stamp grey-blue
      },
      fontFamily: {
        // Variables provided by next/font in app/layout.tsx.
        type: ["var(--font-typewriter)", "Courier New", "monospace"],
        hand: ["var(--font-hand)", "Segoe Script", "cursive"],
      },
      boxShadow: {
        paper: "0 1px 2px rgba(0,0,0,0.35), 0 6px 14px rgba(0,0,0,0.35)",
        paperlift: "0 2px 4px rgba(0,0,0,0.4), 0 14px 28px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
