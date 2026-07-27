"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowRight, Code2, ChevronDown } from "lucide-react";
import ShareCard from "@/components/ShareCard";
import { DEFAULT_ACTIVE } from "@/lib/networks";

export default function Hero() {
  const [dismissed, setDismissed] = useState(false);

  const words = ["actually", "will", "should"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      {/* Animated gradient mesh background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 gradient-mesh-hero" />

      {/* Floating orbs — pure CSS, no JS overhead */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-[10%] h-[350px] w-[350px] rounded-full opacity-[0.18] blur-[100px] animate-float-slow"
        style={{ background: "radial-gradient(circle, #f4c518, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-48 left-[-8%] h-[300px] w-[300px] rounded-full opacity-[0.14] blur-[100px] animate-float"
        style={{ background: "radial-gradient(circle, #2fbf6e, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 right-[20%] h-[200px] w-[200px] rounded-full opacity-[0.08] blur-[80px] animate-float-slow"
        style={{ background: "radial-gradient(circle, #f4c518, transparent 70%)", animationDelay: "2s" }}
      />

      <div className="container-page relative grid grid-cols-1 gap-16 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Version badge with shimmer */}
          <span
            className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-raised px-3.5 py-1.5 text-xs text-ink-dim"
            style={{
              backgroundImage: "linear-gradient(110deg, transparent 30%, rgba(244,197,24,0.08) 50%, transparent 70%)",
              backgroundSize: "200% 100%",
              animation: "badge-shimmer 3s ease-in-out infinite",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            v1.0.2 — Now live
          </span>

          <h1 className="mt-6 font-display text-[2.7rem] font-medium leading-[1.04] tracking-tight sm:text-[3.4rem] lg:text-[3.9rem]">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="block"
            >
              The share button
            </motion.span>

            <span className="inline-flex items-baseline">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                people&nbsp;
              </motion.span>

              <span className="relative inline-block h-[1.15em] min-w-[140px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block italic underline-swipe"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>

            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="block"
            >
              click.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-dim"
          >
            A zero-dependency social share button library for modern websites.
            Drop in one component, pick your networks, and stop shipping KBs
            of tracking code just to show a share popup.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#setup"
              className="group inline-flex items-center gap-2 rounded-full bg-yolk px-6 py-3.5 text-sm font-semibold text-yolk-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_30px_rgba(244,197,24,0.3)] hover:scale-[1.02] active:scale-[0.98]"
            >
              Get started
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com/PrithvijitBose/social-share-button"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-ink-dim hover:shadow-[0_0_20px_rgba(246,242,232,0.05)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <Code2 size={15} /> View on GitHub
            </a>
          </motion.div>

          {/* Terminal install line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="mt-10 inline-flex items-center gap-3 rounded-lg border border-line/60 bg-bg-raised/60 px-4 py-2.5"
          >
            <span className="text-leaf text-xs font-mono">$</span>
            <span className="text-xs font-mono text-ink-dim">npm install @prithvijit/sharebutton-react</span>
            <span className="h-3.5 w-px bg-yolk" style={{ animation: "typing-cursor 1s step-end infinite" }} />
          </motion.div>
        </motion.div>

        {/* Share card preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-[28px] border border-dashed border-line/50" />
          <div className="absolute -inset-12 -z-20 rounded-[36px] border border-dashed border-line/20" />
          {dismissed ? (
            <button
              onClick={() => setDismissed(false)}
              className="flex w-full items-center justify-center rounded-2xl border border-dashed border-line py-16 text-sm text-ink-faint transition hover:text-ink-dim hover:border-ink-faint"
            >
              Reopen share card
            </button>
          ) : (
            <ShareCard
              url="socialshare"
              title="Share this page"
              active={DEFAULT_ACTIVE}
              theme="dark"
              cardStyle="default"
              onClose={() => setDismissed(true)}
            />
          )}
          <p className="mt-4 text-center text-xs text-ink-faint">
            This card is live — copy the link or open a real share window.
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] uppercase tracking-widest text-ink-faint">Scroll</span>
        <ChevronDown size={16} className="text-ink-faint" style={{ animation: "scroll-hint 2s ease-in-out infinite" }} />
      </motion.div>
    </section>
  );
}
