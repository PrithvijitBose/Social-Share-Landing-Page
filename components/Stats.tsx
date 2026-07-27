"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
  glow: string;
}

const STATS: Stat[] = [
  { value: 1, suffix: "", label: "component", glow: "rgba(244, 197, 24, 0.15)" },
  { value: 9, suffix: "", label: "share networks", glow: "rgba(47, 191, 110, 0.15)" },
  { value: 0, suffix: "", label: "runtime dependencies", glow: "rgba(244, 197, 24, 0.15)" },
  { value: 30, suffix: "", label: "seconds setup time", glow: "rgba(47, 191, 110, 0.15)" },
];

function CountUp({ value, suffix, prefix }: Stat) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    const decimals = value % 1 !== 0 ? 1 : 0;

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Number((value * eased).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold sm:text-5xl">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative border-y border-line bg-bg-raised overflow-hidden">
      {/* Gradient accent line at top */}
      <div className="glow-divider" />

      <div className="container-page grid grid-cols-2 md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group relative flex flex-col items-center justify-center gap-2 px-4 py-12 text-center transition-colors duration-300 hover:bg-white/[0.02]"
          >
            {/* Glow accent behind number */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full opacity-0 blur-[40px] transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: s.glow }}
            />

            <div className="relative">
              <CountUp {...s} />
            </div>
            <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint transition-colors duration-300 group-hover:text-ink-dim">
              {s.label}
            </span>

            {/* Divider between items */}
            {i < STATS.length - 1 && (
              <div className="absolute right-0 top-1/4 hidden h-1/2 w-px bg-gradient-to-b from-transparent via-line to-transparent md:block" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Gradient accent line at bottom */}
      <div className="glow-divider" />
    </section>
  );
}
