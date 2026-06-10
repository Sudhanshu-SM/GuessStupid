import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solo Play — Unlimited Guessing Games by Genre",
  description:
    "Play unlimited guessing rounds in the genre of your choice — Bollywood and Hollywood movies and actors, famous people, cricket stars, songs, mythology, and more.",
  alternates: { canonical: "/solo" },
};

export default function SoloLayout({ children }: { children: React.ReactNode }) {
  return children;
}
