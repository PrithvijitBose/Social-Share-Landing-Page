"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const STATS: Stat[] = [
  { value: 1, suffix: "", label: "component", },
  { value: 9, suffix: "", label: "share networks" },
  { value: 0, suffix: "", label: "runtime dependencies" },
  { value: 30, suffix: "", label: "seconds setup time" },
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
    <section className="border-y border-line bg-bg-raised">
      <div className="container-page grid grid-cols-2 divide-x divide-y divide-line md:grid-cols-4 md:divide-y-0">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="flex flex-col items-center justify-center gap-1 px-4 py-10 text-center"
          >
            <CountUp {...s} />
            <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
