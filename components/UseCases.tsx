"use client";

import { motion } from "framer-motion";
import { PenLine, ShoppingBag, LayoutGrid, Newspaper, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface UseCase {
  icon: LucideIcon;
  tag: string;
  title: string;
  desc: string;
  iconBg: string;
  tagColor: string;
}

const CASES: UseCase[] = [
  {
    icon: PenLine,
    tag: "PUBLISHING",
    title: "Content Creators & Blogs",
    desc: "Amplify newsletter issues, posts, and articles by letting readers share in a single tap.",
    iconBg: "bg-yolk text-yolk-ink shadow-[0_0_15px_rgba(204,255,0,0.3)]",
    tagColor: "text-yolk border-yolk/30 bg-yolk/10",
  },
  {
    icon: ShoppingBag,
    tag: "E-COMMERCE",
    title: "Product Showcases",
    desc: "Drive viral traffic and social sales by making every product drop instantly shareable.",
    iconBg: "bg-leaf text-[#041019] shadow-[0_0_15px_rgba(0,240,255,0.3)]",
    tagColor: "text-leaf border-leaf/30 bg-leaf/10",
  },
  {
    icon: LayoutGrid,
    tag: "PORTFOLIOS",
    title: "Designers & Devs",
    desc: "Let clients, recruiters, and peers showcase your projects across their networks.",
    iconBg: "bg-violet text-[#150a28] shadow-[0_0_15px_rgba(192,132,252,0.3)]",
    tagColor: "text-violet border-violet/30 bg-violet/10",
  },
  {
    icon: Newspaper,
    tag: "MEDIA",
    title: "News & Media Hubs",
    desc: "Enable ultra-fast distribution of breaking stories across all major social networks simultaneously.",
    iconBg: "bg-pink text-[#280512] shadow-[0_0_15px_rgba(255,42,109,0.3)]",
    tagColor: "text-pink border-pink/30 bg-pink/10",
  },
];

export default function UseCases() {
  return (
    <section className="py-24 md:py-28 relative overflow-hidden">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <span className="brutal-badge">
            <Sparkles size={14} className="fill-leaf text-leaf" /> BUILT FOR ALL WEB APPS
          </span>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-[3rem]">
            Wherever viral content
            <br />
            gets <span className="gradient-text-lime underline-swipe">shared.</span>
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
              className="group glass-card shimmer-border flex min-w-[260px] flex-1 flex-col justify-between gap-8 rounded-2xl p-6 snap-start transition-all duration-300 hover:-translate-y-2 hover:border-yolk/40"
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl font-bold ${c.iconBg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                  <c.icon size={21} strokeWidth={2} />
                </div>
                <span className={`text-[10px] font-mono font-extrabold tracking-widest px-2.5 py-1 rounded-md border ${c.tagColor}`}>
                  {c.tag}
                </span>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-yolk transition-colors">{c.title}</h3>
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
