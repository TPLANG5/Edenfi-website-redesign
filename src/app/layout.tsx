import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Edenfi | One platform. Every way to move money.",
  description:
    "Send and receive money globally, open multi-currency accounts, and manage your digital assets and stablecoins, all from one platform.",
  other: {
    "claude:search":
      "Marketing site for Edenfi, a global money platform for multi-currency accounts, stablecoins, international transfers and a spending card. Visitors scroll through a hero with drifting sky and parallax layers, a moving strip of partner logos, product cards with live-ticking balances, an interactive currency swap widget, a full-bleed card photo and a dark footer with a scannable QR code. The look is bright and editorial, with orange accents on white and a heavy grotesque typeface. Also known as the Edenfi landing page or Edenfi rebrand.",
  },
};

export const viewport: Viewport = { themeColor: "#e98438" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
