import type { Metadata, Viewport } from "next";
import { Caveat, Special_Elite } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import InstallPrompt from "@/components/InstallPrompt";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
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
    default: `${GAME_NAME} — Daily Guessing Game`,
    template: `%s — ${GAME_NAME}`,
  },
  description: `${GAME_TAGLINE} Free Wordle-style daily guessing games: movies, actors, famous people, places, songs and more, five progressive hints each. Solo streaks, challenges, and live multiplayer.`,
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
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: GAME_NAME,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#16100b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${typewriter.variable} ${hand.variable}`}>
      <body className="min-h-screen flex flex-col">
        <LocaleProvider>
          <ServiceWorkerRegister />
          <Nav />
          <div className="flex-1">{children}</div>
          <Footer />
          <InstallPrompt />
        </LocaleProvider>
      </body>
    </html>
  );
}
