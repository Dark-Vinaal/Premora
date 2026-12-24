"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  CollectionCategory,
  MAISON_PILLARS,
  MaisonPillar,
} from "@/data/collections";

gsap.registerPlugin(ScrollTrigger);

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HorizontalShowcaseProps {
  onSelectCategory?: (category: CollectionCategory) => void;
}

function PillarCard({
  pillar,
  onSelect,
}: {
  pillar: MaisonPillar;
  onSelect: (category: CollectionCategory) => void;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <article
      onClick={() => onSelect(pillar.category)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="group relative flex flex-col justify-between flex-shrink-0 w-[84vw] sm:w-[70vw] md:w-[52vw] lg:w-[42vw] snap-start cursor-pointer border border-[#C6A87C]/20 bg-[#141417]/80 backdrop-blur-md transition-colors duration-500 hover:border-[#C6A87C]/50 overflow-hidden"
    >
      {/* Interactive Champagne Gold Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, rgba(198, 168, 124, 0.11), transparent 60%)`,
        }}
      />

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0D]">
        <img
          src={pillar.image}
          alt={`${pillar.title} ${pillar.italicWord}`}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
        <span className="absolute top-5 left-5 z-10 font-sans text-[10px] uppercase tracking-[0.26em] text-[#C6A87C] bg-[#0B0B0D]/80 backdrop-blur-sm border border-[#C6A87C]/25 px-3 py-1.5 tabular-nums">
          {pillar.number} — {pillar.subtitle}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#F5F0EB]">
              {pillar.title}{" "}
              <em className="italic font-normal text-[#E5E4E2]">
                {pillar.italicWord}
              </em>
            </h3>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-[#C6A87C] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.25}
            />
          </div>
          <p className="mt-4 font-sans text-sm font-light leading-relaxed text-[#A39B90]">
            {pillar.description}
          </p>
        </div>

        <div className="border-t border-[#C6A87C]/15 pt-4">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#C6A87C]/90 truncate">
            {pillar.maisonList}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function HorizontalShowcase({
  onSelectCategory,
}: HorizontalShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getScrollAmount = () => {
        return -(track.scrollWidth - window.innerWidth);
      };

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 600)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      setActiveSlide(0);
      return;
    }
    const progress = track.scrollLeft / maxScroll;
    const idx = Math.round(progress * (MAISON_PILLARS.length - 1));
    setActiveSlide(Math.max(0, Math.min(MAISON_PILLARS.length - 1, idx)));
  };

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - 24,
        behavior: "smooth",
      });
    }
  };

  const handlePillarClick = (category: CollectionCategory) => {
    onSelectCategory?.(category);
    const grid = document.querySelector("#curated-grid");
    if (grid) {
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="maison-edit"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0B0B0D] py-24 md:py-0"
    >
      {/* Desktop Pinned Header Overlay */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 md:pt-28 md:pb-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#C6A87C]/20 pb-6">
          <div>
            <div className="overflow-hidden mb-2">
              <motion.p
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#C6A87C]"
              >
                THE MAISON EDIT
              </motion.p>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.01em] text-[#F5F0EB]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, ease: LUXURY_EASE }}
                  className="block"
                >
                  Four Pillars of{" "}
                  <em className="italic font-normal">Rarity</em>
                </motion.span>
              </span>
            </h2>
          </div>
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#A39B90]">
            CURATED ACROSS GENEVA, PARIS &amp; MARANELLO
          </p>
        </div>
      </div>

      {/* Horizontal Track on Desktop / Horizontal Scroll-Snap on Mobile */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="flex flex-row gap-6 md:gap-10 px-6 md:px-12 lg:px-16 pt-10 md:pt-8 md:pb-24 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none will-change-transform"
      >
        {MAISON_PILLARS.map((pillar) => (
          <PillarCard
            key={pillar.id}
            pillar={pillar}
            onSelect={handlePillarClick}
          />
        ))}

        {/* Trailing spacer on desktop for clean end alignment */}
        <div className="hidden md:block shrink-0 w-12" aria-hidden="true" />
      </div>

      {/* Mobile Swipe Indicator Dots (< md) */}
      <div
        aria-label="Maison pillar slides"
        className="mt-6 flex md:hidden items-center justify-center gap-3 px-6"
      >
        {MAISON_PILLARS.map((pillar, idx) => {
          const isActive = idx === activeSlide;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View pillar ${idx + 1}: ${pillar.title} ${pillar.italicWord}`}
              aria-current={isActive ? "true" : undefined}
              className={`cursor-pointer h-[2px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? "w-8 bg-[#C6A87C]" : "w-3 bg-[#C6A87C]/30"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
