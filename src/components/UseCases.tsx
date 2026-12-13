"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { FadeUp, PillLink, Words, ease } from "./ui";

const cases = [
  { img: "/cases/1.webp", alt: "Three friends laughing together over iced drinks", title: "Send money to loved ones", body: "Send and receive money across borders in different currencies." },
  { img: "/cases/2.webp", alt: "A woman smiling at an orange phone", title: "Get paid globally", body: "Receive payments from international clients and manage your earnings with Edenfi." },
  { img: "/cases/3.webp", alt: "A woman checking global stock prices while she waits", title: "Investing Beyond Limits", body: "Access global stocks like Tesla, Google and Meta, with any amount." },
  { img: "/cases/4.webp", alt: "A man in headphones resting on the grass with his phone", title: "Travel without limits", body: "Manage your money across currencies and stay ready wherever you go." },
];

function Photo({ src, alt, delay }: { src: string; alt: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <motion.div
      ref={ref}
      className="relative aspect-[359/387] overflow-hidden rounded-[22px] bg-[#e4e4e4]"
      data-reveal initial={{ clipPath: "inset(100% 0% 0% 0% round 22px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.2, ease, delay }}
    >
      <motion.div style={{ y }} className="absolute -inset-y-[8%] inset-x-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 290px, (min-width: 768px) 45vw, 90vw"
          className="scale-[1.12] object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.2]"
        />
      </motion.div>
    </motion.div>
  );
}

export default function UseCases() {
  return (
    <section id="use-cases" className="bg-white px-5 pb-24 pt-24 md:px-6 md:pb-[130px] md:pt-[112px]">
      <div className="mx-auto max-w-[1250px]">
        <div className="flex flex-col items-start text-left md:items-center md:text-center">
          <h2 className="text-balance text-[32px] font-bold leading-[1.1] tracking-[-0.035em] md:text-[clamp(38px,3.5vw,52px)] md:leading-[1.05]">
            <Words text="One account. More ways to move." stagger={0.07} />
          </h2>
          <FadeUp delay={0.15}>
            <p className="mt-5 max-w-[380px] text-[16px] leading-[1.5] text-[#3d3d3d] md:text-[18px] md:leading-snug">Invest, connect, travel and manage your money globally with Edenfi.</p>
          </FadeUp>
          <FadeUp delay={0.25} className="mt-7">
            <PillLink href="#footer">Open a free account</PillLink>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-4">
          {cases.map((c, i) => (
            <FadeUp key={c.title} delay={i * 0.1} y={60} className="h-full">
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group flex h-full flex-col rounded-[32px] bg-mist p-[18px] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,.28)]"
              >
                <Photo src={c.img} alt={c.alt} delay={0.15 + i * 0.1} />
                <div className="px-2 pb-3 pt-6">
                  <h3 className="text-[19px] font-bold leading-tight tracking-[-0.015em]">{c.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.5] text-[#444]">{c.body}</p>
                </div>
              </motion.article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
