"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Apple, ArrowUpRight, GooglePlay } from "./icons";
import { Tilt, ease } from "./ui";

const cols = [
  { title: "Products", links: ["Global accounts", "International transfers", "Edenfi Cards", "Stablecoins"] },
  { title: "Company", links: ["About", "Careers", "News & Blog", "Contact"] },
  { title: "Legal", links: ["Terms of service", "Privacy Policy"] },
];

function QR() {
  return (
    <Tilt max={7}>
      <div className="relative size-[200px] overflow-hidden rounded-[28px] bg-white p-3">
        <Image src="/qr.svg" alt="QR code to download the Edenfi app" width={400} height={400} className="size-full rounded-[18px]" />
        {/* scanning beam */}
        <div className="scan-line pointer-events-none absolute inset-x-3 h-[3px] rounded-full bg-orange shadow-[0_0_18px_4px_rgba(233,132,56,.65)]" />
        {[
          "left-2 top-2 border-l-[3px] border-t-[3px] rounded-tl-[14px]",
          "right-2 top-2 border-r-[3px] border-t-[3px] rounded-tr-[14px]",
          "bottom-2 left-2 border-b-[3px] border-l-[3px] rounded-bl-[14px]",
          "bottom-2 right-2 border-b-[3px] border-r-[3px] rounded-br-[14px]",
        ].map((c) => (
          <motion.span
            key={c}
            aria-hidden="true"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className={`pointer-events-none absolute size-6 border-orange ${c}`}
          />
        ))}
      </div>
    </Tilt>
  );
}

export default function Footer() {
  // observe the static frame, not the logo that slides inside it
  const markFrame = useRef<HTMLDivElement>(null);
  const markSeen = useInView(markFrame, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <footer id="footer" className="overflow-hidden bg-black px-5 pt-24 text-white md:px-6 md:pt-[110px]">
      <div className="mx-auto max-w-[1250px]">
        <div className="grid gap-14 md:grid-cols-[1.1fr_1.5fr_1.1fr_1fr_auto] md:gap-8">
          <motion.div data-reveal initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}>
            <Image src="/logo-light.svg" alt="Edenfi" width={256} height={53} className="h-[38px] w-auto" />
            <p className="mt-3 text-[15px] text-white/65">United Kingdom</p>
          </motion.div>

          {cols.map((c, ci) => (
            <motion.nav
              key={c.title}
              aria-label={c.title}
              data-reveal initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.1 + ci * 0.1 }}
            >
              <p className="text-[15px] font-bold">{c.title}</p>
              <ul className="mt-4 space-y-0 md:mt-5 md:space-y-4">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-white md:min-h-0">
                      {l}
                      <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}

          <motion.div
            className="flex flex-col items-start md:items-center"
            data-reveal initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.3 }}
          >
            <div className="max-md:hidden">
              <QR />
            </div>
            <div className="flex w-full flex-col gap-3 md:mt-5 md:w-[200px]">
              <a
                href="#top"
                className="flex h-[56px] shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-[#1c1c1c] text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#2a2a2a]"
              >
                <Apple className="size-[18px]" />
                Download on App Store
              </a>
              <a
                href="#top"
                className="flex h-[56px] shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-white text-[14px] font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
              >
                <GooglePlay className="size-[18px]" />
                Download on Google Play
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-7 text-[13px] text-white/50">
          <p>© 2026 Edenfi. All rights reserved.</p>
          <a href="#top" className="group inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-white">
            Back to top
            <ArrowUpRight className="size-3.5 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* oversized wordmark rises out of the bottom edge. The clipping frame stays
          put and the logo inside is what moves, otherwise the animation would
          carry its own observed element off screen and never trigger. */}
      <div ref={markFrame} aria-hidden="true" className="mx-auto mt-6 flex max-w-[1500px] select-none justify-center overflow-hidden pb-2">
        <motion.div
          data-reveal initial={{ y: "104%" }}
          animate={markSeen ? { y: "0%" } : { y: "104%" }}
          transition={{ duration: 1.3, ease }}
          className="w-[92%]"
        >
          <Image
            src="/logo-light.svg"
            alt=""
            width={256}
            height={53}
            className="w-full opacity-[0.13] transition-opacity duration-700 hover:opacity-[0.22]"
          />
        </motion.div>
      </div>
    </footer>
  );
}
