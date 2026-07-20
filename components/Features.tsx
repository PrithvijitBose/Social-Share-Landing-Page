"use client";

import { motion } from "framer-motion";
import { Feather, ShieldCheck, Blocks, Paintbrush } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  tone: "yolk" | "leaf" | "ink";
}

const FEATURES: Feature[] = [
  {
    icon: Feather,
    title: "Single Component",
    desc: "Instead of managing 10 separate modules, import <SocialShare/> once to handle everything cleanly.",
    tone: "yolk",
  },
  {
    icon: Blocks,
    title: "Framework agnostic",
    desc: "Vanilla JS, React, Vue, or Angular — the same component API works everywhere.",
    tone: "ink",
  },
  {
    icon: ShieldCheck,
    title: "Privacy first",
    desc: "No tracking scripts, no analytics bloat. We never collect data about you or your visitors.",
    tone: "leaf",
  },
  {
    icon: Paintbrush,
    title: "Fully customizable",
    desc: "Every pixel is styled with CSS variables, so it matches your design system out of the box.",
    tone: "yolk",
  },
];

const TONE_STYLES: Record<Feature["tone"], string> = {
  yolk: "bg-yolk text-yolk-ink",
  leaf: "bg-leaf text-[#06210f]",
  ink: "bg-bg-raised-2 text-ink border border-line",
};

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-yolk">
            Core features
          </span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-[2.75rem]">
            Everything you need.
            <br />
            Nothing you don&apos;t.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className={`group flex min-h-[230px] flex-col justify-between rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1.5 ${TONE_STYLES[f.tone]}`}
            >
              <f.icon size={26} strokeWidth={1.75} />
              <div>
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    f.tone === "ink" ? "text-ink-dim" : "opacity-80"
                  }`}
                >
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
