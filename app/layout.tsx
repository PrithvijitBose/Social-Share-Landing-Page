import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SocialShare — the share button your site actually needs",
  description:
    "A lightweight, zero-dependency social share button library for modern websites. Under 10KB gzipped, 7 networks, 4 framework wrappers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-bg text-ink">
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
