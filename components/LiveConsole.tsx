// "use client";

// import { useMemo, useState } from "react";
// import { motion } from "framer-motion";
// import { Check, Copy, Eye, Code2 } from "lucide-react";
// import ShareCard, { type CardStyle, type CardTheme } from "@/components/ShareCard";
// import { NETWORKS, DEFAULT_ACTIVE, type NetworkId } from "@/lib/networks";

// const STYLE_OPTIONS: CardStyle[] = ["default", "primary", "icon-only"];

// export default function LiveConsole() {
//   const [theme, setTheme] = useState<CardTheme>("dark");
//   const [cardStyle, setCardStyle] = useState<CardStyle>("default");
//   const [active, setActive] = useState<NetworkId[]>(DEFAULT_ACTIVE);
//   const [url, setUrl] = useState("socialshare");
//   const [tab, setTab] = useState<"preview" | "code">("preview");
//   const [copied, setCopied] = useState(false);

//   function toggleNetwork(id: NetworkId) {
//     setActive((prev) =>
//       prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id]
//     );
//   }

//   const code = useMemo(() => {
//     const list = active.map((n) => `"${n}"`).join(", ");
//     return `<SocialShare
//   url="${url}"
//   networks={[${list}]}
//   theme="${theme}"
//   variant="${cardStyle}"
// />`;
//   }, [active, url, theme, cardStyle]);

//   async function copyCode() {
//     try {
//       await navigator.clipboard.writeText(code);
//     } catch {
//       // ignore
//     }
//     setCopied(true);
//     window.setTimeout(() => setCopied(false), 1600);
//   }

//   return (
//     <section id="console" className="py-24 md:py-28">
//       <div className="container-page">
//         <div className="max-w-xl">
//           <span className="text-xs font-semibold uppercase tracking-[0.16em] text-yolk">
//             Interactive console
//           </span>
//           <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-[2.75rem]">
//             Configure it live.
//             <br />
//             See it <span className="italic underline-swipe">instantly.</span>
//           </h2>
//           <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-dim">
//             Toggle theme, style, and networks — the preview and the code
//             block below update in real time. What you see is the actual
//             component prop shape.
//           </p>
//         </div>

//         <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
//           {/* Preview / code pane */}
//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-10%" }}
//             transition={{ duration: 0.5 }}
//             className="flex flex-col rounded-2xl border border-line bg-bg-raised"
//           >
//             <div className="flex items-center justify-between border-b border-line px-5 py-3">
//               <div className="flex gap-5 text-sm">
//                 <button
//                   onClick={() => setTab("preview")}
//                   className={`flex items-center gap-1.5 pb-1 transition ${
//                     tab === "preview"
//                       ? "border-b-2 border-yolk text-ink"
//                       : "text-ink-faint hover:text-ink-dim"
//                   }`}
//                 >
//                   <Eye size={14} /> Preview
//                 </button>
//                 <button
//                   onClick={() => setTab("code")}
//                   className={`flex items-center gap-1.5 pb-1 transition ${
//                     tab === "code"
//                       ? "border-b-2 border-yolk text-ink"
//                       : "text-ink-faint hover:text-ink-dim"
//                   }`}
//                 >
//                   <Code2 size={14} /> Code
//                 </button>
//               </div>
//               <span className="hidden font-mono text-[11px] text-ink-faint sm:inline">
//                 live · no build step
//               </span>
//             </div>

//             <div className="flex flex-1 items-center justify-center p-10 min-h-[380px]">
//               {tab === "preview" ? (
//                 <div className="w-full max-w-sm">
//                   <ShareCard
//                     url={url || "yoursite.com"}
//                     active={active}
//                     theme={theme}
//                     cardStyle={cardStyle}
//                   />
//                 </div>
//               ) : (
//                 <div className="relative w-full">
//                   <button
//                     onClick={copyCode}
//                     className="absolute right-0 -top-2 flex items-center gap-1.5 text-xs text-ink-faint transition hover:text-ink"
//                   >
//                     {copied ? <Check size={13} /> : <Copy size={13} />}
//                     {copied ? "Copied" : "Copy"}
//                   </button>
//                   <pre className="overflow-x-auto pt-6 font-mono text-[13px] leading-relaxed text-ink-dim">
//                     <code>{code}</code>
//                   </pre>
//                 </div>
//               )}
//             </div>
//           </motion.div>

//           {/* Config panel */}
//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-10%" }}
//             transition={{ duration: 0.5, delay: 0.08 }}
//             className="rounded-2xl border border-yolk/60 bg-bg-raised-2 p-5"
//           >
//             <div className="flex items-center gap-2 border-b border-line pb-4">
//               <span className="h-2 w-2 rounded-full bg-yolk" />
//               <p className="text-sm font-semibold">Configuration panel</p>
//             </div>

//             <div className="mt-5">
//               <label className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
//                 URL to share
//               </label>
//               <input
//                 value={url}
//                 onChange={(e) => setUrl(e.target.value)}
//                 className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-yolk"
//                 placeholder="yoursite.com/page"
//               />
//             </div>

//             <div className="mt-6">
//               <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
//                 Theme
//               </p>
//               <div className="mt-2 grid grid-cols-2 gap-2">
//                 {(["light", "dark"] as CardTheme[]).map((t) => (
//                   <button
//                     key={t}
//                     onClick={() => setTheme(t)}
//                     className={`rounded-lg border py-2 text-xs font-medium capitalize transition ${
//                       theme === t
//                         ? "border-yolk bg-yolk text-yolk-ink"
//                         : "border-line text-ink-dim hover:border-ink-faint"
//                     }`}
//                   >
//                     {t}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="mt-6">
//               <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
//                 Button style
//               </p>
//               <div className="mt-2 grid grid-cols-2 gap-2">
//                 {STYLE_OPTIONS.map((s) => (
//                   <button
//                     key={s}
//                     onClick={() => setCardStyle(s)}
//                     className={`rounded-lg border py-2 text-xs font-medium transition ${
//                       cardStyle === s
//                         ? "border-yolk bg-yolk text-yolk-ink"
//                         : "border-line text-ink-dim hover:border-ink-faint"
//                     }`}
//                   >
//                     {s}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="mt-6">
//               <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
//                 Platforms ({active.length}/{NETWORKS.length})
//               </p>
//               <div className="mt-2 space-y-1.5">
//                 {NETWORKS.map((n) => {
//                   const on = active.includes(n.id);
//                   return (
//                     <button
//                       key={n.id}
//                       onClick={() => toggleNetwork(n.id)}
//                       className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 transition hover:bg-bg"
//                     >
//                       <span className="flex items-center gap-2 text-sm">
//                         <span
//                           className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold"
//                           style={{ background: n.bg, color: n.fg }}
//                         >
//                           {n.letter}
//                         </span>
//                         {n.label}
//                       </span>
//                       <span
//                         className={`relative h-5 w-9 rounded-full transition-colors ${
//                           on ? "bg-leaf" : "bg-line"
//                         }`}
//                       >
//                         <span
//                           className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
//                             on ? "translate-x-4" : "translate-x-0.5"
//                           }`}
//                         />
//                       </span>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }
