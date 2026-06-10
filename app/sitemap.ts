import type { MetadataRoute } from "next";
import { GAME_URL, LAUNCH_DATE_UTC } from "@/lib/config";
import { dateKeyOfEpochDay, epochDay, utcDateKey } from "@/lib/dates";

/** Regenerated per-request so new answer pages appear automatically each day. */
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = GAME_URL.replace(/\/$/, "");
  const now = new Date();
  const start = epochDay(LAUNCH_DATE_UTC);
  const end = epochDay(utcDateKey()); // exclusive: past puzzles only

  const entries: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/answers`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/solo`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/room`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  for (let d = start; d < end; d++) {
    const key = dateKeyOfEpochDay(d);
    entries.push({
      url: `${base}/answers/${key}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
