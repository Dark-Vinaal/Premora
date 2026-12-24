"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { HERITAGE_STATS, HeritageStat } from "@/data/collections";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AnimatedStat({ stat, index }: { stat: HeritageStat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let frameId: number;
    const start = performance.now();
    const duration = 1400;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(eased * stat.value));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.85, delay: index * 0.1, ease: LUXURY_EASE }}
      className="flex flex-col justify-between border-l border-[#C6A87C]/20 pl-6 py-2"
    >
      <div>
        <span className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F0EB] tabular-nums">
          {displayValue}
          <span className="text-[#C6A87C]">{stat.suffix}</span>
        </span>
        <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.22em] text-[#C6A87C]">
          {stat.label}
        </p>
      </div>
      <p className="mt-2 font-sans text-xs font-light text-[#A39B90]">
        {stat.detail}
      </p>
    </motion.div>
  );
}

export default function PhilosophyManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const statementOpacity = useTransform(
    scrollYProgress,
    [0.08, 0.35, 0.72, 0.95],
    [0.65, 1, 1, 0.65]
  );
  const orbY = useTransform(scrollYProgress, [0, 1], ["-15%", "18%"]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="relative w-full overflow-hidden border-b border-[#C6A87C]/20 bg-[#0B0B0D] py-28 sm:py-36"
    >
      {/* Ambient Floating Light Orb */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbY }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] rounded-full bg-[#C6A87C]/[0.06] blur-[120px]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column Label */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]"
              >
                THE PHILOSOPHY OF RARITY
              </motion.p>
            </div>
            <p className="mt-4 font-sans text-xs font-light leading-relaxed text-[#A39B90] max-w-xs">
              True luxury is never loud. It resides in the weight of hand-turned
              platinum, the patience of aged agarwood, and the silence of
              master craftsmanship.
            </p>
          </div>

          {/* Right Column Manifesto Statement */}
          <motion.div
            style={{ opacity: statementOpacity }}
            className="lg:col-span-8"
          >
            <h2
              id="philosophy-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-light leading-[1.14] tracking-[-0.015em] text-[#F5F0EB]"
            >
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, ease: LUXURY_EASE }}
                  className="block"
                >
                  We curate the{" "}
                  <em className="italic font-normal text-[#C6A87C]">
                    extraordinary
                  </em>
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, delay: 0.1, ease: LUXURY_EASE }}
                  className="block"
                >
                  for those who measure value
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, delay: 0.2, ease: LUXURY_EASE }}
                  className="block"
                >
                  in{" "}
                  <em className="italic font-normal text-[#C6A87C]">
                    permanence
                  </em>{" "}
                  rather than excess.
                </motion.span>
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Heritage Stats Strip */}
        <div className="mt-20 sm:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 border-t border-[#C6A87C]/20 pt-12">
          {HERITAGE_STATS.map((stat, index) => (
            <AnimatedStat key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
