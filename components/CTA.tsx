"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, BookOpen, Terminal } from "lucide-react";

const LINKS = [
  { icon: Code2, label: "Star on GitHub", desc: "View source, open issues, contribute", href: "https://github.com/PrithvijitBose/social-share-button" },
  { icon: BookOpen, label: "View documentation", desc: "API reference and examples", href: "#setup" },
  { icon: Terminal, label: "Try the console", desc: "Configure it live, see it instantly", href: "#console" },
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-line py-24 md:py-28">
      {/* Gradient mesh background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 gradient-mesh-cta" />

      {/* Glow line at top */}
      <div className="glow-divider" />

      <div className="container-page relative grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-4xl font-medium leading-[1.05] sm:text-[3rem]">
            Start <span className="text-yolk">sharing.</span>
            <br />
            Right <span className="italic text-leaf">now.</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-dim">
            One script tag, one component call. No account, no API key,
            no build step — your users will be sharing in under 30 seconds.
          </p>
          <a
            href="#setup"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-yolk px-6 py-3.5 text-sm font-semibold text-yolk-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_30px_rgba(244,197,24,0.3)] hover:scale-[1.02] active:scale-[0.98] animate-pulse-glow"
          >
            Get started
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-3"
        >
          {LINKS.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group glass-card flex items-center justify-between rounded-xl px-5 py-4 transition-all duration-300 hover:border-yolk/30"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-bg-raised-2 border border-line/50 transition-all duration-300 group-hover:bg-yolk group-hover:text-yolk-ink group-hover:border-yolk/50 group-hover:shadow-[0_0_15px_rgba(244,197,24,0.15)]">
                  <l.icon size={15} />
                </span>
                <span>
                  <span className="block text-sm font-medium">{l.label}</span>
                  <span className="block text-xs text-ink-faint">{l.desc}</span>
                </span>
              </span>
              <ArrowRight
                size={15}
                className="text-ink-faint transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-yolk"
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
