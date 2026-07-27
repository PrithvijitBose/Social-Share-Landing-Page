"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Eye, Code2 } from "lucide-react";
import ShareCard, { type CardStyle, type CardTheme } from "@/components/ShareCard";
import { NETWORKS, DEFAULT_ACTIVE, type NetworkId } from "@/lib/networks";

const STYLE_OPTIONS: CardStyle[] = ["default", "primary", "icon-only"];

export default function LiveConsole() {
  const [theme, setTheme] = useState<CardTheme>("dark");
  const [cardStyle, setCardStyle] = useState<CardStyle>("default");
  const [active, setActive] = useState<NetworkId[]>(DEFAULT_ACTIVE);
  const [url, setUrl] = useState("socialshare");
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  function toggleNetwork(id: NetworkId) {
    setActive((prev) =>
      prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id]
    );
  }

  const code = useMemo(() => {
    const list = active.map((n) => `"${n}"`).join(", ");
    return `<SocialShare
  url="${url}"
  networks={[${list}]}
  theme="${theme}"
  variant="${cardStyle}"
/>`;
  }, [active, url, theme, cardStyle]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section id="console" className="py-24 md:py-28">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-yolk">
            Interactive console
          </span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-[2.75rem]">
            Configure it live.
            <br />
            See it <span className="italic underline-swipe">instantly.</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-dim">
            Toggle theme, style, and networks — the preview and the code
            block below update in real time. What you see is the actual
            component prop shape.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          {/* Preview / code pane */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col rounded-2xl border border-line bg-bg-raised overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <div className="flex gap-1 rounded-lg bg-bg-raised-2 p-1">
                <button
                  onClick={() => setTab("preview")}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-all duration-200 ${
                    tab === "preview"
                      ? "bg-yolk text-yolk-ink font-medium shadow-[0_0_10px_rgba(244,197,24,0.15)]"
                      : "text-ink-faint hover:text-ink-dim"
                  }`}
                >
                  <Eye size={14} /> Preview
                </button>
                <button
                  onClick={() => setTab("code")}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-all duration-200 ${
                    tab === "code"
                      ? "bg-yolk text-yolk-ink font-medium shadow-[0_0_10px_rgba(244,197,24,0.15)]"
                      : "text-ink-faint hover:text-ink-dim"
                  }`}
                >
                  <Code2 size={14} /> Code
                </button>
              </div>
              <span className="hidden font-mono text-[11px] text-ink-faint sm:inline">
                live · no build step
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center p-10 min-h-[380px]">
              {tab === "preview" ? (
                <div className="w-full max-w-sm">
                  <ShareCard
                    url={url || "yoursite.com"}
                    active={active}
                    theme={theme}
                    cardStyle={cardStyle}
                  />
                </div>
              ) : (
                <div className="relative w-full">
                  <button
                    onClick={copyCode}
                    className="absolute right-0 -top-2 flex items-center gap-1.5 text-xs text-ink-faint transition hover:text-ink"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                  <pre className="overflow-x-auto pt-6 font-mono text-[13px] leading-relaxed text-ink-dim">
                    <code>{code}</code>
                  </pre>
                </div>
              )}
            </div>
          </motion.div>

          {/* Config panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card rounded-2xl border-yolk/20 p-5"
          >
            <div className="flex items-center gap-2 border-b border-line pb-4">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yolk opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-yolk" />
              </span>
              <p className="text-sm font-semibold">Configuration panel</p>
            </div>

            {/* URL */}
            <div className="mt-5">
              <label className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                URL to share
              </label>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none transition-all duration-200 focus:border-yolk focus:shadow-[0_0_10px_rgba(244,197,24,0.1)]"
                placeholder="yoursite.com/page"
              />
            </div>

            {/* Theme */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                Theme
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["light", "dark"] as CardTheme[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`rounded-lg border py-2.5 text-xs font-medium capitalize transition-all duration-200 ${
                      theme === t
                        ? "border-yolk bg-yolk text-yolk-ink shadow-[0_0_12px_rgba(244,197,24,0.15)]"
                        : "border-line text-ink-dim hover:border-ink-faint hover:bg-white/[0.02]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Style */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                Button style
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {STYLE_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setCardStyle(s)}
                    className={`rounded-lg border py-2.5 text-xs font-medium transition-all duration-200 ${
                      cardStyle === s
                        ? "border-yolk bg-yolk text-yolk-ink shadow-[0_0_12px_rgba(244,197,24,0.15)]"
                        : "border-line text-ink-dim hover:border-ink-faint hover:bg-white/[0.02]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Networks */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                Platforms ({active.length}/{NETWORKS.length})
              </p>
              <div className="mt-2 space-y-1">
                {NETWORKS.map((n) => {
                  const on = active.includes(n.id);
                  return (
                    <button
                      key={n.id}
                      onClick={() => toggleNetwork(n.id)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-2 transition-colors duration-200 hover:bg-white/[0.03]"
                    >
                      <span className="flex items-center gap-2.5 text-sm">
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold transition-transform duration-200"
                          style={{ background: n.bg, color: n.fg }}
                        >
                          {n.letter}
                        </span>
                        {n.label}
                      </span>
                      <span
                        className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${
                          on ? "bg-leaf shadow-[0_0_8px_rgba(47,191,110,0.3)]" : "bg-line"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                            on ? "translate-x-4" : "translate-x-0.5"
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
