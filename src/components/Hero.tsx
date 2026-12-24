"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [magnetic, setMagnetic] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55, 0.95], [1, 0.9, 0.15]);

  const handleMagneticMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setMagnetic({ x: relX * 0.2, y: relY * 0.25 });
  };

  const handleMagneticLeave = () => {
    setMagnetic({ x: 0, y: 0 });
  };

  const scrollToShowcase = () => {
    const target = document.querySelector("#maison-edit");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-screen h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0B0B0D]"
    >
      {/* Parallax Background Image */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        initial={{ scale: 1.14, opacity: 0.45 }}
        animate={{ scale: 1.02, opacity: 0.72 }}
        transition={{ duration: 1.6, ease: LUXURY_EASE }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=85"
          alt="Luxury dark editorial horology and craftsmanship"
          className="h-full w-full object-cover object-center brightness-[0.55] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/80 via-[#0B0B0D]/35 to-[#0B0B0D]" />
      </motion.div>

      {/* Ambient Floating Light Orb */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: ["-4%", "5%", "-4%"],
          y: ["-3%", "4%", "-3%"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full bg-[#C6A87C]/[0.07] blur-[120px]"
      />

      {/* Center Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[1440px] mx-auto flex flex-col items-center px-6 md:px-12 lg:px-16 text-center pt-16"
      >
        <div className="overflow-hidden mb-6">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
            className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#C6A87C]"
          >
            PREMORA — PRIVATE CURATED ARCHIVE
          </motion.p>
        </div>

        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-light leading-[1.02] tracking-[-0.02em] text-[#F5F0EB]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.05, delay: 0.38, ease: LUXURY_EASE }}
              className="block"
            >
              The Art of
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.05, delay: 0.52, ease: LUXURY_EASE }}
              className="block"
            >
              Living <em className="italic font-normal text-[#E5E4E2]">Luxuriously</em>
            </motion.span>
          </span>
        </h1>

        <div className="overflow-hidden mt-8 max-w-xl">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.68, ease: LUXURY_EASE }}
            className="font-sans text-sm sm:text-[15px] font-light leading-relaxed text-[#F5F0EB]/80"
          >
            A curated destination where elegance meets excellence—uniting rare
            timepieces, coachbuilt automobiles, haute couture, and sovereign
            fragrances.
          </motion.p>
        </div>

        {/* Kinetic Magnetic Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.85, ease: LUXURY_EASE }}
          className="mt-12"
        >
          <button
            ref={buttonRef}
            type="button"
            onClick={scrollToShowcase}
            onPointerMove={handleMagneticMove}
            onPointerLeave={handleMagneticLeave}
            style={{
              transform: `translate3d(${magnetic.x}px, ${magnetic.y}px, 0)`,
            }}
            className="group relative overflow-hidden cursor-pointer inline-flex items-center gap-4 border border-[#C6A87C]/50 bg-[#141417]/75 backdrop-blur-md px-8 py-4 font-sans text-[11px] uppercase tracking-[0.24em] text-[#F5F0EB] transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#C6A87C]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-[#C6A87C] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
            />
            <span className="relative z-10 transition-colors duration-500 group-hover:text-[#0B0B0D]">
              Enter The Showcase
            </span>
            <ArrowDownRight
              className="relative z-10 h-4 w-4 text-[#C6A87C] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#0B0B0D] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              strokeWidth={1.25}
            />
          </button>
        </motion.div>
      </motion.div>

      {/* Minimal Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 1.1, ease: LUXURY_EASE }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.28em] text-[#A39B90]">
          Scroll
        </span>
        <div className="h-8 w-[1px] bg-gradient-to-b from-[#C6A87C] to-transparent" />
      </motion.div>
    </section>
  );
}
