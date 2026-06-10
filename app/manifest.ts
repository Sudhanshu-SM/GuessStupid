import type { MetadataRoute } from "next";
import { GAME_NAME, GAME_TAGLINE } from "@/lib/config";

/** Web app manifest — makes the game installable from the browser (PWA). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${GAME_NAME} — Daily Guessing Game`,
    short_name: GAME_NAME,
    description: GAME_TAGLINE,
    id: "/",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#16100b",
    theme_color: "#16100b",
    categories: ["games", "entertainment", "education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
