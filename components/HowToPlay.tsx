"use client";

import { interp } from "@/components/i18n/interp";
import { useT } from "@/components/i18n/LocaleProvider";
import Modal from "@/components/Modal";
import { GAME_NAME, MAX_HINTS } from "@/lib/config";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function HowToPlay({ open, onClose }: Props) {
  const t = useT();
  return (
    <Modal open={open} title={t("howToPlay.title")} onClose={onClose}>
      <div className="space-y-3 text-sm leading-relaxed text-pencil">
        <p>
          {interp(t("howToPlay.p1", { gameName: GAME_NAME }), {
            five: <span className="font-bold text-inkwell">{t("howToPlay.p1Five")}</span>,
            hints: (
              <span className="font-bold text-inkwell">
                {t("howToPlay.p1Hints", { maxHints: MAX_HINTS })}
              </span>
            ),
          })}
        </p>
        <p>{t("howToPlay.p2", { maxHints: MAX_HINTS })}</p>
        <p>
          {interp(t("howToPlay.p3"), {
            streak: <span className="font-bold text-inkwell">{t("howToPlay.p3Streak")}</span>,
          })}
        </p>
        <p className="font-type text-xs uppercase tracking-wider">{t("howToPlay.p4")}</p>
      </div>
    </Modal>
  );
}
