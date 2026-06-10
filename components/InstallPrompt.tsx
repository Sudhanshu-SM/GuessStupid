"use client";

import { useEffect, useState } from "react";
import { useT } from "@/components/i18n/LocaleProvider";
import { GAME_NAME } from "@/lib/config";

const DISMISS_KEY = "gs-install-dismissed-v1";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS Safari
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function isIos(): boolean {
  return (
    /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
    // iPadOS 13+ reports as Mac
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

/**
 * Smart "Add to Home Screen" banner.
 * - Android/Chrome: captures `beforeinstallprompt` and offers one-tap install.
 * - iOS Safari: shows Share → Add to Home Screen instructions.
 * - Hidden when already installed or previously dismissed.
 */
export default function InstallPrompt() {
  const t = useT();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIos, setShowIos] = useState(false);

  useEffect(() => {
    try {
      if (isStandalone() || localStorage.getItem(DISMISS_KEY)) return;
    } catch {
      return;
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    if (isIos()) setShowIos(true);

    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* private mode — banner just reappears next visit */
    }
    setDeferred(null);
    setShowIos(false);
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === "accepted") setDeferred(null);
    else dismiss();
  };

  if (!deferred && !showIos) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:flex sm:justify-center">
      <div className="relative rotate-[-0.5deg] rounded bg-paper px-4 py-3 text-inkwell shadow-paperlift sm:max-w-md">
        <button
          onClick={dismiss}
          aria-label={t("install.dismissAria")}
          className="absolute right-2 top-1 font-type text-lg leading-none text-pencil hover:text-inkwell"
        >
          ×
        </button>
        <p className="pr-5 font-type text-[13px] uppercase tracking-wider">
          {t("install.pin", { gameName: GAME_NAME })}
        </p>
        {deferred ? (
          <button
            onClick={install}
            className="mt-2 rounded bg-inkwell px-4 py-2 font-type text-[12px] uppercase tracking-[0.15em] text-parchment"
          >
            {t("install.installApp")}
          </button>
        ) : (
          <p className="mt-1 font-type text-[12px] text-pencil">
            {t("install.iosTap")} <span aria-label="Share">{t("install.iosShare")}</span>{" "}
            {t("install.iosThen")} <strong>{t("install.iosAdd")}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
