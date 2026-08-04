"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, BookOpen, Terminal, Zap } from "lucide-react";

const LINKS = [
  { icon: Code2, label: "Star on GitHub", desc: "View source code, open issues, contribute", href: "https://github.com/PrithvijitBose/social-share-button" },
  { icon: BookOpen, label: "View Quickstart Guide", desc: "API reference, props, and code examples", href: "#setup" },
  { icon: Terminal, label: "Try the Live Console", desc: "Configure options live, see real-time JSX", href: "#console" },
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 py-24 md:py-32">
      {/* Gradient mesh background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 gradient-mesh-cta" />

      {/* Glow divider */}
      <div className="glow-divider" />

      <div className="container-page relative grid grid-cols-1 gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
        >
          <span className="brutal-badge mb-4">
            <Zap size={14} className="fill-yolk" /> READY FOR PRODUCTION
          </span>

          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-[3.4rem]">
            Start <span className="gradient-text-lime">sharing.</span>
            <br />
            Right <span className="text-leaf">now.</span>
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-ink-dim">
            One import, one component. Zero tracking, zero external CSS, zero dependencies — get your visitors sharing in under 30 seconds.
          </p>
          <a
            href="#setup"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-yolk px-7 py-4 text-sm font-extrabold text-yolk-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_35px_rgba(204,255,0,0.5)] hover:scale-[1.03] active:scale-[0.98] animate-pulse-glow"
          >
            Get Started Free
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-3.5"
        >
          {LINKS.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group glass-card flex items-center justify-between rounded-2xl px-6 py-4.5 transition-all duration-300 hover:border-yolk/50 hover:shadow-[0_0_25px_rgba(204,255,0,0.15)]"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 transition-all duration-300 group-hover:bg-yolk group-hover:text-yolk-ink group-hover:border-yolk group-hover:shadow-[0_0_15px_rgba(204,255,0,0.3)]">
                  <l.icon size={18} />
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink group-hover:text-yolk transition-colors">{l.label}</span>
                  <span className="block text-xs font-mono text-ink-dim">{l.desc}</span>
                </span>
              </span>
              <ArrowRight
                size={16}
                className="text-ink-dim transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-yolk"
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
