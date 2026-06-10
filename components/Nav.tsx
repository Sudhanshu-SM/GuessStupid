"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguagePicker from "@/components/i18n/LanguagePicker";
import { useT } from "@/components/i18n/LocaleProvider";

const LINKS = [
  { href: "/", key: "nav.daily" },
  { href: "/solo", key: "nav.solo" },
  { href: "/room", key: "nav.battle" },
];

/** Top navigation styled as manila folder tabs poking out of a drawer. */
export default function Nav() {
  const pathname = usePathname();
  const t = useT();
  return (
    <nav className="mx-auto w-full max-w-md px-4 pt-4">
      <div className="flex items-end justify-between gap-2 border-b-2 border-edge">
        <span className="w-16" aria-hidden="true" />
        <div className="flex items-end justify-center gap-1">
          {LINKS.map(({ href, key }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`folder-tab px-3.5 pb-1.5 pt-2 font-type text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? "folder-tab-active font-bold text-inkwell"
                    : "text-faded hover:text-parchment"
                }`}
              >
                {t(key)}
              </Link>
            );
          })}
        </div>
        <span className="mb-1 w-16 text-right">
          <LanguagePicker />
        </span>
      </div>
    </nav>
  );
}
