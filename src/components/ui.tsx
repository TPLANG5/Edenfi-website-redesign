"use client";

import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Word-by-word masked reveal. A "|" token is an optional line break.  */
/* ------------------------------------------------------------------ */
export function Words({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = immediate || seen;
  const tokens = text.split(" ");
  let k = 0;
  return (
    <span ref={ref} className={className} aria-label={text.replaceAll(" | ", " ")}>
      {tokens.map((w, i) => {
        if (w === "|") return <br key={i} className="hidden md:block" />;
        const idx = k++;
        const gap = i < tokens.length - 1 && tokens[i + 1] !== "|";
        return (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom"
            style={{ paddingBottom: "0.18em", marginBottom: "-0.18em" }}
          >
            <motion.span
              className="inline-block will-change-transform"
              data-reveal initial={{ y: "120%", rotate: 4 }}
              animate={show ? { y: "0%", rotate: 0 } : undefined}
              transition={{ duration: 0.95, ease, delay: delay + idx * stagger }}
            >
              {w}
            </motion.span>
            {gap ? " " : ""}
          </span>
        );
      })}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Words that fill from grey to ink as you scroll through the heading. */
/* ------------------------------------------------------------------ */
function ScrubWord({ children, progress, range, from, to }: { children: string; progress: MotionValue<number>; range: [number, number]; from: string; to: string }) {
  const color = useTransform(progress, range, [from, to]);
  return <motion.span style={{ color }}>{children}</motion.span>;
}

export function ScrubWords({ text, className = "", from = "#c9c9c9", to = "#0a0a0a" }: { text: string; className?: string; from?: string; to?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.55"] });
  const words = text.split(" ");
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <ScrubWord progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.2) / words.length)]} from={from} to={to}>
            {w}
          </ScrubWord>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
export function FadeUp({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      data-reveal initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.95, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Pointer-follow helpers                                              */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.28, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function Tilt({ children, className = "", max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Number that rolls to its new value. With startOnView it counts up.  */
/* ------------------------------------------------------------------ */
export function AnimatedNumber({
  value,
  format,
  className = "",
  duration = 1.1,
  startOnView = false,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
  duration?: number;
  startOnView?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const mv = useMotionValue(startOnView ? 0 : value);
  const text = useTransform(mv, (v) => format(v));
  useEffect(() => {
    if (startOnView && !inView) return;
    const c = animate(mv, value, { duration, ease });
    return () => c.stop();
  }, [value, inView, startOnView, mv, duration]);
  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Orange pill link used for "Open a free account"                      */
/* ------------------------------------------------------------------ */
export function PillLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Magnetic>
      <motion.a
        href={href}
        whileTap={{ scale: 0.96 }}
        className={`group relative inline-flex h-[52px] items-center justify-center overflow-hidden rounded-full bg-orange px-7 text-[15px] font-bold text-white shadow-[0_12px_30px_-12px_rgba(233,132,56,.85)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-10px_rgba(233,132,56,1)] ${className}`}
      >
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      </motion.a>
    </Magnetic>
  );
}

/* ------------------------------------------------------------------ */
export function Sparkles({ spots }: { spots: { x: string; y: string; size: number; color: string; delay: number }[] }) {
  return (
    <>
      {spots.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="twinkle pointer-events-none absolute"
          style={{ left: s.x, top: s.y, width: s.size, height: s.size, color: s.color, animationDelay: `${s.delay}s` }}
          fill="currentColor"
        >
          <path d="M12 0c.6 5.6 2.4 9.9 4.6 10.9C19.2 12 24 12 24 12s-4.8 0-7.4 1.1C14.4 14.1 12.6 18.4 12 24c-.6-5.6-2.4-9.9-4.6-10.9C4.8 12 0 12 0 12s4.8 0 7.4-1.1C9.6 9.9 11.4 5.6 12 0z" />
        </svg>
      ))}
    </>
  );
}
