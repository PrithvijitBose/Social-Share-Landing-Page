"use client";

import { motion } from "framer-motion";
import { Package, Globe, Palette, FileCode2, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  badge: string;
  title: string;
  desc: string;
  accentBg: string;
  accentText: string;
  borderGlow: string;
}

const FEATURES: Feature[] = [
  {
    icon: Package,
    badge: "0-DEPENDENCY",
    title: "Zero Dependencies",
    desc: "No heavy external CSS, no third-party icon libraries. Runtime CSS auto-injected cleanly — under 0.8KB gzipped.",
    accentBg: "bg-yolk text-yolk-ink shadow-[0_0_20px_rgba(204,255,0,0.4)]",
    accentText: "text-yolk",
    borderGlow: "group-hover:border-yolk/50",
  },
  {
    icon: Globe,
    badge: "9 NETWORKS",
    title: "9 Platforms + Web Share",
    desc: "WhatsApp, Facebook, X, LinkedIn, Telegram, Reddit, Pinterest, Discord, Email — plus mobile-native share sheet.",
    accentBg: "bg-leaf text-[#041019] shadow-[0_0_20px_rgba(0,240,255,0.4)]",
    accentText: "text-leaf",
    borderGlow: "group-hover:border-leaf/50",
  },
  {
    icon: Palette,
    badge: "THEME ENGINE",
    title: "Dark & Light Themes",
    desc: "Switch between dark obsidian and bright modes, 4 button presets, custom accent colors, and 3 modal positions.",
    accentBg: "bg-violet text-[#150a28] shadow-[0_0_20px_rgba(192,132,252,0.4)]",
    accentText: "text-violet",
    borderGlow: "group-hover:border-violet/50",
  },
  {
    icon: FileCode2,
    badge: "TS STRICT",
    title: "Fully Typed TypeScript",
    desc: "First-class exported types, forwardRef support, event callbacks (onShare, onCopy), and full ARIA accessibility.",
    accentBg: "bg-pink text-[#280512] shadow-[0_0_20px_rgba(255,42,109,0.4)]",
    accentText: "text-pink",
    borderGlow: "group-hover:border-pink/50",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <span className="brutal-badge">
            <Zap size={14} className="fill-yolk" /> WHAT'S NEW IN V1.1
          </span>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-[3rem]">
            Everything you need.
            <br />
            <span className="gradient-text-lime">Zero bloat bragging.</span>
          </h2>
          <p className="mt-4 text-ink-dim text-[16px] leading-relaxed">
            Engineered from scratch for hyper-fast load speeds, zero tracking scripts, and effortless developer experience.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`group glass-card shimmer-border flex min-h-[270px] flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] ${f.borderGlow}`}
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl font-bold ${f.accentBg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                  <f.icon size={22} strokeWidth={2.2} />
                </div>
                <span className={`text-[10px] font-mono font-extrabold tracking-widest ${f.accentText} bg-white/5 border border-white/10 px-2.5 py-1 rounded-full`}>
                  {f.badge}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-display text-xl font-bold text-ink group-hover:text-yolk transition-colors duration-200">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-dim">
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
