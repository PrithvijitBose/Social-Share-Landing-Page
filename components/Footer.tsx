"use client";

import { Share2, ArrowUp, Code2, Heart, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-bg-raised/60">
      <div className="glow-divider" />

      <div className="container-page py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-yolk text-yolk-ink shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-transform duration-300 group-hover:rotate-12">
                <Share2 size={15} strokeWidth={2.5} />
              </span>
              <span className="font-display text-base font-extrabold text-ink">
                Social<span className="text-yolk">Share</span>
              </span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-ink-dim max-w-[240px]">
              A zero-dependency, ultra-lightweight social share button library built for the modern web.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-yolk mb-4">
              Resources
            </p>
            <ul className="space-y-2.5">
              <li><a href="#features" className="text-xs font-semibold text-ink-dim transition hover:text-yolk">Key Features</a></li>
              <li><a href="#setup" className="text-xs font-semibold text-ink-dim transition hover:text-yolk">Quick Setup Guide</a></li>
              <li><a href="#console" className="text-xs font-semibold text-ink-dim transition hover:text-yolk">Live Playground</a></li>
              <li><a href="#compare" className="text-xs font-semibold text-ink-dim transition hover:text-yolk">Legacy Comparison</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-yolk mb-4">
              Open Source
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://github.com/PrithvijitBose/social-share-button"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-ink-dim transition hover:text-yolk"
                >
                  <Code2 size={14} /> GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/PrithvijitBose/social-share-button/issues"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-ink-dim transition hover:text-yolk"
                >
                  Report an Issue
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 font-mono text-xs text-ink-dim">
            Built with <Zap size={12} className="fill-yolk text-yolk" /> by Prithvijit Bose — MIT Licensed
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs font-bold text-ink-dim transition-all duration-300 hover:border-yolk hover:text-yolk hover:shadow-[0_0_15px_rgba(204,255,0,0.2)]"
          >
            Back to top
            <ArrowUp size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
