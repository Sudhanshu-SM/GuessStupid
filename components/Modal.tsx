"use client";

import { useEffect } from "react";
import { useT } from "@/components/i18n/LocaleProvider";

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

/** Dialogs open as a manila case folder pulled out of the drawer. */
export default function Modal({ open, title, onClose, children }: Props) {
  const t = useT();
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-sm animate-hint-in" onClick={(e) => e.stopPropagation()}>
        {/* Folder tab peeking over the top edge. */}
        <div
          className="ml-5 inline-block bg-paper2 px-5 pb-1 pt-1.5 font-type text-[10px] uppercase tracking-[0.35em] text-pencil"
          style={{ clipPath: "polygon(7% 0, 93% 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        >
          {t("modal.caseFile")}
        </div>
        <div className="paper-sheet rounded-sm p-5 shadow-paperlift">
          <div className="flex items-center justify-between">
            <h2 className="font-type text-lg uppercase tracking-wider text-inkwell">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("modal.closeAria")}
              className="font-type text-lg font-bold text-stamp hover:rotate-90 transition-transform"
            >
              ✕
            </button>
          </div>
          <div className="mt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
