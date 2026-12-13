"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown } from "./icons";
import { ease } from "./ui";
import { useAppDialog } from "./AppDialog";
import Image from "next/image";

const links = [
  { label: "Products", href: "#ecosystem" },
  { label: "Business", href: "#swap" },
  { label: "Company", href: "#footer" },
];

export default function Nav() {
  const { open: openApp } = useAppDialog();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const last = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setSolid(y > 120);
    const d = y - last.current;
    if (d > 6 && y > 700 && !menu) setHidden(true);
    else if (d < -6) setHidden(false);
    last.current = y;
  });

  // Escape closes the menu, and the page behind it stays put while it is open
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [menu]);

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center px-4 md:top-6"
      data-reveal
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -130 : 0, opacity: 1 }}
      transition={{ duration: 0.9, ease, delay: hidden ? 0 : 0.15 }}
    >
      <nav
        aria-label="Primary"
        className={`pointer-events-auto flex h-[68px] w-full max-w-[912px] items-center rounded-[44px] border pl-5 pr-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 md:pl-8 ${
          solid || menu
            ? "border-white/10 bg-black/65 shadow-[0_18px_50px_-18px_rgba(0,0,0,.55)]"
            : "border-white/35 bg-white/20 shadow-[0_18px_50px_-24px_rgba(0,40,90,.35)]"
        }`}
      >
        <a href="#top" aria-label="Edenfi home" className="flex min-h-[44px] flex-none items-center">
          <Image src="/logo-light.svg" alt="Edenfi" width={256} height={53} priority className="h-[24px] w-auto md:h-[30px]" />
        </a>
        <ul className="ml-10 hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="group relative flex items-center gap-1.5 text-[14px] font-semibold text-white/95">
                {l.label}
                <ChevronDown className="size-3.5 transition-transform duration-300 group-hover:rotate-180" />
                <span className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-orange transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex-1" />

        {/* the menu, on phones only */}
        <button
          type="button"
          onClick={() => setMenu((v) => !v)}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="mobile-menu"
          className="mr-1 flex size-11 flex-none items-center justify-center rounded-full text-white md:hidden"
        >
          <span className="relative block h-[14px] w-[22px]" aria-hidden="true">
            <motion.span
              className="absolute left-0 block h-[2px] w-full rounded-full bg-current"
              animate={menu ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease }}
            />
            <motion.span
              className="absolute left-0 top-[6px] block h-[2px] w-full rounded-full bg-current"
              animate={{ opacity: menu ? 0 : 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="absolute left-0 block h-[2px] w-full rounded-full bg-current"
              animate={menu ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }}
              transition={{ duration: 0.3, ease }}
            />
          </span>
        </button>

        <motion.button
          type="button"
          onClick={openApp}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex h-[56px] flex-none items-center overflow-hidden rounded-[44px] bg-orange px-5 text-[14px] font-bold text-white md:px-7"
        >
          <span className="relative z-10">Get the app</span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </motion.button>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease }}
            className="pointer-events-auto mt-2 w-full max-w-[912px] overflow-hidden rounded-[28px] border border-white/10 bg-black/85 p-2 backdrop-blur-xl md:hidden"
          >
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setMenu(false)}
                    className="flex h-[52px] items-center rounded-[20px] px-5 text-[16px] font-semibold text-white/95 transition-colors hover:bg-white/10"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
