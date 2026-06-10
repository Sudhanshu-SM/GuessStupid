"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Daily" },
  { href: "/solo", label: "Solo Play" },
  { href: "/room", label: "Battle" },
];

/** Top navigation styled as manila folder tabs poking out of a drawer. */
export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="mx-auto w-full max-w-md px-4 pt-4">
      <div className="flex items-end justify-center gap-1 border-b-2 border-edge">
        {LINKS.map(({ href, label }) => {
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
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
