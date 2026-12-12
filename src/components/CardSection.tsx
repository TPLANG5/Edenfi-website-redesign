"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion, useScroll, useTransform } from "motion/react";
import { FadeUp, Words } from "./ui";

const BALANCES = [
  { code: "USD", note: "Dollar balance" },
  { code: "GBP", note: "Pound balance" },
  { code: "NGN", note: "Naira balance" },
];

/** Shows how Edenfi weighs balances before a tap, one after another. */
function SpendChip() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % BALANCES.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.div
      data-reveal initial={{ opacity: 0, y: 30, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.6 }}
      className="absolute left-[53%] top-[59%] z-10 hidden w-[238px] rounded-2xl border border-white/20 bg-black/45 p-3.5 text-white backdrop-blur-md md:block"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">Spending from</p>
      <LayoutGroup id="spend">
        <div className="mt-2.5 flex gap-1.5">
          {BALANCES.map((b, k) => (
            <span key={b.code} className="relative rounded-full px-3 py-1.5 text-[12px] font-bold">
              {k === i && <motion.span layoutId="spend-pill" className="absolute inset-0 rounded-full bg-orange" transition={{ type: "spring", stiffness: 340, damping: 28 }} />}
              <span className={`relative ${k === i ? "text-white" : "text-white/70"}`}>{b.code}</span>
            </span>
          ))}
        </div>
      </LayoutGroup>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/20">
        <motion.span key={i} data-reveal initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 2.2, ease: "linear" }} className="block h-full origin-left rounded-full bg-orange" />
      </div>
      <p className="mt-2.5 text-[12px] text-white/80">Best rate found: {BALANCES[i].note}</p>
    </motion.div>
  );
}

export default function CardSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [1.14, 1.07, 1.07]);

  return (
    <section ref={ref} className="relative isolate h-[780px] overflow-hidden bg-black w-full md:aspect-[1981/1412] md:h-auto">
      <motion.div style={{ y, scale }} className="absolute left-[44%] top-0 aspect-[1981/1412] h-full min-w-full -translate-x-1/2 md:left-1/2">
        <Image src="/card.webp" alt="A woman in an orange cap lies on a pool table holding an Edenfi card" fill sizes="100vw" className="object-cover" />

        {/* light that travels across the card now and then */}
        <div className="pointer-events-none absolute left-[28.9%] top-[71.6%] h-[16.6%] w-[19.5%] overflow-hidden rounded-[6px]">
          <motion.div
            className="absolute -top-1/2 h-[200%] w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/55 to-transparent mix-blend-soft-light"
            data-reveal initial={{ left: "-60%" }}
            animate={{ left: ["-60%", "130%"] }}
            transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 4.2 }}
          />
        </div>

        <SpendChip />
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-black/60 via-black/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[900px] px-5 pt-28 text-center text-white md:absolute md:inset-x-0 md:top-[10%] md:pt-0">
        <h2 className="text-balance text-[38px] font-bold leading-[1.08] tracking-[-0.035em] md:text-[clamp(38px,3.5vw,52px)]">
          <Words text="Spend the balance you already hold." />
        </h2>
        <FadeUp delay={0.25}>
          <p className="mx-auto mt-5 max-w-[640px] text-[17px] leading-[1.55] text-white/90 md:text-[18px]">
            One card across your currencies. Edenfi picks the cheapest balance to spend from, or you choose it yourself before you tap.
          </p>
        </FadeUp>
        <FadeUp delay={0.35} className="mt-7">
          <a
            href="#footer"
            className="inline-flex h-[64px] items-center rounded-full bg-white px-8 text-[14px] font-bold text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,.5)] transition-transform duration-300 hover:scale-[1.04]"
          >
            Open a free account
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
