"use client";

import { motion } from "framer-motion";
import { Feather, ShieldCheck, Blocks, Paintbrush } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  gradient: string;
  iconBg: string;
}

const FEATURES: Feature[] = [
  {
    icon: Feather,
    title: "Single Component",
    desc: "Instead of managing 10 separate modules, import <SocialShare/> once to handle everything cleanly.",
    gradient: "from-yellow-500/10 to-amber-500/5",
    iconBg: "bg-yolk text-yolk-ink",
  },
  {
    icon: Blocks,
    title: "Framework agnostic",
    desc: "Vanilla JS, React, Vue, or Angular — the same component API works everywhere.",
    gradient: "from-blue-500/10 to-indigo-500/5",
    iconBg: "bg-bg-raised-2 text-ink border border-line",
  },
  {
    icon: ShieldCheck,
    title: "Privacy first",
    desc: "No tracking scripts, no analytics bloat. We never collect data about you or your visitors.",
    gradient: "from-green-500/10 to-emerald-500/5",
    iconBg: "bg-leaf text-[#06210f]",
  },
  {
    icon: Paintbrush,
    title: "Fully customizable",
    desc: "Every pixel is styled with CSS variables, so it matches your design system out of the box.",
    gradient: "from-orange-500/10 to-yellow-500/5",
    iconBg: "bg-yolk text-yolk-ink",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-28">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-yolk">
            Core features
          </span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-[2.75rem]">
            Everything you need.
            <br />
            Nothing you don&apos;t.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group glass-card shimmer-border flex min-h-[250px] flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon with animation */}
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${f.iconBg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <f.icon size={22} strokeWidth={1.75} />
              </div>

              <div className="mt-auto pt-6">
                <h3 className="font-display text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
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
