import type { Metadata, Viewport } from "next";
import { Caveat, Special_Elite } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Nav from "@/components/Nav";
import { GAME_NAME, GAME_TAGLINE, GAME_URL } from "@/lib/config";

/* Case-file typography: typewriter for evidence, handwriting for margin notes. */
const typewriter = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-typewriter",
  display: "swap",
});
const hand = Caveat({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(GAME_URL),
  title: {
    default: `${GAME_NAME} — Daily Historical Figure Guessing Game`,
    template: `%s — ${GAME_NAME}`,
  },
  description: `${GAME_TAGLINE} A free Wordle-style daily history game: guess the famous historical figure from five progressive hints. Solo streaks, challenges, and live multiplayer.`,
  openGraph: {
    title: GAME_NAME,
    description: GAME_TAGLINE,
    type: "website",
    siteName: GAME_NAME,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: GAME_NAME,
    description: GAME_TAGLINE,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16100b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${typewriter.variable} ${hand.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Nav />
        <div className="flex-1">{children}</div>
        <footer className="mt-12 border-t-2 border-dashed border-edge/80 py-6 text-center font-type text-[11px] uppercase tracking-[0.18em] text-faded">
          <p>Evidence room · a new case is pinned at midnight UTC</p>
          <p className="mt-2 space-x-4">
            <Link
              href="/answers"
              className="underline decoration-stamp/70 underline-offset-4 hover:text-parchment"
            >
              Yesterday&apos;s answer
            </Link>
            <Link
              href="/about"
              className="underline decoration-stamp/70 underline-offset-4 hover:text-parchment"
            >
              About
            </Link>
            <Link
              href="/privacy"
              className="underline decoration-stamp/70 underline-offset-4 hover:text-parchment"
            >
              Privacy
            </Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
