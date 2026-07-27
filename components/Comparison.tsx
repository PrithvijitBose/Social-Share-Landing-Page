"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

interface Row {
  feature: string;
  pop: string;
  legacy1: string;
  legacy2: string;
  positive?: boolean;
}

const ROWS: Row[] = [
  { feature: "Developer Setup", pop: "3 lines of code", legacy1: "Script tags & window hooks", legacy2: "Script injections & dashboard setup" },
  { feature: "External requests", pop: "0", legacy1: "15+", legacy2: "20+" },
  { feature: "User tracking", pop: "None", legacy1: "Heavy", legacy2: "Heavy" },
  { feature: "Cookie banner required", pop: "No", legacy1: "Yes", legacy2: "Yes" },
  { feature: "Customizable CSS", pop: "100%", legacy1: "Limited", legacy2: "Limited" },
  { feature: "Open source", pop: "Yes", legacy1: "No", legacy2: "No", positive: true },
];

export default function Comparison() {
  return (
    <section id="compare" className="bg-yolk py-24 text-yolk-ink md:py-28 relative overflow-hidden">
      {/* Subtle decorative circles */}
      <div aria-hidden className="pointer-events-none absolute -top-20 -right-20 h-[300px] w-[300px] rounded-full bg-white/[0.05] blur-[80px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-20 h-[250px] w-[250px] rounded-full bg-black/[0.05] blur-[80px]" />

      <div className="container-page grid grid-cols-1 gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.16em]">
            Why switch?
          </span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.06] sm:text-[2.75rem]">
            No bloat.
            <br />
            No paywalls.
            <br />
            Just code.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed opacity-80">
            Legacy sharing libraries inject megabytes of tracking code into
            your site, hurting your Core Web Vitals. We don&apos;t.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-black/10 bg-bg text-ink shadow-[0_30px_70px_-35px_rgba(0,0,0,0.6)]"
        >
          {/* Header */}
          <div className="grid grid-cols-4 gap-2 border-b border-line px-5 py-3 text-xs text-ink-faint">
            <span>Feature</span>
            <span className="rounded-lg bg-gradient-to-r from-yolk to-amber-400 px-2 py-1.5 text-center font-semibold text-yolk-ink shadow-[0_0_20px_rgba(244,197,24,0.2)]">
              SocialShare
            </span>
            <span className="text-center">Legacy 1</span>
            <span className="text-center">Legacy 2</span>
          </div>

          {/* Rows with stagger */}
          {ROWS.map((r, i) => (
            <motion.div
              key={r.feature}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="group grid grid-cols-4 items-center gap-2 border-b border-line px-5 py-3.5 text-sm last:border-0 transition-colors duration-200 hover:bg-white/[0.02]"
            >
              <span className="text-ink-dim">{r.feature}</span>
              <span className="text-center font-semibold text-leaf">
                {r.positive ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: i * 0.06 + 0.2 }}
                  >
                    <Check size={15} className="mx-auto" />
                  </motion.span>
                ) : (
                  r.pop
                )}
              </span>
              <span className="text-center text-danger/80">
                {r.positive ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: i * 0.06 + 0.3 }}
                  >
                    <X size={15} className="mx-auto" />
                  </motion.span>
                ) : (
                  r.legacy1
                )}
              </span>
              <span className="text-center text-danger/80">
                {r.positive ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: i * 0.06 + 0.4 }}
                  >
                    <X size={15} className="mx-auto" />
                  </motion.span>
                ) : (
                  r.legacy2
                )}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
