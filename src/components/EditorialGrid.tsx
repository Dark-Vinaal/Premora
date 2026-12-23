"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  COLLECTIONS,
  CollectionCategory,
  CollectionItem,
} from "@/data/collections";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FILTER_TABS: { label: string; value: CollectionCategory | "ALL" }[] = [
  { label: "ALL", value: "ALL" },
  { label: "HOROLOGY", value: "HOROLOGY" },
  { label: "AUTOMOBILES", value: "AUTOMOBILES" },
  { label: "COUTURE", value: "COUTURE" },
  { label: "PERFUMES", value: "PERFUMES" },
];

interface EditorialGridProps {
  activeCategory: CollectionCategory | "ALL";
  onCategoryChange: (category: CollectionCategory | "ALL") => void;
  onSelectItem: (item: CollectionItem) => void;
}

function CollectionCard({
  item,
  index,
  isWide,
  onSelect,
}: {
  item: CollectionItem;
  index: number;
  isWide: boolean;
  onSelect: (item: CollectionItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const aspectClass =
    item.aspect === "landscape" ? "aspect-[16/10]" : "aspect-[4/5]";

  return (
    <motion.article
      ref={cardRef}
      onClick={() => onSelect(item)}
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      initial={{ clipPath: "inset(14% 0% 0% 0%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.95,
        delay: (index % 3) * 0.08,
        ease: LUXURY_EASE,
      }}
      className={`group relative cursor-pointer flex flex-col justify-between h-full ${
        isWide ? "md:col-span-2" : "col-span-1"
      }`}
    >
      {/* Image Frame with Parallax Depth & Spotlight */}
      <div
        className={`relative w-full overflow-hidden border border-[#C6A87C]/20 bg-[#141417] ${aspectClass}`}
      >
        <motion.div
          style={{ y: parallaxY }}
          className="h-full w-full scale-[1.1] will-change-transform"
        >
          <img
            src={item.image}
            alt={`${item.brand} — ${item.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 brightness-95"
          />
        </motion.div>

        {/* Dark Gradient Vignette Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />

        {/* Interactive Champagne Gold Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(198, 168, 124, 0.12), transparent 60%)`,
          }}
        />

        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#F5F0EB] bg-[#0B0B0D]/80 backdrop-blur-md border border-[#C6A87C]/25 px-3 py-1">
            {item.category}
          </span>
        </div>

        <div className="absolute bottom-4 right-4 z-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <span className="inline-flex h-9 w-9 items-center justify-center border border-[#C6A87C]/50 bg-[#0B0B0D]/85 backdrop-blur-md text-[#C6A87C]">
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
          </span>
        </div>
      </div>

      {/* Strict Baseline Metadata Footer */}
      <div className="mt-5 flex flex-1 items-start justify-between gap-4 border-b border-[#C6A87C]/15 pb-5">
        <div className="flex flex-col justify-between h-full">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6A87C]">
              {item.brand}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-[26px] font-light leading-snug text-[#F5F0EB] group-hover:text-[#E5E4E2] transition-colors">
              {item.title}
            </h3>
            <p className="mt-1 font-sans text-xs font-light text-[#8C857B]">
              {item.subtitle}
            </p>
          </div>
          <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.22em] text-[#8C857B]/85">
            {item.rarityTier}
          </p>
        </div>

        <div className="text-right shrink-0">
          <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8C857B] tabular-nums">
            {item.year}
          </span>
          <span className="mt-1.5 block font-sans text-xs tracking-[0.08em] text-[#F5F0EB] tabular-nums">
            {item.estimatedValue}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function EditorialGrid({
  activeCategory,
  onCategoryChange,
  onSelectItem,
}: EditorialGridProps) {
  const filteredItems =
    activeCategory === "ALL"
      ? COLLECTIONS
      : COLLECTIONS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="curated-grid"
      className="relative w-full bg-[#0B0B0D] py-28 sm:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header & Animated Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 border-b border-[#C6A87C]/20 pb-8 mb-14 sm:mb-20">
          <div>
            <div className="overflow-hidden mb-3">
              <motion.p
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#C6A87C]"
              >
                CURATED ARCHIVE
              </motion.p>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.015em] text-[#F5F0EB]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, ease: LUXURY_EASE }}
                  className="block"
                >
                  Objects of{" "}
                  <em className="italic font-normal">Distinction</em>
                </motion.span>
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-2 sm:gap-4"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(tab.value)}
                  className={`relative cursor-pointer px-4 py-2.5 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] border transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "border-[#C6A87C]/50 bg-[#141417] text-[#F5F0EB]"
                      : "border-[#C6A87C]/15 bg-transparent text-[#8C857B] hover:border-[#C6A87C]/40 hover:text-[#F5F0EB]"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeFilter"
                      transition={{ duration: 0.55, ease: LUXURY_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C6A87C]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 items-stretch">
          {filteredItems.map((item, idx) => {
            const isWide =
              item.aspect === "landscape" && activeCategory === "ALL";
            return (
              <CollectionCard
                key={item.id}
                item={item}
                index={idx}
                isWide={isWide}
                onSelect={onSelectItem}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
