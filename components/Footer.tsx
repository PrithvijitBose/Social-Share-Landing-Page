import { Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-yolk text-yolk-ink">
            <Share2 size={12} strokeWidth={2.5} />
          </span>
          <span className="font-display text-sm font-semibold">SocialShare</span>
        </div>
        <p className="text-xs text-ink-faint">
          Open Sourced by Prithvijit Bose
        </p>
        <div className="hidden sm:inline-block rounded-full border border-line px-5 py-2 text-sm text-white transition hover:border-yolk hover:text-yolk">
          <a href="https://github.com/PrithvijitBose/social-share-button" className="hover:text-ink-dim">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
