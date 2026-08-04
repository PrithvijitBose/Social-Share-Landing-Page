"use client";

import { motion } from "framer-motion";
import { Check, X, ShieldAlert } from "lucide-react";

interface Row {
  feature: string;
  pop: string;
  legacy1: string;
  legacy2: string;
  positive?: boolean;
}

const ROWS: Row[] = [
  { feature: "Developer Setup", pop: "1 import, 1 tag", legacy1: "Script tags & window hooks", legacy2: "Dashboard setup & script injections" },
  { feature: "External Requests", pop: "0", legacy1: "15+", legacy2: "20+" },
  { feature: "User Tracking", pop: "Zero", legacy1: "Heavy cookies & analytics", legacy2: "Heavy fingerprinting" },
  { feature: "Cookie Banner Required", pop: "No", legacy1: "Yes", legacy2: "Yes" },
  { feature: "TypeScript Support", pop: "Full .d.ts + types", legacy1: "None", legacy2: "Partial" },
  { feature: "Bundle Format", pop: "ESM + CJS", legacy1: "CJS only", legacy2: "UMD only" },
  { feature: "Customizable CSS", pop: "100%", legacy1: "Locked iframe", legacy2: "Limited" },
  { feature: "Open Source (MIT)", pop: "Yes", legacy1: "No", legacy2: "No", positive: true },
];

export default function Comparison() {
  return (
    <section id="compare" className="bg-yolk py-24 text-yolk-ink md:py-32 relative overflow-hidden">
      {/* Decorative cyber grid overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="container-page grid grid-cols-1 gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yolk-ink px-3 py-1 font-mono text-xs font-bold text-yolk shadow-md">
            <ShieldAlert size={14} /> NO TRACKING. NO BLOAT.
          </span>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-[3.2rem]">
            No bloat.
            <br />
            No paywalls.
            <br />
            Just clean code.
          </h2>
          <p className="mt-5 max-w-sm text-[16px] font-medium leading-relaxed opacity-90">
            Legacy sharing libraries inject megabytes of tracking scripts into your site, ruining performance. SocialShare keeps your site lightweight and fast.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-black/20 bg-bg text-ink shadow-[0_30px_90px_-30px_rgba(0,0,0,0.7)]"
        >
          {/* Header */}
          <div className="grid grid-cols-4 gap-2 border-b border-white/10 bg-bg-raised p-4 font-mono text-xs font-bold text-ink-dim">
            <span>Feature</span>
            <span className="rounded-xl bg-yolk px-2 py-1.5 text-center font-extrabold text-yolk-ink shadow-[0_0_15px_rgba(204,255,0,0.4)]">
              SocialShare
            </span>
            <span className="text-center self-center">Legacy 1</span>
            <span className="text-center self-center">Legacy 2</span>
          </div>

          {/* Table Rows */}
          {ROWS.map((r, i) => (
            <motion.div
              key={r.feature}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="group grid grid-cols-4 items-center gap-2 border-b border-white/10 px-4 py-3.5 text-xs sm:text-sm last:border-0 transition-colors duration-200 hover:bg-white/5"
            >
              <span className="font-medium text-ink-dim group-hover:text-ink transition-colors">{r.feature}</span>
              <span className="text-center font-extrabold font-mono text-yolk">
                {r.positive ? (
                  <Check size={16} className="mx-auto text-yolk" />
                ) : (
                  r.pop
                )}
              </span>
              <span className="text-center font-mono text-pink/80">
                {r.positive ? (
                  <X size={16} className="mx-auto text-pink/80" />
                ) : (
                  r.legacy1
                )}
              </span>
              <span className="text-center font-mono text-pink/80">
                {r.positive ? (
                  <X size={16} className="mx-auto text-pink/80" />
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
