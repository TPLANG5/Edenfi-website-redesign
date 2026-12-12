"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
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
  const last = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setSolid(y > 120);
    const d = y - last.current;
    if (d > 6 && y > 700) setHidden(true);
    else if (d < -6) setHidden(false);
    last.current = y;
  });

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-4 md:top-6"
      data-reveal initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -130 : 0, opacity: 1 }}
      transition={{ duration: 0.9, ease, delay: hidden ? 0 : 0.15 }}
    >
      <nav
        aria-label="Primary"
        className={`pointer-events-auto flex h-[60px] w-full max-w-[912px] items-center rounded-[22px] border pl-6 pr-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 md:h-[67px] md:rounded-[26px] md:pl-8 ${
          solid
            ? "border-white/10 bg-black/65 shadow-[0_18px_50px_-18px_rgba(0,0,0,.55)]"
            : "border-white/35 bg-white/20 shadow-[0_18px_50px_-24px_rgba(0,40,90,.35)]"
        }`}
      >
        <a href="#top" aria-label="Edenfi home" className="flex-none">
          <Image src="/logo-light.svg" alt="Edenfi" width={256} height={53} priority className="h-[26px] w-auto md:h-[30px]" />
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
        <motion.button
          type="button"
          onClick={openApp}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex h-[46px] items-center overflow-hidden rounded-[16px] bg-orange px-6 text-[14px] font-bold text-white md:h-[50px] md:rounded-[18px] md:px-7"
        >
          <span className="relative z-10">Get the app</span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </motion.button>
      </nav>
    </motion.header>
  );
}
