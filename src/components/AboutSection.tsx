"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PILLAR_HIGHLIGHTS = [
  {
    number: "01",
    title: "CURATED PRESTIGE",
    description: "Only icons that define their craft, never passing noise.",
  },
  {
    number: "02",
    title: "QUIET AESTHETICS",
    description: "Designed with restraint, space, and cinematic poise.",
  },
  {
    number: "03",
    title: "TIMELESS CRAFT",
    description: "Celebrating the houses that turn rarity into legacy.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const orbY = useTransform(scrollYProgress, [0, 1], ["-12%", "16%"]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative w-full scroll-mt-24 overflow-hidden border-t border-[#C6A87C]/20 bg-[#0B0B0D] pt-24 pb-14 md:pt-28 md:pb-20"
    >
      {/* Subtle Ambient Gold Radial Glow */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbY }}
        className="pointer-events-none absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 h-[440px] w-[440px] sm:h-[600px] sm:w-[600px] rounded-full bg-[#C6A87C]/[0.06] blur-[120px]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Asymmetric Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Micro-Label, Headline & Lead Line */}
          <div className="lg:col-span-5 lg:pr-8 lg:border-r lg:border-[#C6A87C]/20">
            <div className="overflow-hidden mb-4">
              <motion.p
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]"
              >
                ABOUT PREMORA
              </motion.p>
            </div>

            <h2
              id="about-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.08] tracking-[-0.015em] text-[#F5F0EB]"
            >
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, ease: LUXURY_EASE }}
                  className="block"
                >
                  Where Rarity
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
                  Becomes an{" "}
                  <em className="italic font-normal text-[#C6A87C]">
                    Art Form.
                  </em>
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.22, ease: LUXURY_EASE }}
              className="mt-8 font-serif italic text-xl sm:text-2xl font-light leading-relaxed text-[#E5E4E2]/90"
            >
              &ldquo;Luxury is never loud—it is felt in the weight of a
              movement, the silence of a grand tourer, and the linger of a rare
              note.&rdquo;
            </motion.p>
          </div>

          {/* Right Column: Editorial Copy with Subtle Parallax */}
          <motion.div
            style={{ y: parallaxY }}
            className="lg:col-span-7 flex flex-col gap-7 lg:pl-4 will-change-transform"
          >
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              className="font-sans text-base sm:text-lg font-light leading-[1.85] text-[#F5F0EB]/85"
            >
              Premora—derived from Premium Aura—is a curated digital sanctuary
              dedicated to the world&rsquo;s most coveted creations. We bring
              together iconic haute horology, sculptural automobiles, timeless
              couture, and bespoke fragrances under a single, unhurried roof.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.12, ease: LUXURY_EASE }}
              className="font-sans text-sm sm:text-base font-light leading-[1.85] text-[#8C857B]"
            >
              Every maison featured here shares one quiet obsession: permanence
              over trends. From hand-finished tourbillons to atelier-crafted
              leather and limited-edition hypercars, Premora exists for
              collectors, connoisseurs, and visionaries who appreciate
              precision, heritage, and the art of living luxuriously.
            </motion.p>
          </motion.div>
        </div>

        {/* Three Minimal Pillar Highlights */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#C6A87C]/20 divide-y md:divide-y-0 md:divide-x divide-[#C6A87C]/20">
          {PILLAR_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.1,
                ease: LUXURY_EASE,
              }}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#C6A87C] tabular-nums">
                {item.number} — {item.title}
              </p>
              <p className="font-sans text-sm font-light leading-relaxed text-[#8C857B]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
