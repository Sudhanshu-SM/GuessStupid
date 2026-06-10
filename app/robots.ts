import type { MetadataRoute } from "next";
import { GAME_URL } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  const base = GAME_URL.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // API endpoints and challenge-token URLs (infinite, ephemeral) must not be crawled.
        disallow: ["/api/", "/c/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
