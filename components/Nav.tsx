"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, Menu, X, Zap } from "lucide-react";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Console", href: "#console" },
  { label: "Compare", href: "#compare" },
  { label: "Code Setup", href: "#setup" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "bg-bg/40 backdrop-blur-md border-b border-white/5"
        }`}
      >
        <nav className="container-page flex h-[72px] items-center justify-between">
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yolk text-yolk-ink shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
              <Share2 size={18} strokeWidth={2.5} />
            </span>
            <span className="font-display text-[19px] font-extrabold tracking-tight">
              Social<span className="text-yolk">Share</span>
              <span className="ml-2 inline-flex items-center gap-1 rounded-md bg-yolk/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-yolk border border-yolk/30">
                v1.1
              </span>
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-sm font-semibold text-ink-dim transition-colors duration-200 hover:text-yolk"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/PrithvijitBose/social-share-button"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-ink transition-all duration-300 hover:border-yolk hover:text-yolk hover:shadow-[0_0_20px_rgba(204,255,0,0.25)] hover:scale-[1.03]"
            >
              ★ Star on GitHub
            </a>
            <a
              href="#setup"
              className="group flex items-center gap-1.5 rounded-full bg-yolk px-5 py-2 text-xs font-bold text-yolk-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_25px_rgba(204,255,0,0.5)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <Zap size={14} className="fill-yolk-ink" />
              Get Started
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-xl text-ink-dim border border-white/10 bg-white/5 transition hover:text-yolk hover:border-yolk"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 z-50 h-full w-80 glass border-l border-white/10 p-6 md:hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-display font-bold text-lg text-yolk">Navigation</span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="h-9 w-9 flex items-center justify-center rounded-xl text-ink-dim hover:text-yolk hover:bg-white/5 transition"
                    aria-label="Close menu"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="flex flex-col gap-4">
                  {LINKS.map((l, i) => (
                    <motion.a
                      key={l.href}
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="text-lg font-bold text-ink-dim transition hover:text-yolk py-2.5 border-b border-line/40 flex items-center justify-between"
                    >
                      {l.label}
                      <span className="text-yolk text-xs">→</span>
                    </motion.a>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3 pt-6 border-t border-line">
                <a
                  href="https://github.com/PrithvijitBose/social-share-button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-center text-ink transition hover:border-yolk hover:text-yolk"
                >
                  ★ Star on GitHub
                </a>
                <a
                  href="#setup"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-yolk px-5 py-3 text-sm font-extrabold text-yolk-ink text-center transition hover:brightness-110 shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                >
                  ⚡ Get Started Now
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
