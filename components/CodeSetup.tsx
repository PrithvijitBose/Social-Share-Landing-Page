"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Copy, Terminal, Zap } from "lucide-react";

const CODE_LINES = [
  {
    num: 1,
    spans: [

      { text: "import", cls: "text-leaf font-bold" },
      { text: " { SocialShare } ", cls: "text-ink" },
      { text: "from", cls: "text-leaf font-bold" },

      { text: "import", cls: "text-leaf" },
      { text: " { SocialShare } ", cls: "text-ink-dim" },
      { text: "from", cls: "text-leaf" },
      { text: ' "@prithvijit/sharebutton-react"', cls: "text-yolk" },
      { text: ";", cls: "text-ink-dim" },
    ],
  },
  { num: 2, spans: [] },
  {
    num: 3,
    spans: [

      { text: "export default function", cls: "text-violet font-bold" },
      { text: " Page", cls: "text-yolk font-bold" },
      { text: "export default function", cls: "text-leaf" },
      { text: " Page", cls: "text-ink" },
      { text: "() {", cls: "text-ink-dim" },
    ],
  },
  {
    num: 4,
    spans: [

      { text: "  return", cls: "text-violet font-bold" },
      { text: "  return", cls: "text-leaf" },
      { text: " (", cls: "text-ink-dim" },
    ],
  },
  {
    num: 5,
    spans: [
      { text: "    ", cls: "" },
      { text: "<", cls: "text-ink-dim" },
      { text: "SocialShare", cls: "text-pink font-bold" },
      { text: "    // drop it wherever you need it", cls: "text-ink-faint" },
    ],
  },
  {
    num: 6,
    spans: [
      { text: "      url", cls: "text-leaf font-semibold" },
      {
        text: '="https://mysite.com/article"',
        cls: "text-yolk",
      },
      { text: "    <", cls: "text-ink-dim" },
      { text: "SocialShare", cls: "text-danger" },
    ],
  },
  {
    num: 7,
    spans: [

      { text: "      theme", cls: "text-leaf font-semibold" },
      { text: '="dark"', cls: "text-yolk" },
      { text: "      url", cls: "text-ink-dim" },
      {
        text: '="social-share-landing-page.vercel.app"',
        cls: "text-yolk",
      },
    ],
  },
  {
    num: 8,
    spans: [

      { text: "      buttonStyle", cls: "text-leaf font-semibold" },
      { text: '="default"', cls: "text-yolk" },
      { text: "      platforms", cls: "text-ink-dim" },
      { text: "={", cls: "text-ink-dim" },
      { text: "'twitter'", cls: "text-yolk" },
      { text: ", ", cls: "text-ink-dim" },
      { text: "'linkedin'", cls: "text-yolk" },
      { text: "}", cls: "text-ink-dim" },
    ],
  },
  {
    num: 9,
    spans: [
      { text: "      onShare", cls: "text-leaf font-semibold" },
      { text: "=", cls: "text-ink-dim" },
      { text: "{(platform, url)", cls: "text-ink" },
      { text: " => ", cls: "text-violet font-bold" },
      { text: "console.log(platform)}", cls: "text-ink-dim" },
      { text: "      buttonText", cls: "text-ink-dim" },
      { text: "=", cls: "text-ink-dim" },
      { text: '"Share"', cls: "text-yolk" },
    ],
  },
  {
    num: 10,
    spans: [
      { text: "    ", cls: "" },
      { text: "/>", cls: "text-pink font-bold" },
      { text: "/>", cls: "text-danger" },
    ],
  },
  {
    num: 11,
    spans: [{ text: "  );", cls: "text-ink-dim" }],
  },
  {
    num: 12,
    spans: [{ text: "}", cls: "text-ink-dim" }],
  },
];

const SNIPPET = `import { SocialShare } from "@prithvijit/sharebutton-react";

export default function Page() {
  return (
    <SocialShare
      url="https://mysite.com/article"
      theme="dark"
      buttonStyle="default"
      onShare={(platform, url) => console.log(platform)}
      url="social-share-landing-page.vercel.app"
      platforms = ['twitter','x', 'linkedin']
      buttonText = 'Share'
    />
  );
}`;

const CHECKS = [
  "Zero Dependencies — Runtime CSS auto-injected",
  "Full TypeScript Support — Exported types & .d.ts",
  "Dual Bundle Support — Modern ESM & CommonJS",
  "Native Web Share API Fallback included",
];

const PKG_COMMANDS = {
  npm: "npm install @prithvijit/sharebutton-react",
  yarn: "yarn add @prithvijit/sharebutton-react",
  pnpm: "pnpm add @prithvijit/sharebutton-react",
};

export default function CodeSetup() {
  const [copied, setCopied] = useState(false);
  const [pkgTab, setPkgTab] = useState<"npm" | "yarn" | "pnpm">("npm");
  const codeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(codeRef, { once: true, margin: "-10%" });

  async function copy() {
    try {
      await navigator.clipboard.writeText(SNIPPET);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section id="setup" className="py-24 md:py-32 relative">
      <div className="container-page grid grid-cols-1 gap-14 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
        >
          <span className="brutal-badge">
            <Zap size={14} className="fill-yolk" /> 30-SECOND INTEGRATION
          </span>

          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-[3rem]">
            Import, drop in,
            <br />
            <span className="gradient-text-lime">start sharing.</span>
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink-dim">
            Fully typed, zero-dependency, and built to drop into Next.js, Vite, Remix, or React apps in under 30 seconds.
          </p>

          {/* Package manager tabs */}
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-white/10 bg-bg-raised p-1.5 w-fit">
            {(["npm", "yarn", "pnpm"] as const).map((mgr) => (
              <button
                key={mgr}
                onClick={() => setPkgTab(mgr)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition-all ${
                  pkgTab === mgr
                    ? "bg-yolk text-yolk-ink shadow-[0_0_12px_rgba(204,255,0,0.3)]"
                    : "text-ink-dim hover:text-ink"
                }`}
              >
                {mgr}
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 font-mono text-xs text-leaf bg-white/5 border border-white/10 rounded-xl px-4 py-3 max-w-md">
            <Terminal size={14} className="text-leaf shrink-0" />
            <span className="truncate">{PKG_COMMANDS[pkgTab]}</span>
          </div>

          <ul className="mt-8 space-y-3.5">
            {CHECKS.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="flex items-center gap-3 text-sm font-medium"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-yolk/20 text-yolk border border-yolk/40 shrink-0">
                  <Check size={13} strokeWidth={3} />
                </span>
                {c}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          ref={codeRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-bg-raised shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] transition-all duration-500 hover:border-yolk/40"
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-bg-raised-2/80 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-pink/80" />
              <span className="h-3 w-3 rounded-full bg-yolk/80" />
              <span className="h-3 w-3 rounded-full bg-leaf/80" />
            </div>
            <span className="font-mono text-xs font-bold text-ink-dim">ShareWidget.tsx</span>
            <button
              onClick={copy}
              aria-label="Copy code"
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs font-bold text-ink-dim transition-all hover:border-yolk hover:text-yolk"
            >
              {copied ? <Check size={13} className="text-yolk" /> : <Copy size={13} />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          {/* Code table */}
          <div className="overflow-x-auto p-5 font-mono">
            <table className="w-full text-[13px] leading-relaxed">
              <tbody>
                {CODE_LINES.map((line, lineIdx) => (
                  <motion.tr
                    key={line.num}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.3, delay: lineIdx * 0.04 }}
                  >
                    <td className="code-line-number select-none pr-4 text-right align-top text-ink-faint/60">
                      {line.num}
                    </td>
                    <td className="whitespace-pre">
                      {line.spans.length === 0 ? "\u00A0" : line.spans.map((s, j) => (
                        <span key={j} className={s.cls}>{s.text}</span>
                      ))}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
