// "use client";

// import { motion } from "framer-motion";
// import { PenLine, ShoppingBag, LayoutGrid, Newspaper } from "lucide-react";
// import type { LucideIcon } from "lucide-react";

// interface UseCase {
//   icon: LucideIcon;
//   tag: string;
//   title: string;
//   desc: string;
//   tone: "leaf" | "yolk" | "ink";
// }

// const CASES: UseCase[] = [
//   {
//     icon: PenLine,
//     tag: "Publishing",
//     title: "Content creators",
//     desc: "Amplify blog posts, articles, and newsletters by letting readers share them in one tap.",
//     tone: "leaf",
//   },
//   {
//     icon: ShoppingBag,
//     tag: "Commerce",
//     title: "E-commerce sites",
//     desc: "Drive more traffic and sales by making every product page instantly shareable.",
//     tone: "yolk",
//   },
//   {
//     icon: LayoutGrid,
//     tag: "Portfolios",
//     title: "Portfolio platforms",
//     desc: "Let clients and recruiters share your work and case studies with their own networks.",
//     tone: "ink",
//   },
//   {
//     icon: Newspaper,
//     tag: "Media",
//     title: "News portals",
//     desc: "Enable rapid distribution of breaking stories across every major platform at once.",
//     tone: "yolk",
//   },
// ];

// const TONE_STYLES: Record<UseCase["tone"], string> = {
//   yolk: "bg-yolk text-yolk-ink",
//   leaf: "bg-leaf text-[#06210f]",
//   ink: "bg-bg-raised-2 text-ink border border-line",
// };

// export default function UseCases() {
//   return (
//     <section className="py-24 md:py-28">
//       <div className="container-page">
//         <div className="max-w-xl">
//           <span className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
//             How it works
//           </span>
//           <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-[2.75rem]">
//             Wherever content
//             <br />
//             gets <span className="italic underline-swipe">shared.</span>
//           </h2>
//         </div>

//         <div className="mt-14 flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible">
//           {CASES.map((c, i) => (
//             <motion.div
//               key={c.title}
//               initial={{ opacity: 0, y: 16 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-10%" }}
//               transition={{ duration: 0.45, delay: i * 0.07 }}
//               className={`flex min-w-[260px] flex-1 flex-col justify-between gap-8 rounded-2xl p-6 ${TONE_STYLES[c.tone]}`}
//             >
//               <div className="flex items-center justify-between">
//                 <c.icon size={22} strokeWidth={1.75} />
//                 <span className="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-60">
//                   {c.tag}
//                 </span>
//               </div>
//               <div>
//                 <h3 className="font-display text-lg font-semibold">{c.title}</h3>
//                 <p
//                   className={`mt-2 text-sm leading-relaxed ${
//                     c.tone === "ink" ? "text-ink-dim" : "opacity-80"
//                   }`}
//                 >
//                   {c.desc}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
