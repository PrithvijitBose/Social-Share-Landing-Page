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
    <section id="compare" className="bg-yolk py-24 text-yolk-ink md:py-28">
      <div className="container-page grid grid-cols-1 gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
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
          <div className="grid grid-cols-4 gap-2 border-b border-line px-5 py-3 text-xs text-ink-faint">
            <span>Feature</span>
            <span className="rounded bg-yolk px-2 py-1 text-center font-semibold text-yolk-ink">
              SocialShare
            </span>
            <span className="text-center">Legacy 1</span>
            <span className="text-center">Legacy 2</span>
          </div>
          {ROWS.map((r) => (
            <div
              key={r.feature}
              className="grid grid-cols-4 items-center gap-2 border-b border-line px-5 py-3 text-sm last:border-0"
            >
              <span className="text-ink-dim">{r.feature}</span>
              <span className="text-center font-semibold text-leaf">
                {r.positive ? (
                  <Check size={15} className="mx-auto" />
                ) : (
                  r.pop
                )}
              </span>
              <span className="text-center text-danger/80">
                {r.positive ? <X size={15} className="mx-auto" /> : r.legacy1}
              </span>
              <span className="text-center text-danger/80">
                {r.positive ? <X size={15} className="mx-auto" /> : r.legacy2}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
