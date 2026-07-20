"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

const SNIPPET = `import { SocialShare } from "socialshare";

export default function Page() {
  return (
    // drop it wherever you need it
    <SocialShare
      url={window.location.href}
      networks={["whatsapp", "x", "linkedin"]}
      theme="dark"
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
           Fully typed, zero-dependency, and built to drop into your UI in seconds — no boilerplate or extra config required..
          </p>

          <ul className="mt-7 space-y-3">
            {CHECKS.map((c) => (
              <li key={c} className="flex items-center gap-3 text-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-leaf text-[#06210f]">
                  <Check size={12} strokeWidth={3} />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-line bg-bg-raised shadow-[0_30px_70px_-35px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yolk/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-leaf/70" />
            </div>
            <span className="font-mono text-xs text-ink-faint">page.tsx</span>
            <button
              onClick={copy}
              aria-label="Copy code"
              className="flex items-center gap-1.5 text-xs text-ink-faint transition hover:text-ink"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-ink-dim">
            <code>
              <span className="text-leaf">import</span>{" "}
              {"{ SocialShare }"} <span className="text-leaf">from</span>{" "}
              <span className="text-yolk">&quot;@prithvijit/sharebutton-react&quot;</span>;
              {"\n\n"}
              <span className="text-leaf">export default function</span>{" "}
              <span className="text-ink">Page</span>() {"{"}
              {"\n  "}
              <span className="text-leaf">return</span> ({"\n    "}
              <span className="text-ink-faint">
                {"// drop it wherever you need it"}
              </span>
              {"\n    "}
              <span className="text-danger">&lt;SocialShare</span>
              {"\n      "}url={"{"}window.location.href{"}"}
              {"\n      "}networks={"{"}[
              <span className="text-yolk">&quot;whatsapp&quot;</span>,{" "}
              <span className="text-yolk">&quot;x&quot;</span>,{" "}
              <span className="text-yolk">&quot;linkedin&quot;</span>]{"}"}
              {"\n      "}theme=<span className="text-yolk">&quot;dark&quot;</span>
              {"\n    "}
              <span className="text-danger">/&gt;</span>
              {"\n  "});
              {"\n"}
              {"}"}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
