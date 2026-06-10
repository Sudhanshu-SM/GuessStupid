import type { Metadata } from "next";
import Link from "next/link";
import { GAME_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${GAME_NAME} privacy policy: no accounts, no personal data — progress lives in your browser.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="font-type text-2xl font-bold text-gold">Privacy</h1>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-faded">
        <p>
          {GAME_NAME} does not require an account and does not collect personal
          information.
        </p>
        <p>
          Your game progress, streaks, and statistics are stored only in your browser
          (localStorage). They never leave your device. Clearing your browser data resets
          them.
        </p>
        <p>
          We may use privacy-respecting, aggregate analytics to understand how many
          people play. If advertising is added in the future, this policy will be updated
          first and a consent banner will be shown where required by law.
        </p>
        <p>Last updated: June 2026.</p>
      </div>
      <Link href="/" className="mt-6 inline-block text-sm text-gold underline">
        ← Back to today&apos;s puzzle
      </Link>
    </main>
  );
}
