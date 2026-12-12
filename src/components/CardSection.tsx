"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { FadeUp, Words, ease } from "./ui";

/** Four taps in four places, each showing which balance the card reached for. */
const TAPS = [
  { caption: "In Lagos, it spends your Naira.", place: "Lunch, Lagos", amount: "₦12,400", code: "NGN", from: "Naira balance", note: "Held locally, nothing converted", tint: "#2bb35a" },
  { caption: "In London, your Pounds.", place: "Coffee, Shoreditch", amount: "£4.20", code: "GBP", from: "Pound balance", note: "Held locally, nothing converted", tint: "#f25fae" },
  { caption: "Online in dollars, your USD.", place: "Subscription, online", amount: "$18.00", code: "USD", from: "Dollar balance", note: "Billed in dollars, paid in dollars", tint: "#e98438" },
  { caption: "No Euros? It converts from USDT.", place: "Dinner, Lisbon", amount: "€36.50", code: "EUR", from: "USDT, converted", note: "Rate on screen before you tap", tint: "#35c0e0" },
] as const;

const CODES = ["NGN", "GBP", "USD", "EUR"] as const;

// The petal cluster from the design: three stadium shapes stacked on a diagonal
// with loose circles around them, used as an alpha mask over the photograph.
const PETALS = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 1000'>
<g fill='white' transform='rotate(-38 500 500)'>
<rect x='150' y='168' width='700' height='292' rx='146'/>
<rect x='86' y='400' width='828' height='292' rx='146'/>
<rect x='205' y='632' width='640' height='268' rx='134'/>
</g>
<circle cx='168' cy='828' r='46' fill='white'/>
<circle cx='906' cy='330' r='38' fill='white'/>
<circle cx='828' cy='906' r='27' fill='white'/>
</svg>`;
const MASK = `url("data:image/svg+xml,${encodeURIComponent(PETALS)}")`;
const maskStyle = {
  maskImage: MASK,
  WebkitMaskImage: MASK,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
} as const;

// three bands cut parallel to the stack
const BANDS = [
  "polygon(0% 0%, 100% 0%, 0% 62%)",
  "polygon(0% 62%, 100% 0%, 100% 38%, 0% 100%)",
  "polygon(0% 100%, 100% 38%, 100% 100%)",
];
// how far each band slides on each step, so the slices shift as the story moves
const SHIFT = [
  [-26, 0, 26],
  [18, -10, -22],
  [-14, 16, 12],
  [8, -18, 20],
];

export default function CardSection() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStep(Math.min(TAPS.length - 1, Math.max(0, Math.floor(v * TAPS.length * 1.02))));
  });
  const spin = useTransform(scrollYProgress, [0, 1], [-7, 7]);
  const drift = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  const tap = TAPS[step];

  return (
    <section ref={ref} className="relative h-[300vh] bg-black md:h-[340vh]">
      <div className="sticky top-0 flex h-[100svh] w-full items-center overflow-hidden md:h-screen">
        <div className="mx-auto grid w-full max-w-[1250px] grid-cols-1 items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.1fr] md:gap-4 md:px-6 md:py-0">
          <div className="order-2 text-white md:order-1">
            <h2 className="text-balance text-[34px] font-bold leading-[1.06] tracking-[-0.035em] md:text-[clamp(38px,3.6vw,54px)]">
              <Words text="Spend the balance | you already hold." />
            </h2>
            <FadeUp delay={0.2}>
              <p className="mt-6 max-w-[460px] text-[17px] leading-[1.6] text-white/70 md:text-[19px]">
                One card across your currencies. Edenfi picks the cheapest balance to spend from, or you choose it yourself before you tap.
              </p>
            </FadeUp>
            <FadeUp delay={0.3} className="mt-8">
              <a
                href="#footer"
                className="inline-flex h-[56px] items-center rounded-full bg-white px-7 text-[14px] font-bold text-ink transition-transform duration-300 hover:scale-[1.04]"
              >
                Open a free account
              </a>
            </FadeUp>

            {/* the part that moves as you scroll */}
            <div className="mt-10 md:mt-14">
              <div className="min-h-[56px] md:min-h-[40px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={tap.caption}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease }}
                    className="text-[19px] font-bold tracking-[-0.02em] md:text-[22px]"
                  >
                    {tap.caption}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-5 max-w-[430px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tap.place}
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    className="rounded-[20px] border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[14.5px] font-bold">{tap.place}</p>
                      <p className="text-[18px] font-bold tabular-nums">{tap.amount}</p>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="size-2 flex-none rounded-full" style={{ background: tap.tint }} />
                      <p className="text-[12.5px] text-white/75">
                        from your <span className="font-semibold text-white">{tap.from}</span>
                      </p>
                    </div>
                    <p className="mt-1.5 text-[11.5px] text-white/45">{tap.note}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex max-w-[430px] gap-2">
                {CODES.map((c) => {
                  const live = c === tap.code;
                  return (
                    <motion.span
                      key={c}
                      animate={{ opacity: live ? 1 : 0.4, scale: live ? 1.04 : 1 }}
                      transition={{ duration: 0.35, ease }}
                      className={`flex-1 rounded-full border py-1.5 text-center text-[11.5px] font-bold ${
                        live ? "border-orange bg-orange text-white" : "border-white/20 text-white/70"
                      }`}
                    >
                      {c}
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* the photograph, cut into the petal cluster and sliced on the diagonal */}
          <motion.div style={{ rotate: spin, y: drift }} className="order-1 mx-auto w-full max-w-[520px] md:order-2 md:max-w-none md:scale-[1.22] md:translate-x-[3%]">
            <div className="relative aspect-square w-full">
              {BANDS.map((band, i) => (
                <motion.div
                  key={band}
                  className="absolute inset-0"
                  style={{ clipPath: band, WebkitClipPath: band }}
                  animate={{ x: SHIFT[step][i], y: SHIFT[step][i] * -0.45 }}
                  transition={{ type: "spring", stiffness: 90, damping: 18 }}
                >
                  <div className="size-full bg-[url('/card.webp')] bg-cover bg-center" style={maskStyle} />
                </motion.div>
              ))}
              {/* a wash of whichever balance is paying, fading off after each tap */}
              <motion.div
                key={`tint-${step}`}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1.2, ease }}
                className="pointer-events-none absolute inset-0 mix-blend-color"
                style={{ background: tap.tint, ...maskStyle }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
