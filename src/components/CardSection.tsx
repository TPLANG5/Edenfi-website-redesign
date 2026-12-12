"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { FadeUp, Words, ease } from "./ui";

/** Four taps in four places, each one showing which balance the card reached for. */
const TAPS = [
  {
    caption: "In Lagos, it spends your Naira.",
    place: "Lunch, Lagos",
    amount: "₦12,400",
    code: "NGN",
    from: "Naira balance",
    note: "Local currency held, no conversion",
    tint: "#1b8e3a",
  },
  {
    caption: "In London, your Pounds.",
    place: "Coffee, Shoreditch",
    amount: "£4.20",
    code: "GBP",
    from: "Pound balance",
    note: "Local currency held, no conversion",
    tint: "#d6338a",
  },
  {
    caption: "Online in dollars, your USD.",
    place: "Subscription, online",
    amount: "$18.00",
    code: "USD",
    from: "Dollar balance",
    note: "Billed in dollars, paid in dollars",
    tint: "#e98438",
  },
  {
    caption: "No Euros? It converts from USDT first.",
    place: "Dinner, Lisbon",
    amount: "€36.50",
    code: "EUR",
    from: "USDT, converted",
    note: "Rate shown before you tap, no markup",
    tint: "#0e9bbd",
  },
] as const;

const CODES = ["NGN", "GBP", "USD", "EUR"] as const;

export default function CardSection() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  // the section is tall and its inner frame is pinned, so scrolling through it
  // steps the story rather than just moving the picture
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(TAPS.length - 1, Math.max(0, Math.floor(v * TAPS.length * 1.02)));
    setStep(i);
  });

  const { scrollYProgress: through } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(through, [0, 1], ["-3%", "3%"]);
  const scale = useTransform(through, [0, 0.4, 1], [1.12, 1.05, 1.05]);

  const tap = TAPS[step];

  return (
    <section ref={ref} className="relative h-[300vh] bg-black md:h-[340vh]">
      <div className="sticky top-0 isolate flex h-[100svh] w-full flex-col overflow-hidden md:h-screen">
        <motion.div style={{ y, scale }} className="absolute left-[44%] top-0 aspect-[1981/1412] h-full min-w-full -translate-x-1/2 md:left-1/2">
          <Image src="/card.webp" alt="A woman in an orange cap lies on a pool table holding an Edenfi card" fill sizes="100vw" className="object-cover" priority={false} />
        </motion.div>

        {/* darkened so the story stays readable over the photograph */}
        <div className="pointer-events-none absolute inset-0 bg-black/45" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-black/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/75 to-transparent" />

        {/* the card in the photo lights up on every tap */}
        <div className="pointer-events-none absolute left-[28.9%] top-[71.6%] z-[5] hidden h-[16.6%] w-[19.5%] md:block">
          <div className="absolute inset-0 overflow-hidden rounded-[6px]">
            <motion.div
              key={`glint-${step}`}
              className="absolute -top-1/2 h-[200%] w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent mix-blend-soft-light"
              initial={{ left: "-60%" }}
              animate={{ left: "130%" }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            />
          </div>
          <motion.span
            key={`ping-${step}`}
            initial={{ opacity: 0.55, scale: 0.6 }}
            animate={{ opacity: 0, scale: 2.4 }}
            transition={{ duration: 1.4, ease }}
            className="absolute -right-6 top-1/2 size-16 -translate-y-1/2 rounded-full border-2"
            style={{ borderColor: tap.tint }}
          />
        </div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1250px] flex-col px-5 pb-10 pt-24 text-white md:px-6 md:pb-16 md:pt-28">
          <div className="text-center">
            <FadeUp>
              <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-orange">Edenfi Card</p>
            </FadeUp>
            <h2 className="mt-4 text-balance text-[34px] font-bold leading-[1.08] tracking-[-0.035em] md:text-[clamp(38px,3.5vw,52px)]">
              <Words text="One card. Every balance you hold." />
            </h2>
            <FadeUp delay={0.25}>
              <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.55] text-white/85 md:text-[18px]">
                Tap anywhere and Edenfi spends from the currency that costs you least. It only converts when you don&apos;t hold the one you need.
              </p>
            </FadeUp>
          </div>

          <div className="mt-auto flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            {/* the line that changes as you scroll */}
            <div className="min-h-[86px] max-w-[420px] md:min-h-[120px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={tap.caption}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease }}
                  className="text-[22px] font-bold leading-[1.25] tracking-[-0.02em] md:text-[30px]"
                >
                  {tap.caption}
                </motion.p>
              </AnimatePresence>
              <div className="mt-5 flex gap-2">
                {TAPS.map((t, i) => (
                  <span key={t.code} className="h-[3px] w-11 overflow-hidden rounded-full bg-white/25">
                    <motion.span
                      className="block h-full origin-left rounded-full bg-orange"
                      animate={{ scaleX: i <= step ? 1 : 0 }}
                      transition={{ duration: 0.5, ease }}
                    />
                  </span>
                ))}
              </div>
            </div>

            {/* the receipt for the tap you are on */}
            <div className="w-full md:w-[360px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tap.place}
                  initial={{ opacity: 0, y: 26, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -18, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className="rounded-[24px] border border-white/15 bg-black/55 p-5 backdrop-blur-xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Approved</p>
                      <p className="mt-1.5 text-[16px] font-bold">{tap.place}</p>
                    </div>
                    <p className="text-[22px] font-bold tabular-nums">{tap.amount}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2.5 border-t border-white/12 pt-4">
                    <span className="size-2.5 flex-none rounded-full" style={{ background: tap.tint }} />
                    <p className="text-[13.5px] text-white/85">
                      Paid from your <span className="font-semibold text-white">{tap.from}</span>
                    </p>
                  </div>
                  <p className="mt-2 text-[12.5px] text-white/55">{tap.note}</p>
                </motion.div>
              </AnimatePresence>

              {/* which balance is in play */}
              <div className="mt-4 flex gap-2">
                {CODES.map((c) => {
                  const live = c === tap.code;
                  return (
                    <motion.span
                      key={c}
                      animate={{ opacity: live ? 1 : 0.45, scale: live ? 1.04 : 1 }}
                      transition={{ duration: 0.35, ease }}
                      className={`flex-1 rounded-full border py-2 text-center text-[12px] font-bold ${
                        live ? "border-orange bg-orange text-white" : "border-white/25 text-white/80"
                      }`}
                    >
                      {c}
                    </motion.span>
                  );
                })}
              </div>

              <FadeUp delay={0.1} className="mt-5">
                <a
                  href="#footer"
                  className="inline-flex h-[56px] items-center rounded-full bg-white px-7 text-[14px] font-bold text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,.5)] transition-transform duration-300 hover:scale-[1.04]"
                >
                  Get an Edenfi Card
                </a>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
