"use client";

import { Share2, ArrowUp, Code2, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      {/* Glow divider */}
      <div className="glow-divider" />

      <div className="container-page py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#top" className="group inline-flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-yolk text-yolk-ink transition-transform duration-300 group-hover:rotate-12">
                <Share2 size={13} strokeWidth={2.5} />
              </span>
              <span className="font-display text-sm font-semibold">
                Social<span className="italic text-yolk">Share</span>
              </span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-ink-faint max-w-[220px]">
              A lightweight, zero-dependency social share button library for the modern web.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint mb-3">
              Resources
            </p>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm text-ink-dim transition hover:text-yolk">Features</a></li>
              <li><a href="#setup" className="text-sm text-ink-dim transition hover:text-yolk">Setup Guide</a></li>
              <li><a href="#console" className="text-sm text-ink-dim transition hover:text-yolk">Live Console</a></li>
              <li><a href="#compare" className="text-sm text-ink-dim transition hover:text-yolk">Comparison</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint mb-3">
              Community
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/PrithvijitBose/social-share-button"
                  className="inline-flex items-center gap-2 text-sm text-ink-dim transition hover:text-yolk"
                >
                  <Code2 size={14} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/PrithvijitBose/social-share-button/issues"
                  className="text-sm text-ink-dim transition hover:text-yolk"
                >
                  Report an issue
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-ink-faint">
            Open sourced with <Heart size={12} className="text-danger" /> by Prithvijit Bose
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-ink-faint transition-all duration-300 hover:border-yolk hover:text-yolk hover:shadow-[0_0_15px_rgba(244,197,24,0.1)]"
          >
            Back to top
            <ArrowUp size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
