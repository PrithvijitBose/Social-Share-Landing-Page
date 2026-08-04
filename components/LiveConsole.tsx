"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Eye, Code2, Sliders } from "lucide-react";
import ShareCard, { type CardStyle, type CardTheme } from "@/components/ShareCard";
import { NETWORKS, DEFAULT_ACTIVE, type NetworkId } from "@/lib/networks";

const STYLE_OPTIONS: CardStyle[] = ["default", "primary", "compact", "icon-only"];
const POSITION_OPTIONS = ["center", "top", "bottom"] as const;

export default function LiveConsole() {
  const [theme, setTheme] = useState<CardTheme>("dark");
  const [cardStyle, setCardStyle] = useState<CardStyle>("default");
  const [active, setActive] = useState<NetworkId[]>(DEFAULT_ACTIVE);
  const [url, setUrl] = useState("socialshare");
  const [modalPosition, setModalPosition] = useState<"center" | "top" | "bottom">("center");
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
  platforms={[${list}]}
  theme="${theme}"
  buttonStyle="${cardStyle}"
  modalPosition="${modalPosition}"
/>`;
  }, [active, url, theme, cardStyle, modalPosition]);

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
    <section id="console" className="py-24 md:py-32 relative">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <span className="brutal-badge">
            <Sliders size={14} className="fill-yolk" /> INTERACTIVE PLAYGROUND
          </span>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-[3rem]">
            Configure live.
            <br />
            <span className="gradient-text-lime">See code instantly.</span>
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink-dim">
            Toggle theme, style, platforms, and URL. Watch the live preview and dynamic JSX code update in real time.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          {/* Preview / code pane */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-bg-raised overflow-hidden shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-bg-raised-2/80 px-5 py-3.5">
              <div className="flex gap-1.5 rounded-xl bg-white/5 p-1 border border-white/10">
                <button
                  onClick={() => setTab("preview")}
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-mono font-bold transition-all duration-200 ${
                    tab === "preview"
                      ? "bg-yolk text-yolk-ink shadow-[0_0_15px_rgba(204,255,0,0.4)]"
                      : "text-ink-dim hover:text-ink"
                  }`}
                >
                  <Eye size={14} /> Preview
                </button>
                <button
                  onClick={() => setTab("code")}
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-mono font-bold transition-all duration-200 ${
                    tab === "code"
                      ? "bg-yolk text-yolk-ink shadow-[0_0_15px_rgba(204,255,0,0.4)]"
                      : "text-ink-dim hover:text-ink"
                  }`}
                >
                  <Code2 size={14} /> Code Snippet
                </button>
              </div>
              <span className="hidden font-mono text-[11px] font-bold text-leaf bg-leaf/10 border border-leaf/30 px-2.5 py-1 rounded-full sm:inline">
                ● LIVE PROP SHAPE
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center p-8 min-h-[400px]">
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
                    className="absolute right-0 -top-2 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs font-bold text-ink-dim transition hover:border-yolk hover:text-yolk"
                  >
                    {copied ? <Check size={13} className="text-yolk" /> : <Copy size={13} />}
                    {copied ? "Copied!" : "Copy Snippet"}
                  </button>
                  <pre className="overflow-x-auto pt-8 font-mono text-[13px] leading-relaxed text-yolk/90 bg-bg/80 p-5 rounded-xl border border-white/10">
                    <code>{code}</code>
                  </pre>
                </div>
              )}
            </div>
          </motion.div>

          {/* Config panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card rounded-2xl border-white/10 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yolk opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yolk" />
              </span>
              <p className="text-sm font-mono font-bold uppercase tracking-wider text-yolk">Config Panel</p>
            </div>

            {/* URL */}
            <div className="mt-5">
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink-dim">
                Target URL
              </label>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-bg px-3.5 py-2.5 font-mono text-xs text-ink outline-none transition-all duration-200 focus:border-yolk focus:shadow-[0_0_15px_rgba(204,255,0,0.2)]"
                placeholder="yoursite.com/page"
              />
            </div>

            {/* Theme */}
            <div className="mt-5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink-dim">
                Card Theme
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["dark", "light"] as CardTheme[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`rounded-xl border py-2.5 font-mono text-xs font-bold capitalize transition-all duration-200 ${
                      theme === t
                        ? "border-yolk bg-yolk text-yolk-ink shadow-[0_0_15px_rgba(204,255,0,0.3)]"
                        : "border-white/10 text-ink-dim hover:border-white/20 hover:bg-white/5"
                    }`}
                  >
                    {t} Mode
                  </button>
                ))}
              </div>
            </div>

            {/* Style */}
            <div className="mt-5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink-dim">
                Button Preset Style
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {STYLE_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setCardStyle(s)}
                    className={`rounded-xl border py-2 font-mono text-xs font-bold capitalize transition-all duration-200 ${
                      cardStyle === s
                        ? "border-yolk bg-yolk text-yolk-ink shadow-[0_0_15px_rgba(204,255,0,0.3)]"
                        : "border-white/10 text-ink-dim hover:border-white/20 hover:bg-white/5"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

          

            {/* Networks */}
            <div className="mt-5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink-dim">
                Active Platforms ({active.length}/{NETWORKS.length})
              </p>
              <div className="mt-2 space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                {NETWORKS.map((n) => {
                  const on = active.includes(n.id);
                  return (
                    <button
                      key={n.id}
                      onClick={() => toggleNetwork(n.id)}
                      className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 transition-colors duration-200 hover:bg-white/5"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-semibold">
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-bold shadow-sm"
                          style={{ background: n.bg, color: n.fg }}
                        >
                          {n.letter}
                        </span>
                        {n.label}
                      </span>
                      <span
                        className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${
                          on ? "bg-yolk shadow-[0_0_10px_rgba(204,255,0,0.4)]" : "bg-white/10"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full bg-yolk-ink shadow-sm transition-transform duration-300 ${
                            on ? "translate-x-4 bg-yolk-ink" : "translate-x-0.5 bg-white/40"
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
