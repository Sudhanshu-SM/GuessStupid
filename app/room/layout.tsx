import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multiplayer Battle Rooms — Guess Live Against Friends",
  description:
    "Create a battle room, pick a genre — movies, actors, songs, famous people, and more — share the code, and race your friends: five rounds, hints every 20 seconds, fastest correct guess wins. Free, no signup.",
  alternates: { canonical: "/room" },
};

export default function RoomLayout({ children }: { children: React.ReactNode }) {
  return children;
}
