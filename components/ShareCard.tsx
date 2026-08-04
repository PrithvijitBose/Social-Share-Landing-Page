"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, X as XIcon } from "lucide-react";
import { NETWORKS, type NetworkId } from "@/lib/networks";

export type CardTheme = "dark" | "light";
export type CardStyle = "default" | "primary" | "compact" | "icon-only";

interface ShareCardProps {
  url: string;
  title?: string;
  active: NetworkId[];
  theme: CardTheme;
  cardStyle: CardStyle;
  onClose?: () => void;
  className?: string;
}

export default function ShareCard({
  url,
  title = "Share this page",
  active,
  theme,
  cardStyle,
  onClose,
  className = "",
}: ShareCardProps) {
  const [copied, setCopied] = useState(false);

  const networks = NETWORKS.filter((n) => active.includes(n.id));
  const isLight = theme === "light";
  const isCompact = cardStyle === "compact";
  const isIconOnly = cardStyle === "icon-only";
  const shareBtnClass =
    cardStyle === "primary"
      ? "bg-leaf text-[#041019] hover:brightness-110 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]"
      : "bg-yolk text-yolk-ink hover:brightness-110 hover:shadow-[0_0_20px_rgba(204,255,0,0.45)]";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function openNetwork(shareUrl: string) {
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=580,height=520");
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`w-full rounded-2xl border p-5 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)] transition-all duration-300 ${
        isLight
          ? "bg-[#faf8f5] border-[#e2ddcc] text-[#0d0c18]"
          : "glass-card border-white/10 text-ink"
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={`font-display text-lg font-bold leading-none ${
            isLight ? "text-[#0284c7]" : "text-yolk"
          }`}
        >
          {title}
        </p>
        {onClose && (
          <button
            aria-label="Close share card"
            onClick={onClose}
            className={`shrink-0 opacity-60 hover:opacity-100 transition-all duration-200 hover:rotate-90 ${
              isLight ? "text-[#0d0c18]" : "text-ink"
            }`}
          >
            <XIcon size={16} />
          </button>
        )}
      </div>

      {!isCompact && (
        <p
          className={`mt-1 text-[11px] font-mono uppercase tracking-[0.14em] ${
            isLight ? "text-[#0d0c18]/50" : "text-ink-faint"
          }`}
        >
          Choose a network to share this link
        </p>
      )}

      <div
        className={`mt-4 flex flex-wrap gap-3 ${isCompact ? "gap-2.5" : ""}`}
      >
        {networks.length === 0 && (
          <p className={`text-xs ${isLight ? "text-[#0d0c18]/50" : "text-ink-faint"}`}>
            No networks enabled — toggle one in the console.
          </p>
        )}
        {networks.map((n, i) => (
          <motion.button
            key={n.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: i * 0.04 }}
            onClick={() => openNetwork(n.shareUrl(url, title))}
            title={n.label}
            className="group flex flex-col items-center gap-1.5"
          >
            <span
              className={`flex items-center justify-center rounded-xl font-bold transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:shadow-lg group-active:translate-y-0 group-active:shadow-none ${
                isCompact ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm"
              }`}
              style={{ background: n.bg, color: n.fg }}
            >
              {n.letter}
            </span>
            {!isIconOnly && (
              <span
                className={`text-[10px] font-medium transition-colors duration-200 ${
                  isLight ? "text-[#0d0c18]/60" : "text-ink-dim"
                } group-hover:${isLight ? "text-[#0d0c18]" : "text-yolk"}`}
              >
                {n.label}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {!isIconOnly && (
        <div
          className={`mt-5 flex items-center gap-2 rounded-xl border pl-4 pr-1.5 py-1.5 transition-all duration-200 ${
            isLight ? "border-[#e2ddcc] bg-white/80" : "border-line-bright bg-bg-raised/80"
          } focus-within:border-yolk focus-within:shadow-[0_0_15px_rgba(204,255,0,0.2)]`}
        >
          <span
            className={`flex-1 truncate text-xs font-mono ${
              isLight ? "text-[#0d0c18]/70" : "text-ink-dim"
            }`}
          >
            {url.replace(/^https?:\/\//, "")}
          </span>
          <button
            onClick={copyLink}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition-all duration-200 ${shareBtnClass}`}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      )}

      {!isIconOnly && (
        <button
          className={`mt-3 w-full rounded-xl py-2.5 text-sm font-extrabold transition-all duration-200 active:scale-[0.98] ${shareBtnClass}`}
          onClick={() => networks[0] && openNetwork(networks[0].shareUrl(url, title))}
        >
          Share Now
        </button>
      )}
    </motion.div>
  );
}
