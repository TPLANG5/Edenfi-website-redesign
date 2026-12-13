"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, animate, motion, useInView } from "motion/react";
import { AnimatedNumber, FadeUp, PillLink, ScrubWords, Tilt, ease } from "./ui";
import { ArrowUpDown, Tether } from "./icons";

type Tab = "Buy" | "Sell" | "Swap";
type Fiat = "NGN" | "USD" | "GBP";
// Sample rates per 1 USDT, for illustration only.
const RATES: Record<Fiat, number> = { NGN: 1550, USD: 1, GBP: 0.79 };
const SYM: Record<Fiat, string> = { NGN: "₦", USD: "$", GBP: "£" };
const num = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const BURST = Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * Math.PI * 2, d: 70 + ((i * 41) % 60), r: (i * 67) % 360 }));

function Check({ delay }: { delay: number }) {
  return (
    <span className="flex size-[34px] flex-none items-center justify-center rounded-full bg-[#22a247]">
      <svg viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <motion.path
          d="M5 12.5l4.5 4.5L19 7"
          data-reveal initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease, delay }}
        />
      </svg>
    </span>
  );
}

function Widget() {
  const wrap = useRef<HTMLDivElement>(null);
  const seen = useInView(wrap, { once: true, margin: "0px 0px -20% 0px" });
  const [tab, setTab] = useState<Tab>("Swap");
  const [fiat, setFiat] = useState<Fiat>("NGN");
  const [amountStr, setAmountStr] = useState("0");
  const [flips, setFlips] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const typed = useRef(false);

  // First time it scrolls into view the amount counts up on its own.
  useEffect(() => {
    if (!seen || typed.current) return;
    const c = animate(0, 500, { duration: 1.5, ease, delay: 0.35, onUpdate: (v) => !typed.current && setAmountStr(String(Math.round(v))) });
    return () => c.stop();
  }, [seen]);

  const amount = parseFloat(amountStr) || 0;
  const buy = tab === "Buy";
  const receive = buy ? amount / RATES[fiat] : amount * RATES[fiat];
  const fmt = (v: number) => (buy ? `${num(v)}` : `${SYM[fiat]}${num(v)}`);
  const rateLine = `1 USDT = ${SYM[fiat]}${num(RATES[fiat])}`;

  const run = () => {
    if (status !== "idle") return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1200);
    setTimeout(() => setStatus("idle"), 3800);
  };

  return (
    <Tilt max={3}>
      <div ref={wrap} className="rounded-[36px] bg-white p-3.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,.25)] md:p-4">
        <LayoutGroup id="swap-tabs">
          <div role="tablist" aria-label="Order type" className="inline-flex rounded-full bg-mist p-1">
            {(["Buy", "Sell", "Swap"] as Tab[]).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`relative inline-flex h-11 items-center rounded-full px-5 text-[13px] font-semibold transition-colors ${tab === t ? "text-white" : "text-[#222]"}`}
              >
                {tab === t && (
                  <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-black" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <div className="mt-3.5 rounded-[26px] bg-mist p-5 md:p-6">
          <div className="flex items-start justify-between">
            <div className="min-w-0">
              <label htmlFor="pay" className="text-[12px] text-[#555]">You pay</label>
              <div className="mt-1 flex items-baseline text-[30px] font-bold tracking-[-0.02em]">
                {buy && <span className="mr-0.5">{SYM[fiat]}</span>}
                <input
                  id="pay"
                  inputMode="decimal"
                  value={amountStr}
                  onChange={(e) => {
                    typed.current = true;
                    setAmountStr(e.target.value.replace(/[^0-9.]/g, "").slice(0, 10));
                  }}
                  className="w-[9ch] min-w-0 bg-transparent tabular-nums outline-none"
                  aria-label="Amount you pay"
                />
              </div>
            </div>
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white py-1 pl-1 pr-3 text-[12px] font-semibold">
              {buy ? (
                <span className="flex size-[22px] items-center justify-center rounded-full bg-black text-[11px] text-white">{SYM[fiat]}</span>
              ) : (
                <Tether className="size-[22px]" />
              )}
              {buy ? fiat : "USDT"}
              <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </span>
          </div>

          <div className="relative my-4 flex h-12 items-center">
            <motion.span data-reveal initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: 0.2 }} className="h-1 flex-1 origin-right rounded-full bg-orange" />
            <motion.button
              onClick={() => {
                setTab(buy ? "Swap" : "Buy");
                setFlips((f) => f + 1);
              }}
              aria-label="Flip direction"
              whileTap={{ scale: 0.88 }}
              animate={{ rotate: flips * 180 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              className="mx-0 flex size-11 flex-none items-center justify-center rounded-full bg-orange text-white shadow-[0_8px_20px_-6px_rgba(233,132,56,.9)]"
            >
              <ArrowUpDown className="size-[18px]" />
            </motion.button>
            <motion.span data-reveal initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: 0.2 }} className="h-1 flex-1 origin-left rounded-full bg-orange" />
          </div>

          <p className="text-[12px] text-[#555]">You receive</p>
          <div className="mt-1 flex items-baseline gap-2 text-[30px] font-bold tracking-[-0.02em]">
            <AnimatedNumber value={receive} format={fmt} duration={0.7} className="tabular-nums" />
            {buy && <span className="text-[15px] font-semibold text-[#555]">USDT</span>}
          </div>

          <div className="mt-5 flex gap-2.5" role="group" aria-label="Currency">
            {(["NGN", "USD", "GBP"] as Fiat[]).map((f) => (
              <button
                key={f}
                onClick={() => setFiat(f)}
                aria-pressed={fiat === f}
                className={`inline-flex h-11 items-center rounded-full px-4 text-[12.5px] font-semibold transition-all duration-300 ${fiat === f ? "scale-105 bg-black text-white" : "bg-white text-[#222] hover:bg-white/60"}`}
              >
                {f}
              </button>
            ))}
          </div>

          <dl className="mt-5 space-y-2 text-[12px]">
            <div className="flex justify-between">
              <dt className="text-[#666]">Rate</dt>
              <dd className="font-semibold tabular-nums">{rateLine}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#666]">Fee</dt>
              <dd className="font-semibold">Shown before you confirm</dd>
            </div>
          </dl>
        </div>

        <div className="relative mt-3.5">
          <motion.button
            onClick={run}
            disabled={status !== "idle"}
            whileTap={{ scale: 0.98 }}
            className={`relative flex h-[56px] w-full items-center justify-center overflow-hidden rounded-[18px] text-[15px] font-bold text-white transition-colors duration-500 ${status === "done" ? "bg-[#1c9b4a]" : "bg-orange"}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "idle" && (
                <motion.span key="i" data-reveal initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.25 }}>
                  {tab}
                </motion.span>
              )}
              {status === "loading" && (
                <motion.span key="l" data-reveal initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} className="flex items-center gap-2.5">
                  <motion.svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}>
                    <path d="M12 3a9 9 0 019 9" />
                  </motion.svg>
                  Confirming
                </motion.span>
              )}
              {status === "done" && (
                <motion.span key="d" data-reveal initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} className="flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <motion.path d="M5 12.5l4.5 4.5L19 7" data-reveal initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />
                  </svg>
                  {buy ? `${num(receive)} USDT received` : `${fmt(receive)} received`}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <AnimatePresence>
            {status === "done" &&
              BURST.map((p, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  data-reveal initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
                  animate={{ x: Math.cos(p.a) * p.d, y: Math.sin(p.a) * p.d - 20, opacity: 0, scale: 0.4, rotate: p.r }}
                  transition={{ duration: 0.95, ease }}
                  className={`pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-1.5 rounded-sm ${i % 3 === 0 ? "bg-orange" : i % 3 === 1 ? "bg-[#ffd166]" : "bg-[#22a247]"}`}
                />
              ))}
          </AnimatePresence>
        </div>
      </div>
    </Tilt>
  );
}

export default function Swap() {
  return (
    <section id="swap" className="bg-paper px-5 pb-24 pt-24 md:px-6 md:pb-[130px] md:pt-[112px]">
      <div className="mx-auto max-w-[1250px]">
        <div className="flex flex-col items-start text-left md:items-center md:text-center">
          <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-0.035em] md:text-[clamp(38px,3.5vw,52px)] md:leading-[1.05]">
            <ScrubWords text="Digital money. Made simple" />
          </h2>
          <FadeUp delay={0.1}>
            <p className="mt-5 max-w-[520px] text-[16px] leading-[1.5] text-[#3d3d3d] md:text-[18px]">Swap between stablecoins and local currency in a few taps, at a rate you agree to first.</p>
          </FadeUp>
          <FadeUp delay={0.2} className="mt-7">
            <PillLink href="#footer">Open a free account</PillLink>
          </FadeUp>
        </div>

        <div className="mt-16 grid items-center gap-12 md:mt-[104px] md:grid-cols-2 md:gap-8 lg:gap-24">
          <div className="max-w-[540px]">
            <FadeUp>
              <p className="text-[20px] leading-[1.5] text-[#2b2b2b]">
                Hold stablecoins for stability, then swap into the currency you need. The rate is on screen before you confirm, and the result lands in the account you choose.
              </p>
            </FadeUp>
            <ul className="mt-[72px] space-y-9">
              {["Buy and sell stablecoins", "Convert between supported currencies", "Clear confirmation at every step"].map((t, i) => (
                <motion.li
                  key={t}
                  data-reveal initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.12 }}
                  className="flex items-center gap-4 text-[18px] font-semibold"
                >
                  <Check delay={0.35 + i * 0.12} />
                  {t}
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            data-reveal initial={{ opacity: 0, y: 70, rotateX: 14 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 1.1, ease }}
            style={{ transformPerspective: 1100 }}
            className="mx-auto w-full max-w-[560px] md:ml-auto"
          >
            <Widget />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
