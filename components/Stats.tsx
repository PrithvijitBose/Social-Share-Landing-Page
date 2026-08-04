"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
  glow: string;
  colorClass: string;
}

const STATS: Stat[] = [
  { value: 1, suffix: "", label: "React Component", glow: "rgba(204, 255, 0, 0.25)", colorClass: "text-yolk" },
  { value: 9, suffix: "", label: "Share Networks", glow: "rgba(0, 240, 255, 0.25)", colorClass: "text-leaf" },
  { value: 0, suffix: "", label: "Runtime Dependencies", glow: "rgba(192, 132, 252, 0.25)", colorClass: "text-violet" },
  { value: 30, suffix: "s", label: "Setup Time", glow: "rgba(204, 255, 0, 0.25)", colorClass: "text-yolk" },
];

function CountUp({ value, suffix, prefix, colorClass }: Stat) {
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
    <span ref={ref} className={`font-display text-5xl font-extrabold tracking-tight sm:text-6xl ${colorClass}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative border-y border-white/10 bg-bg-raised/70 overflow-hidden">
      <div className="glow-divider" />

      <div className="container-page grid grid-cols-2 md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group relative flex flex-col items-center justify-center gap-2.5 px-4 py-12 text-center transition-colors duration-300 hover:bg-white/[0.03]"
          >
            {/* Glow accent behind number */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full opacity-0 blur-[50px] transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: s.glow }}
            />

            <div className="relative">
              <CountUp {...s} />
            </div>
            <span className="text-[12px] font-mono font-bold uppercase tracking-[0.14em] text-ink-dim transition-colors duration-300 group-hover:text-ink">
              {s.label}
            </span>

            {/* Divider line between grid items */}
            {i < STATS.length - 1 && (
              <div className="absolute right-0 top-1/4 hidden h-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:block" />
            )}
          </motion.div>
        ))}
      </div>

      <div className="glow-divider" />
    </section>
  );
}
