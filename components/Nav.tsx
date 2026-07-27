"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Console", href: "#console" },
  { label: "Compare", href: "#compare" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-bg/60 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <nav className="container-page flex h-[68px] items-center justify-between">
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yolk text-yolk-ink transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
              <Share2 size={16} strokeWidth={2.5} />
            </span>
            <span className="font-display text-[17px] font-semibold leading-none">
              Social<span className="italic text-yolk">Share</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-[15px] font-medium text-ink-dim transition-colors duration-200 hover:text-yolk"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/PrithvijitBose/social-share-button"
              className="rounded-full border border-line px-5 py-2 text-sm text-ink-dim transition-all duration-300 hover:border-yolk hover:text-yolk hover:shadow-[0_0_15px_rgba(244,197,24,0.1)]"
            >
              GitHub
            </a>
            <a
              href="#setup"
              className="rounded-full bg-yolk px-4 py-2 text-sm font-semibold text-yolk-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(244,197,24,0.3)]"
            >
              Get started
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-lg text-ink-dim transition hover:text-ink hover:bg-white/5"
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
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 z-50 h-full w-72 glass border-l border-white/[0.06] p-6 md:hidden"
            >
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="h-10 w-10 flex items-center justify-center rounded-lg text-ink-dim hover:text-ink hover:bg-white/5 transition"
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
                    transition={{ delay: i * 0.07 }}
                    className="text-lg font-medium text-ink-dim transition hover:text-yolk py-2 border-b border-line/40"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="https://github.com/PrithvijitBose/social-share-button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-line px-5 py-2.5 text-sm text-center text-ink-dim transition hover:border-yolk hover:text-yolk"
                >
                  GitHub
                </a>
                <a
                  href="#setup"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-yolk px-5 py-2.5 text-sm font-semibold text-yolk-ink text-center transition hover:brightness-110"
                >
                  Get started
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
