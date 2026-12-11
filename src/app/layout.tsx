import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Edenfi | One platform. Every way to move money.",
  description:
    "Send and receive money globally, open multi-currency accounts, and manage your digital assets and stablecoins, all from one platform.",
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
