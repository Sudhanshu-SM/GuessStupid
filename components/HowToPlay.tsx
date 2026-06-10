"use client";

import Modal from "@/components/Modal";
import { GAME_NAME, MAX_HINTS } from "@/lib/config";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function HowToPlay({ open, onClose }: Props) {
  return (
    <Modal open={open} title="Your briefing" onClose={onClose}>
      <div className="space-y-3 text-sm leading-relaxed text-pencil">
        <p>
          Detective — every day, {GAME_NAME} opens <span className="font-bold text-inkwell">five
          case files</span>, each from a different genre: movies, actors, famous people,
          places, songs, and more. For each, up to{" "}
          <span className="font-bold text-inkwell">{MAX_HINTS} pieces of evidence</span> get
          pinned to the board, vague first, damning last.
        </p>
        <p>
          Accuse a suspect at any time. A wrong accusation (or a skip) pins the next
          piece of evidence — so you get {MAX_HINTS} accusations per case.
        </p>
        <p>
          Close cases with as little evidence as you can, keep your daily{" "}
          <span className="font-bold text-inkwell">streak</span> alive (one solved case a
          day keeps it going), and leak your spoiler-free results to rival detectives.
        </p>
        <p className="font-type text-xs uppercase tracking-wider">
          Five new cases are pinned at midnight UTC. Every detective worldwide gets the same ones.
        </p>
      </div>
    </Modal>
  );
}
