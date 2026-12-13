"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { FadeUp, Words, ease } from "./ui";

/** Four taps in four places, each showing which balance the card reached for. */
const TAPS = [
  { caption: "In Lagos, it spends your Naira.", place: "Lunch, Lagos", amount: "₦12,400", code: "NGN", from: "Naira balance", note: "Held locally, nothing converted", tint: "#2bb35a" },
  { caption: "In London, your Pounds.", place: "Coffee, Shoreditch", amount: "£4.20", code: "GBP", from: "Pound balance", note: "Held locally, nothing converted", tint: "#f25fae" },
  { caption: "Online in dollars, your USD.", place: "Subscription, online", amount: "$18.00", code: "USD", from: "Dollar balance", note: "Billed in dollars, paid in dollars", tint: "#e98438" },
  { caption: "No Euros? It converts from USDT.", place: "Dinner, Lisbon", amount: "€36.50", code: "EUR", from: "USDT, converted", note: "Rate on screen before you tap", tint: "#35c0e0" },
] as const;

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


type Tap = (typeof TAPS)[number];

/** The Edenfi card, tilting to the pointer and reacting to each tap. */
function EdenfiCard({ tap, step }: { tap: Tap; step: number }) {
  const box = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), { stiffness: 140, damping: 18 });
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 140, damping: 18 });

  const track = (e: React.MouseEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="relative mt-4 w-full max-w-[min(310px,34vh)] md:mt-[clamp(10px,1.8vh,24px)] md:max-w-[clamp(250px,34vh,400px)]" style={{ perspective: 1200 }}>
      <motion.div
        ref={box}
        onMouseMove={track}
        onMouseLeave={reset}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative aspect-[1.586] w-full overflow-hidden rounded-[20px] border border-white/10 bg-[linear-gradient(145deg,#232323_0%,#0b0b0b_55%,#141414_100%)] shadow-[0_40px_70px_-30px_rgba(0,0,0,.9)]"
      >
        {/* the balance in play bleeds into the card */}
        <motion.div
          className="pointer-events-none absolute -left-10 -top-16 size-56 rounded-full blur-3xl"
          animate={{ backgroundColor: tap.tint, opacity: 0.26 }}
          transition={{ duration: 0.8, ease }}
        />
        {/* a sheen crosses the card on every tap */}
        <motion.div
          key={`sheen-${step}`}
          initial={{ x: "-120%" }}
          animate={{ x: "160%" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 w-2/5 -skew-x-12 bg-gradient-to-r from-transparent via-white/18 to-transparent"
        />

        <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {/* chip */}
              <div className="h-[26px] w-[34px] rounded-[5px] bg-[linear-gradient(135deg,#e7c67a,#b4894a_45%,#f0d79a)]">
                <div className="mx-auto mt-[7px] h-[12px] w-[22px] rounded-[2px] border border-black/25" />
              </div>
              {/* contactless */}
              <svg viewBox="0 0 24 24" className="size-[18px] text-white/55" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M8 8.5a5 5 0 010 7M11.5 6a8.5 8.5 0 010 12M15 3.5a12 12 0 010 17" />
              </svg>
            </div>
            <Image src="/logo-light.svg" alt="" width={256} height={53} className="h-[15px] w-auto opacity-90" />
          </div>

          <div>
            <p className="text-[14px] tracking-[0.12em] text-white/80">•••• •••• •••• 4417</p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/40">Spending from</p>
                <div className="h-[19px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={tap.from}
                      initial={{ y: 19 }}
                      animate={{ y: 0 }}
                      exit={{ y: -19 }}
                      transition={{ duration: 0.4, ease }}
                      className="truncate text-[13.5px] font-semibold text-white"
                    >
                      {tap.from}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
              <AnimatePresence mode="wait">
                <motion.span
                  key={tap.code}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease }}
                  className="flex-none rounded-full px-3 py-[5px] text-[11px] font-bold text-white"
                  style={{ backgroundColor: tap.tint }}
                >
                  {tap.code}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>

      {/* the approval lifts off the card as it is tapped */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tap.place}
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="absolute -right-2 -top-5 flex items-center gap-2.5 rounded-full border border-white/15 bg-black/80 py-2 pl-2.5 pr-4 backdrop-blur-md md:-right-6"
        >
          <span className="flex size-6 items-center justify-center rounded-full" style={{ backgroundColor: tap.tint }}>
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7" />
            </svg>
          </span>
          <span className="text-[12.5px] text-white/70">{tap.place}</span>
          <span className="text-[13.5px] font-bold tabular-nums text-white">{tap.amount}</span>
        </motion.div>
      </AnimatePresence>

      {/* contact ripple at the moment of the tap */}
      <motion.span
        key={`ring-${step}`}
        initial={{ opacity: 0.5, scale: 0.5 }}
        animate={{ opacity: 0, scale: 2.2 }}
        transition={{ duration: 1.3, ease }}
        className="pointer-events-none absolute left-[12%] top-[22%] size-20 rounded-full border-2"
        style={{ borderColor: tap.tint }}
      />
      <p className="mt-4 text-[11.5px] text-white/40">{tap.note}</p>
    </div>
  );
}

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
        <div className="mx-auto grid w-full max-w-[1250px] grid-cols-1 items-center gap-[clamp(10px,2vh,20px)] px-5 py-[clamp(18px,3.5vh,32px)] md:grid-cols-[1fr_1.1fr] md:gap-4 md:px-6 md:pb-[130px] md:pt-[112px]">
          <div className="order-2 text-white md:order-1">
            <h2 className="text-balance text-[clamp(21px,3.3vh,27px)] font-bold leading-[1.08] tracking-[-0.035em] md:text-[clamp(30px,4.3vh,54px)]">
              <Words text="Spend the balance | you already hold." />
            </h2>
            <FadeUp delay={0.2}>
              <p className="mt-[clamp(8px,1.6vh,16px)] max-w-[460px] text-[clamp(13px,1.9vh,15px)] leading-[1.55] text-white/70 md:mt-[clamp(10px,2.1vh,24px)] md:text-[clamp(15px,2vh,19px)]">
                One card across your currencies. Edenfi picks the cheapest balance to spend from, or you choose it yourself before you tap.
              </p>
            </FadeUp>
            <FadeUp delay={0.3} className="mt-[clamp(10px,1.8vh,20px)] md:mt-[clamp(12px,2.6vh,32px)]">
              <a
                href="#footer"
                className="inline-flex h-[56px] items-center rounded-full bg-white px-7 text-[14px] font-bold text-ink transition-transform duration-300 hover:scale-[1.04]"
              >
                Open a free account
              </a>
            </FadeUp>

            {/* an actual card, reacting to every tap */}
            <div className="mt-[clamp(10px,2.2vh,24px)] md:mt-[clamp(14px,3.4vh,48px)]">
              <div className="min-h-[26px] md:min-h-[38px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={tap.caption}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease }}
                    className="text-[16.5px] font-bold tracking-[-0.02em] md:text-[22px]"
                  >
                    {tap.caption}
                  </motion.p>
                </AnimatePresence>
              </div>
              <EdenfiCard tap={tap} step={step} />
            </div>
          </div>


          {/* the photograph, cut into the petal cluster and sliced on the diagonal */}
          <motion.div style={{ rotate: spin, y: drift }} className="order-1 mx-auto w-full max-w-[min(236px,25vh)] md:order-2 md:max-w-[min(100%,calc(100vh-300px))] md:scale-[1.22] md:translate-x-[3%]">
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
