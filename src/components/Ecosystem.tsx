"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { AnimatedNumber, FadeUp, PillLink, Sparkles, Tilt, Words, ease } from "./ui";

const money = (sym: string) => (n: number) => sym + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Row = { code: string; sym: string; amt: number; tint: string; ink: string; delta: number };
const START: Row[] = [
  { code: "USD", sym: "$", amt: 12480.5, tint: "#fdeee0", ink: "#e98438", delta: 32.4 },
  { code: "GBP", sym: "£", amt: 3962.18, tint: "#fbe4f1", ink: "#d6338a", delta: 18.9 },
  { code: "EUR", sym: "€", amt: 2115.4, tint: "#dff5fa", ink: "#0e9bbd", delta: 12.2 },
  { code: "NGN", sym: "₦", amt: 1284300, tint: "#e0f3e4", ink: "#1b8e3a", delta: 15250 },
];

function AccountRows() {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref, { margin: "-15% 0px" });
  const [rows, setRows] = useState(START);
  const [blip, setBlip] = useState<{ i: number; n: number } | null>(null);

  useEffect(() => {
    if (!live) return;
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      const i = n % START.length;
      setRows((r) => r.map((row, k) => (k === i ? { ...row, amt: row.amt + row.delta } : row)));
      setBlip({ i, n });
    }, 3800);
    return () => clearInterval(t);
  }, [live]);

  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-2.5">
      {rows.map((r, i) => (
        <motion.div
          key={r.code}
          data-reveal initial={{ opacity: 0, x: 44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.1 }}
          className="relative"
        >
          <motion.div
            key={blip?.i === i ? `flash-${blip.n}` : "rest"}
            initial={blip?.i === i ? { backgroundColor: "#e4f7e9" } : false}
            animate={{ backgroundColor: "#ffffff" }}
            transition={{ duration: 1.6 }}
            className="flex h-[58px] items-center gap-3.5 rounded-2xl bg-white px-3"
          >
            <span className="flex size-[38px] flex-none items-center justify-center rounded-full text-[17px] font-bold" style={{ background: r.tint, color: r.ink }}>
              {r.sym}
            </span>
            <span className="text-[13px] font-bold tracking-wide">{r.code}</span>
            <AnimatedNumber
              value={r.amt}
              format={money(r.sym)}
              startOnView
              duration={1.6}
              className="ml-auto text-[14px] font-bold tabular-nums"
            />
          </motion.div>
          <AnimatePresence>
            {blip?.i === i && (
              <motion.span
                key={blip.n}
                data-reveal initial={{ opacity: 0, y: 8, scale: 0.8 }}
                animate={{ opacity: 1, y: -6, scale: 1 }}
                exit={{ opacity: 0, y: -22 }}
                transition={{ duration: 0.5, ease }}
                className="pointer-events-none absolute -top-2 right-3 rounded-full bg-[#1c9b4a] px-2 py-0.5 text-[10.5px] font-bold text-white shadow-md"
              >
                +{r.sym}
                {r.delta.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

function Card({ children, title, body, delay }: { children: React.ReactNode; title: string; body: string; delay: number }) {
  return (
    <FadeUp delay={delay} y={56} className="h-full">
      <Tilt className="h-full" max={4}>
        <article className="flex h-full flex-col rounded-[32px] bg-mist p-[18px]">
          {children}
          <div className="px-2 pb-3 pt-6 md:pb-4">
            <h3 className="text-[22px] font-bold tracking-[-0.02em]">{title}</h3>
            <p className="mt-2 max-w-[300px] text-[15.5px] leading-[1.5] text-[#444]">{body}</p>
          </div>
        </article>
      </Tilt>
    </FadeUp>
  );
}

export default function Ecosystem() {
  const reduced = useReducedMotion();

  return (
    <section id="ecosystem" className="bg-white px-5 pb-24 pt-24 md:px-6 md:pb-[130px] md:pt-[112px]">
      <div className="mx-auto max-w-[1250px]">
        <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-0.035em] md:text-[clamp(38px,3.5vw,52px)] md:leading-[1.05]">
          <Words text="One Financial Ecosystem" />
        </h2>
        <FadeUp delay={0.15}>
          <p className="mt-5 max-w-[360px] text-[16px] leading-[1.5] text-[#3d3d3d] md:text-[18px] md:leading-snug">Everything you need to move money globally is available here</p>
        </FadeUp>
        <FadeUp delay={0.25} className="mt-7">
          <PillLink href="#footer">Open a free account</PillLink>
        </FadeUp>

        <div className="mt-14 grid gap-4 md:mt-[72px] md:grid-cols-3">
          <Card delay={0} title="Global accounts" body="Open and manage foreign currency accounts in supported currencies">
            <div className="h-[284px]">
              <AccountRows />
            </div>
          </Card>

          <Card delay={0.12} title="Stablecoins" body="Buy, sell, and manage stablecoins with a simple, intuitive experience.">
            <motion.div whileHover="hover" className="relative h-[284px] overflow-hidden rounded-[20px] bg-white">
              <motion.div
                variants={{ hover: { scale: 1.06 } }}
                transition={{ type: "spring", stiffness: 160, damping: 16 }}
                className="absolute inset-0"
              >
                {/* the pair drifts at different rates, so the stack keeps shifting */}
                <motion.div
                  className="absolute left-[8%] top-[10%] w-[55%]"
                  animate={{ y: [0, -11, 0], rotate: [-7, -2, -7] }}
                  transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image src="/ill/coin.webp" alt="" aria-hidden width={900} height={906} className="h-auto w-full opacity-90" />
                </motion.div>
                <motion.div
                  className="absolute left-[33%] top-[27%] w-[60%]"
                  animate={{ y: [0, -15, 0], rotate: [5, 10, 5] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                >
                  <Image src="/ill/coin.webp" alt="Iridescent dollar stablecoins" width={900} height={906} className="h-auto w-full" />
                </motion.div>
              </motion.div>
              <Sparkles
                spots={[
                  { x: "14%", y: "20%", size: 16, color: "#f5a0d0", delay: 0 },
                  { x: "82%", y: "26%", size: 12, color: "#8fb4ff", delay: 1.1 },
                  { x: "74%", y: "74%", size: 18, color: "#ffd166", delay: 2 },
                  { x: "20%", y: "72%", size: 11, color: "#9be7c4", delay: 0.6 },
                ]}
              />
            </motion.div>
          </Card>

          <Card delay={0.24} title="International transfers" body="Send and receive money across borders with transparent transaction details.">
            <motion.div whileHover="hover" className="relative h-[284px] overflow-hidden rounded-[20px] bg-white">
              <motion.div
                variants={{ hover: { x: 22, y: -20, rotate: -6, scale: 1.08 } }}
                transition={{ type: "spring", stiffness: 140, damping: 14 }}
                className="absolute inset-0"
              >
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ x: [0, 10, 0, -6, 0], y: [0, -9, 0, 5, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* the supplied loop already carries the bounce, so this layer only drifts */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={reduced ? "/ill/plane-still.webp" : "/ill/plane.webp"}
                    alt="A paper plane carrying a confirmed payment"
                    width={448}
                    height={448}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </motion.div>
              </motion.div>
              <Sparkles
                spots={[
                  { x: "20%", y: "24%", size: 13, color: "#f5a0d0", delay: 0.3 },
                  { x: "84%", y: "62%", size: 15, color: "#7f9cff", delay: 1.4 },
                  { x: "62%", y: "16%", size: 10, color: "#ffd166", delay: 2.1 },
                ]}
              />
            </motion.div>
          </Card>
        </div>
      </div>
    </section>
  );
}
