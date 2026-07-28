"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Copy } from "lucide-react";

const CODE_LINES = [
  {
    num: 1,
    spans: [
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
      { text: "export default function", cls: "text-leaf" },
      { text: " Page", cls: "text-ink" },
      { text: "() {", cls: "text-ink-dim" },
    ],
  },
  {
    num: 4,
    spans: [
      { text: "  return", cls: "text-leaf" },
      { text: " (", cls: "text-ink-dim" },
    ],
  },
  {
    num: 5,
    spans: [
      { text: "    // drop it wherever you need it", cls: "text-ink-faint" },
    ],
  },
  {
    num: 6,
    spans: [
      { text: "    <", cls: "text-ink-dim" },
      { text: "SocialShare", cls: "text-danger" },
    ],
  },
  {
    num: 7,
    spans: [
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
      { text: "      buttonText", cls: "text-ink-dim" },
      { text: "=", cls: "text-ink-dim" },
      { text: '"Share"', cls: "text-yolk" },
    ],
  },
  {
    num: 10,
    spans: [
      { text: "    ", cls: "" },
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
    // drop it wherever you need it
    <SocialShare
      url="social-share-landing-page.vercel.app"
      platforms = ['twitter','x', 'linkedin']
      buttonText = 'Share'
    />
  );
}`;

const CHECKS = [
  "Zero Dependency",
  "Written in TypeScript",
  "Fully Customizable",
];

export default function CodeSetup() {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(codeRef, { once: true, margin: "-10%" });

  async function copy() {
    try {
      await navigator.clipboard.writeText(SNIPPET);
    } catch {
      // ignore — clipboard access can fail silently in some contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section id="setup" className="py-24 md:py-28">
      <div className="container-page grid grid-cols-1 gap-14 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs text-leaf">
            ~ npm install @prithvijit/sharebutton-react
          </p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.06] sm:text-[2.75rem]">
            30-second setup.
            <br />
            Any framework.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-dim">
           Fully typed, zero-dependency, and built to drop into your UI in seconds — no boilerplate or extra config required.
          </p>

          <ul className="mt-7 space-y-3">
            {CHECKS.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="flex items-center gap-3 text-sm"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded bg-leaf text-[#06210f]">
                  <Check size={12} strokeWidth={3} />
                </span>
                {c}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          ref={codeRef}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group overflow-hidden rounded-2xl border border-line bg-bg-raised shadow-[0_30px_70px_-35px_rgba(0,0,0,0.7)] transition-all duration-500 hover:border-line/80 hover:shadow-[0_30px_70px_-25px_rgba(244,197,24,0.08)]"
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-danger/70 transition-colors hover:bg-danger" />
              <span className="h-2.5 w-2.5 rounded-full bg-yolk/70 transition-colors hover:bg-yolk" />
              <span className="h-2.5 w-2.5 rounded-full bg-leaf/70 transition-colors hover:bg-leaf" />
            </div>
            <span className="font-mono text-xs text-ink-faint">page.tsx</span>
            <button
              onClick={copy}
              aria-label="Copy code"
              className="flex items-center gap-1.5 text-xs text-ink-faint transition-colors hover:text-ink"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          {/* Code with line numbers */}
          <div className="overflow-x-auto p-5">
            <table className="w-full font-mono text-[13px] leading-relaxed">
              <tbody>
                {CODE_LINES.map((line, lineIdx) => (
                  <motion.tr
                    key={line.num}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.3, delay: lineIdx * 0.04 }}
                  >
                    <td className="code-line-number select-none pr-4 text-right align-top">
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
