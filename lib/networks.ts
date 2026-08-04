export type NetworkId =
  | "whatsapp"
  | "facebook"
  | "x"
  | "linkedin"
  | "telegram"
  | "reddit"
  | "pinterest"
  | "discord"
  | "email";

export interface NetworkDef {
  id: NetworkId;
  label: string;
  letter: string;
  bg: string;
  fg: string;
  shareUrl: (url: string, text: string) => string;
}

export const NETWORKS: NetworkDef[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    letter: "W",
    bg: "#25D366",
    fg: "#0d2b17",
    shareUrl: (url, text) =>
      `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
  },
  {
    id: "facebook",
    label: "Facebook",
    letter: "F",
    bg: "#1877F2",
    fg: "#eaf2ff",
    shareUrl: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: "x",
    label: "Twitter/X",
    letter: "X",
    bg: "#111111",
    fg: "#f6f2e8",
    shareUrl: (url, text) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    letter: "L",
    bg: "#0A66C2",
    fg: "#eaf2ff",
    shareUrl: (url) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  {
    id: "telegram",
    label: "Telegram",
    letter: "T",
    bg: "#29A9EA",
    fg: "#062231",
    shareUrl: (url, text) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  },
  {
    id: "reddit",
    label: "Reddit",
    letter: "R",
    bg: "#FF4500",
    fg: "#2b0900",
    shareUrl: (url, text) =>
      `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
  },
  {
    id: "pinterest",
    label: "Pinterest",
    letter: "P",
    bg: "#E60023",
    fg: "#fff0f0",
    shareUrl: (url, text) =>
      `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`,
  },
  {
    id: "discord",
    label: "Discord",
    letter: "D",
    bg: "#5865F2",
    fg: "#eef0ff",
    shareUrl: (url) =>
      `https://discord.com/channels/@me?url=${encodeURIComponent(url)}`,
  },
  {
    id: "email",
    label: "Email",
    letter: "@",
    bg: "#f6f2e8",
    fg: "#171303",
    shareUrl: (url, text) =>
      `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`,
  },
];

export const DEFAULT_ACTIVE: NetworkId[] = [
  "whatsapp",
  "facebook",
  "x",
  "linkedin",
  "telegram",
  "reddit",
  "pinterest",
  "discord",
  "email",
];
