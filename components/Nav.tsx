"use client";

import { Share2 } from "lucide-react";

const LINKS = [
  { label: "Features", href: "#features" },
  // { label: "Console", href: "#console" },
  { label: "Compare", href: "#compare" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <nav className="container-page flex h-[68px] items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yolk text-yolk-ink">
            <Share2 size={16} strokeWidth={2.5} />
          </span>
          <span className="font-display text-[17px] font-semibold leading-none">
            Social<span className="italic text-yolk">Share</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-base font-medium text-yolk transition hover:brightness-110"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/PrithvijitBose/social-share-button"
            className="hidden sm:inline-block rounded-full border border-line px-5 py-2 text-sm text-white transition hover:border-yolk hover:text-yolk"
          >
            GitHub
          </a>
          <a
            href="#setup"
            className="rounded-full bg-yolk px-4 py-2 text-sm font-semibold text-yolk-ink transition hover:brightness-110"
          >
            Get started
          </a>
        </div>
      </nav>
    </header>
  );
}
