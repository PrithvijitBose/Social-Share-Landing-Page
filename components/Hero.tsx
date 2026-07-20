"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowRight, Code2, Play } from "lucide-react";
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
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.14] blur-[110px]"
        style={{ background: "radial-gradient(circle, #f4c518, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 left-[-15%] h-[420px] w-[420px] rounded-full opacity-[0.12] blur-[110px]"
        style={{ background: "radial-gradient(circle, #2fbf6e, transparent 70%)" }}
      />

      <div className="container-page relative grid grid-cols-1 gap-16 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-raised px-3 py-1.5 text-xs text-ink-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
            v1.0.2
          </span>

          <h1 className="mt-6 font-display text-[2.7rem] font-medium leading-[1.04] tracking-tight sm:text-[3.4rem] lg:text-[3.9rem]">
            The share button
            <br />

            <span className="inline-flex items-baseline">
              <span>people&nbsp;</span>

              <span className="relative inline-block h-[1.15em] min-w-[140px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block  italic underline-swipe"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>

            <br />
            click.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-dim">
            A zero-dependency social share button library for modern websites.
            Drop in one component, pick your networks, and stop shipping KBs
            of tracking code just to show a share popup.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#setup"
              className="inline-flex items-center gap-2 rounded-full bg-yolk px-6 py-3.5 text-sm font-semibold text-yolk-ink transition hover:brightness-110"
            >
              Get started <ArrowRight size={15} />
            </a>
            {/* <a
              href="#console"
              className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3.5 text-sm font-semibold text-[#06210f] transition hover:brightness-110"
            >
              <Play size={14} /> Try the console
            </a> */}
            <a
              href="https://github.com/PrithvijitBose/social-share-button"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 text-sm font-medium text-ink transition hover:border-ink-dim"
            >
              <Code2 size={15} /> View on GitHub
            </a>
          </div>

          {/* <div className="mt-10 flex items-center gap-6 text-xs text-ink-faint">
            <span>npm install "@prithvijit/sharebutton-react"</span>
            <span className="h-1 w-1 rounded-full bg-ink-faint" />
            <span>MIT licensed</span>
            <span className="h-1 w-1 rounded-full bg-ink-faint" />
            <span>9.4KB gzipped</span>
          </div> */}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-[28px] border border-dashed border-line/70" />
          {dismissed ? (
            <button
              onClick={() => setDismissed(false)}
              className="flex w-full items-center justify-center rounded-2xl border border-dashed border-line py-16 text-sm text-ink-faint transition hover:text-ink-dim"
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
    </section>
  );
}
