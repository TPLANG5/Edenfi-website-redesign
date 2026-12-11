"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  // Scroll reveals depend on IntersectionObserver, which never reports inside
  // some embedded viewers. A sentinel in the viewport tells us whether it
  // works here; if it stays silent, show the page at rest rather than empty.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      document.documentElement.classList.add("motion-stalled");
      return;
    }
    const probe = document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:fixed;top:0;left:0;width:2px;height:2px;pointer-events:none;opacity:0";
    document.body.appendChild(probe);

    let fired = false;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) fired = true;
    });
    io.observe(probe);

    const t = window.setTimeout(() => {
      if (!fired) document.documentElement.classList.add("motion-stalled");
      io.disconnect();
      probe.remove();
    }, 1500);

    return () => {
      window.clearTimeout(t);
      io.disconnect();
      probe.remove();
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    // Make in-page anchor links glide with the same easing.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: hash === "#top" ? 0 : -24, duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
