"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";

const logos = [
  { name: "Interswitch", src: "/logos/interswitch.webp", w: 145, h: 48 },
  { name: "Barclays", src: "/logos/barclays.webp", w: 126, h: 32 },
  { name: "Circle", src: "/logos/circle.webp", w: 126, h: 42 },
  { name: "Foundervine", src: "/logos/foundervine.webp", w: 145, h: 27 },
];

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Infinite strip. It drifts on its own, speeds up with scroll velocity and follows scroll direction. */
export default function BrandStrip() {
  const reduce = useReducedMotion();
  const setRef = useRef<HTMLUListElement>(null);
  const [setW, setSetW] = useState(0);
  const x = useMotionValue(0);
  const dir = useRef(1);
  const slow = useSpring(1, { stiffness: 90, damping: 18 });

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-2400, 0, 2400], [-6, 0, 6], { clamp: false });

  useEffect(() => {
    const el = setRef.current;
    if (!el) return;
    const measure = () => setSetW(el.getBoundingClientRect().width);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || !setW) return;
    const base = 58; // px per second
    const b = boost.get();
    if (b < -0.05) dir.current = -1;
    else if (b > 0.05) dir.current = 1;
    const speed = base * slow.get() * (1 + Math.abs(b));
    x.set(wrap(-setW, 0, x.get() - dir.current * speed * (delta / 1000)));
  });

  const row = (hidden: boolean) => (
    <ul
      ref={hidden ? undefined : setRef}
      aria-hidden={hidden || undefined}
      className="flex flex-none items-center gap-[88px] pr-[88px] md:gap-[120px] md:pr-[120px]"
    >
      {logos.map((l) => (
        <li key={l.name} className="flex-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={l.src}
            alt={hidden ? "" : l.name}
            width={l.w}
            height={l.h}
            draggable={false}
            className="select-none opacity-85 transition-all duration-300 hover:scale-110 hover:opacity-100"
            style={{ width: l.w, height: "auto" }}
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Our partners"
      className="relative overflow-hidden bg-black py-9 md:py-[34px]"
      onPointerEnter={() => slow.set(0.12)}
      onPointerLeave={() => slow.set(1)}
    >
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <motion.div style={{ x }} className="flex w-max">
          {row(false)}
          {row(true)}
          {row(true)}
          {row(true)}
        </motion.div>
      </div>
    </section>
  );
}
