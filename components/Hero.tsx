"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowRight, Code2, ChevronDown, Check, Copy, Zap, Flame, ShieldCheck } from "lucide-react";
import ShareCard from "@/components/ShareCard";
import { DEFAULT_ACTIVE } from "@/lib/networks";

export default function Hero() {
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  const words = ["should", "always", "actually"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText("npm install @prithvijit/sharebutton-react");
    } catch {
      // ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  const MARQUEE_ITEMS = [
    "⚡ ZERO DEPENDENCIES",
    "✦ 9 PLATFORMS",
    "⚡ 0.8KB GZIPPED",
    "✦ 0 TRACKERS",
    "⚡ ESM + CJS",
    "✦ FULL TYPESCRIPT",
    "⚡ NO COOKIE BANNER",
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Background cyber grid & glow orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 cyber-grid opacity-60" />
      <div aria-hidden className="pointer-events-none absolute inset-0 gradient-mesh-hero" />

      {/* Neon glowing floating orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[12%] h-[400px] w-[400px] rounded-full opacity-[0.22] blur-[120px] animate-float-slow"
        style={{ background: "radial-gradient(circle, #ccff00, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 left-[-10%] h-[350px] w-[350px] rounded-full opacity-[0.20] blur-[110px] animate-float"
        style={{ background: "radial-gradient(circle, #c084fc, transparent 70%)" }}
      />

      <div className="container-page relative grid grid-cols-1 gap-14 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Gen Z Tag Chips */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="brutal-badge">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yolk opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-yolk" />
              </span>
              v1.1.0 — REWRITTEN FOR HYPER-SPEED
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono font-semibold text-leaf">
              <Flame size={12} className="text-leaf" /> 0.8KB
            </span>
          </div>

          <h1 className="font-display text-[2.8rem] font-extrabold leading-[1.02] tracking-tight sm:text-[3.6rem] lg:text-[4.2rem]">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="block text-ink"
            >
              The share button
            </motion.span>

            <span className="inline-flex items-baseline flex-wrap">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-ink"
              >
                people&nbsp;
              </motion.span>

              <span className="relative inline-block h-[1.15em] min-w-[170px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block text-yolk font-extrabold text-stroke-black"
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
              className="block gradient-text-lime"
            >
              click & share.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 max-w-lg text-[16px] leading-relaxed text-ink-dim"
          >
            Zero-dependency React component for social sharing. Drop in one
            {" "}<code className="text-yolk font-mono text-[14px] bg-yolk/10 px-1.5 py-0.5 rounded border border-yolk/30">&lt;SocialShare /&gt;</code>,
            and stop shipping bloated 500KB tracking popups to your visitors.
          </motion.p>

          {/* Call to action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#setup"
              className="group inline-flex items-center gap-2 rounded-full bg-yolk px-7 py-4 text-sm font-extrabold text-yolk-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_35px_rgba(204,255,0,0.5)] hover:scale-[1.03] active:scale-[0.98]"
            >
              Get Started Free
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com/PrithvijitBose/social-share-button"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:border-yolk hover:text-yolk hover:shadow-[0_0_25px_rgba(204,255,0,0.2)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <Code2 size={16} /> GitHub Repository
            </a>
          </motion.div>

          {/* Copy command bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            onClick={copyInstallCommand}
            className="mt-8 group cursor-pointer inline-flex items-center gap-3 rounded-xl border border-white/10 bg-bg-raised/80 px-4 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all duration-200 hover:border-yolk/50"
          >
            <span className="text-yolk text-xs font-mono font-bold">$</span>
            <span className="text-xs font-mono text-ink-dim group-hover:text-ink">
              npm install @prithvijit/sharebutton-react
            </span>
            <span className="ml-auto flex items-center justify-center h-6 w-6 rounded-md bg-white/5 text-ink-dim group-hover:text-yolk transition">
              {copied ? <Check size={13} className="text-yolk" /> : <Copy size={13} />}
            </span>
          </motion.div>
        </motion.div>

        {/* Live Card Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          {/* Cyber aura border rings */}
          <div className="absolute -inset-6 -z-10 rounded-[32px] border border-yolk/20 blur-sm" />
          <div className="absolute -inset-10 -z-20 rounded-[40px] border border-dashed border-white/10" />

          {dismissed ? (
            <button
              onClick={() => setDismissed(false)}
              className="flex w-full items-center justify-center rounded-2xl border border-dashed border-yolk/40 bg-bg-raised/50 py-20 text-sm font-mono font-bold text-yolk transition hover:bg-yolk/10 hover:border-yolk"
            >
              ⚡ Reopen Live Share Card Preview
            </button>
          ) : (
            <ShareCard
              url="socialshare"
              title="Share this project"
              active={DEFAULT_ACTIVE}
              theme="dark"
              cardStyle="default"
              onClose={() => setDismissed(true)}
            />
          )}
          <p className="mt-4 text-center text-xs font-mono text-ink-faint flex items-center justify-center gap-1.5">
            <ShieldCheck size={14} className="text-yolk" /> Live component preview — click platforms to test share links
          </p>
        </motion.div>
      </div>

      {/* Rolling Infinite Marquee Ticker */}
      <div className="mt-20 border-y border-white/10 bg-bg-raised/60 py-3.5 marquee-container">
        <div className="marquee-content flex gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="font-mono text-xs font-bold tracking-wider text-yolk/90">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
