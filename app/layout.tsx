import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SocialShare ⚡ The Share Button People Actually Click",
  description:
    "Zero-dependency React component for social sharing. 9 platforms, 0.8KB gzipped, dark & light themes, zero tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-bg text-ink selection:bg-yolk selection:text-yolk-ink">
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}

