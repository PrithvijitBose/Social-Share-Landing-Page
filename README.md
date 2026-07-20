# PopShare — landing page

A Next.js (App Router) landing page for **PopShare**, a fictional
lightweight social-share-button library. Built as an inspired-by /
leveled-up take on a reference design, with a fully functional
interactive configurator instead of static screenshots.

## What makes it interactive

- **Live share card in the hero** — real `navigator.clipboard` copy, real
  `window.open` share intents to WhatsApp / Facebook / X / LinkedIn /
  Telegram / Reddit / Email.
- **Live Console** (`#console`) — the centerpiece. Toggle theme, button
  style, and which networks are enabled; the preview card *and* the code
  block both update in real time from the same state. Flip to the "Code"
  tab to copy the exact prop shape.
- **Count-up stats** that animate in on scroll.
- Scroll-reveal motion throughout via `framer-motion`, with
  `prefers-reduced-motion` respected globally.

## Stack

See [`requirements.txt`](./requirements.txt) for the full manifest.
Short version: Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 +
Framer Motion + lucide-react. Zero backend, zero external API calls.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Project structure

```
app/
  layout.tsx        root layout, metadata
  page.tsx           assembles all sections
  globals.css        design tokens (color/font CSS variables)
components/
  Nav.tsx
  Hero.tsx
  Stats.tsx
  Features.tsx
  UseCases.tsx
  CodeSetup.tsx
  LiveConsole.tsx    the interactive configurator (signature piece)
  Comparison.tsx
  CTA.tsx
  Footer.tsx
  ShareCard.tsx      the actual reusable "share button" UI, driven by state
lib/
  networks.ts        network definitions (colors, share-intent URL builders)
```

## Design notes

- Palette: near-black background (`#0d0c09`), egg-yolk yellow (`#f4c518`)
  and leaf green (`#2fbf6e`) as the two accents, warm off-white ink.
- Display type uses a serif system stack (Iowan Old Style / Palatino /
  Georgia) so the build has no external font-fetching dependency — swap in
  a Google Font like Fraunces via `next/font/google` if you're deploying
  somewhere with build-time internet access and want the exact editorial
  look.
- No numbered "01/02/03" markers on the feature or use-case cards — those
  aren't a real sequence, so each card leans on an icon + color instead.
