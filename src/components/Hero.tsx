"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Apple, Bell, GooglePlay } from "./icons";
import { Words, ease } from "./ui";
import { useAppDialog } from "./AppDialog";

type Note = { title: string; body: string };

function NotifChip({
  notes,
  className,
  delay,
  bob,
  from,
  every,
}: {
  notes: Note[];
  className: string;
  delay: number;
  bob: number;
  from: "left" | "right";
  every: number;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % notes.length), every);
    return () => clearInterval(t);
  }, [notes.length, every]);
  const n = notes[i];

  return (
    <motion.div
      className={`absolute z-20 ${className}`}
      data-reveal initial={{ opacity: 0, y: 36, x: from === "left" ? -40 : 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 17, delay }}
    >
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: bob }}
        className="flex min-h-[78px] w-[min(340px,82vw)] items-center gap-3.5 rounded-[18px] border border-white/35 bg-white/25 p-3.5 pr-5 text-white shadow-[0_24px_50px_-26px_rgba(0,50,100,.55)] backdrop-blur-md md:min-h-[88px] md:w-[min(357px,25vw)] md:min-w-[300px] md:gap-4 md:p-4"
      >
        <span className="relative flex size-11 flex-none items-center justify-center rounded-full bg-[#119a2e] md:size-12">
          <span className="ping-soft absolute inset-0 rounded-full bg-[#119a2e]" />
          <Bell className="wiggle relative size-5 text-white md:size-[22px]" />
          <span className="absolute right-[7px] top-[7px] size-2.5 rounded-full border border-white/70 bg-[#ff4d4f]" />
        </span>
        <span className="relative block min-w-0 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={i}
              className="block"
              data-reveal initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease }}
            >
              <span className="block text-[16px] font-bold leading-tight md:text-[18px]">{n.title}</span>
              <span className="mt-1 block text-[12px] leading-snug text-white/90 md:text-[12.5px]">{n.body}</span>
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { open: openApp } = useAppDialog();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const cloudAY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const cloudBY = useTransform(scrollYProgress, [0, 1], ["0%", "52%"]);
  const peopleY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate h-[880px] w-full overflow-hidden bg-[#3f86c1] md:aspect-[1981/1290] md:h-auto"
    >
      {/* sky */}
      <motion.div style={{ y: skyY }} className="absolute inset-x-0 -top-[2%] h-[114%]">
        <motion.div
          className="absolute inset-0"
          data-reveal initial={{ scale: 1.16 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3.2, ease }}
        >
          <Image src="/sky.webp" alt="" fill priority sizes="100vw" className="object-cover object-bottom" />
        </motion.div>
      </motion.div>

      {/* 30% black over the sky, for the calmer tone in the design */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/30" />

      {/* drifting clouds */}
      <motion.div aria-hidden="true" style={{ y: cloudAY }} className="pointer-events-none absolute inset-x-0 top-[1%] h-[525px] opacity-40">
        <div className="cloud-a h-full w-full" style={{ backgroundImage: "url(/clouds-a.webp)" }} />
      </motion.div>
      <motion.div aria-hidden="true" style={{ y: cloudBY }} className="pointer-events-none absolute inset-x-0 top-[24%] h-[375px] opacity-30">
        <div className="cloud-b h-full w-full" style={{ backgroundImage: "url(/clouds-b.webp)" }} />
      </motion.div>

      {/* headline */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center px-5 pt-32 text-center text-white md:absolute md:inset-x-0 md:top-[19%] md:pt-0"
      >
        <h1 className="text-balance text-[44px] font-bold leading-[1.1] tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(10,60,120,.22)] md:text-[clamp(44px,4.5vw,72px)]">
          <Words text="One platform. Every way to | move money." delay={0.35} immediate />
        </h1>
        <motion.p
          className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-white/95 [text-shadow:0_1px_18px_rgba(10,60,120,.25)] md:mt-7 md:text-[clamp(16px,1.25vw,19px)]"
          data-reveal initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease, delay: 1 }}
        >
          Send and receive money globally, open multi-currency accounts, and manage your digital assets and stablecoins, all from one platform.
        </motion.p>
        <motion.button
          type="button"
          onClick={openApp}
          className="breathe-ring group relative mt-8 inline-flex h-[64px] items-center gap-5 overflow-hidden rounded-full bg-orange px-9 text-[16px] font-bold text-white md:mt-10 md:h-[clamp(60px,5.2vw,76px)] md:gap-6 md:px-11"
          data-reveal initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 15, delay: 1.25 }}
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
        >
          <span className="relative z-10">Download app</span>
          <span className="relative z-10 flex items-center gap-3.5">
            <Apple className="size-[22px] transition-transform duration-300 group-hover:-rotate-12" />
            <span className="h-5 w-px bg-white/55" />
            <GooglePlay className="size-[22px] transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </motion.button>
      </motion.div>

      {/* people */}
      <motion.div style={{ y: peopleY }} className="absolute left-1/2 top-[46%] z-10 w-[150%] -translate-x-1/2 md:left-[23.6%] md:top-[56.66%] md:w-[52.62%] md:translate-x-0">
        <motion.div
          data-reveal initial={{ y: "18%", opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease, delay: 0.55 }}
        >
          <motion.div
            animate={{ scale: [1, 1.014, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
            style={{ transformOrigin: "50% 100%" }}
          >
            <Image src="/people.webp" alt="Two friends smiling at a phone together" width={2000} height={1429} priority className="h-auto w-full" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* live notifications */}
      <NotifChip
        from="left"
        delay={1.7}
        bob={0}
        every={5200}
        className="left-4 right-4 top-[57%] md:right-auto md:left-[5.65%] md:top-[59.5%]"
        notes={[
          { title: "Withdrawal successful", body: "Your ₦100,000 withdrawal to your bank account was successful" },
          { title: "Payment received", body: "You received $2,400.00 in your USD account" },
          { title: "Card payment", body: "₦12,500 was paid from your NGN balance" },
        ]}
      />
      <NotifChip
        from="right"
        delay={2.0}
        bob={1.4}
        every={6100}
        className="max-md:hidden md:right-[3.2%] md:top-[70.4%]"
        notes={[
          { title: "Transaction complete", body: "Your $500 USDT transfer was successful" },
          { title: "Swap complete", body: "500 USDT was converted to ₦775,000.00" },
          { title: "Transfer sent", body: "£300 was sent to your NGN account" },
        ]}
      />
    </section>
  );
}
