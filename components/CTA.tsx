"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, BookOpen, Terminal } from "lucide-react";

const LINKS = [
  { icon: Code2, label: "Star on GitHub", href: "https://github.com/PrithvijitBose/social-share-button" },
  // { icon: BookOpen, label: "View documentation", href: "#setup" },
  // { icon: Terminal, label: "Try the console", href: "#console" },
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-line py-24 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-px w-full bg-yolk"
      />
      <div className="container-page grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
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
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-yolk px-6 py-3.5 text-sm font-semibold text-yolk-ink transition hover:brightness-110"
          >
            Get started <ArrowRight size={15} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-3"
        >
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="group flex items-center justify-between rounded-xl border border-line px-5 py-4 transition hover:border-yolk"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-bg-raised-2">
                  <l.icon size={15} />
                </span>
                {l.label}
              </span>
              <ArrowRight
                size={15}
                className="text-ink-faint transition group-hover:translate-x-1 group-hover:text-yolk"
              />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
