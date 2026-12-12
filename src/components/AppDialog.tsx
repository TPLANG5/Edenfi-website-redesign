"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Apple, GooglePlay } from "./icons";
import { ease } from "./ui";

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useAppDialog = () => useContext(Ctx);

function Dialog({ onClose }: { onClose: () => void }) {
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !card.current) return;
      // keep focus inside while the dialog is up
      const items = card.current.querySelectorAll<HTMLElement>("a[href], button");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    card.current?.querySelector<HTMLElement>("button")?.focus();

    // hold the page still underneath, Lenis included
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-5">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
      />
      <motion.div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-dialog-title"
        initial={{ opacity: 0, y: 26, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="relative w-full max-w-[760px] rounded-[32px] bg-white p-7 shadow-[0_50px_120px_-40px_rgba(0,0,0,.55)] md:p-12"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-full text-[#666] transition-colors hover:bg-mist hover:text-ink"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <h2 id="app-dialog-title" className="px-9 text-center text-[28px] font-bold tracking-[-0.03em] md:px-0 md:text-[38px]">
          Get the Edenfi app
        </h2>

        <div className="mt-8 flex flex-col items-center gap-8 md:mt-12 md:flex-row md:gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.12 }}
            className="relative flex-none"
          >
            <Image src="/qr.svg" alt="QR code to download the Edenfi app" width={400} height={400} className="size-[200px] md:size-[260px]" />
            <div className="scan-line pointer-events-none absolute inset-x-0 h-[3px] rounded-full bg-orange/80 shadow-[0_0_16px_3px_rgba(233,132,56,.55)]" />
          </motion.div>

          <div className="w-full text-center md:text-left">
            <p className="text-[18px] leading-[1.6] text-[#333] md:text-[22px]">
              Scan the QR code to download the app or click the download button
            </p>
            <motion.a
              href="#footer"
              onClick={onClose}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group relative mt-8 inline-flex h-[64px] items-center gap-5 overflow-hidden rounded-full bg-orange px-8 text-[16px] font-bold text-white md:mt-10"
            >
              <span className="relative z-10">Download app</span>
              <span className="relative z-10 flex items-center gap-3.5">
                <Apple className="size-[22px] transition-transform duration-300 group-hover:-rotate-12" />
                <span className="h-5 w-px bg-white/55" />
                <GooglePlay className="size-[22px] transition-transform duration-300 group-hover:rotate-12" />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AppDialogProvider({ children }: { children: React.ReactNode }) {
  const [shown, setShown] = useState(false);
  const open = useCallback(() => setShown(true), []);
  const close = useCallback(() => setShown(false), []);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>{shown && <Dialog key="app-dialog" onClose={close} />}</AnimatePresence>
    </Ctx.Provider>
  );
}
