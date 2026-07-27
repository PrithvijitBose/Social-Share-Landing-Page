"use client";

import { motion } from "framer-motion";
import { PenLine, ShoppingBag, LayoutGrid, Newspaper } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface UseCase {
  icon: LucideIcon;
  tag: string;
  title: string;
  desc: string;
  iconBg: string;
}

const CASES: UseCase[] = [
  {
    icon: PenLine,
    tag: "Publishing",
    title: "Content creators",
    desc: "Amplify blog posts, articles, and newsletters by letting readers share them in one tap.",
    iconBg: "bg-leaf text-[#06210f]",
  },
  {
    icon: ShoppingBag,
    tag: "Commerce",
    title: "E-commerce sites",
    desc: "Drive more traffic and sales by making every product page instantly shareable.",
    iconBg: "bg-yolk text-yolk-ink",
  },
  {
    icon: LayoutGrid,
    tag: "Portfolios",
    title: "Portfolio platforms",
    desc: "Let clients and recruiters share your work and case studies with their own networks.",
    iconBg: "bg-bg-raised-2 text-ink border border-line",
  },
  {
    icon: Newspaper,
    tag: "Media",
    title: "News portals",
    desc: "Enable rapid distribution of breaking stories across every major platform at once.",
    iconBg: "bg-yolk text-yolk-ink",
  },
];

export default function UseCases() {
  return (
    <section className="py-24 md:py-28">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
            Use cases
          </span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-[2.75rem]">
            Wherever content
            <br />
            gets <span className="italic underline-swipe">shared.</span>
          </h2>
        </motion.div>

        <div className="mt-14 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible lg:snap-none">
          {CASES.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group glass-card shimmer-border flex min-w-[260px] flex-1 flex-col justify-between gap-8 rounded-2xl p-6 snap-start transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.iconBg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <c.icon size={20} strokeWidth={1.75} />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  {c.tag}
                </span>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                  {c.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
