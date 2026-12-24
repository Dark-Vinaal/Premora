"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { CollectionItem } from "@/data/collections";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PieceDetailDrawerProps {
  item: CollectionItem | null;
  onClose: () => void;
}

export default function PieceDetailDrawer({
  item,
  onClose,
}: PieceDetailDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;

    // Store trigger element to restore focus on close
    triggerElementRef.current = document.activeElement as HTMLElement | null;

    // Focus close button inside drawer on open
    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !panelRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !panelRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      triggerElementRef.current?.focus?.();
      triggerElementRef.current = null;
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-piece-title"
          className="fixed inset-0 z-[80] flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0B0D]/80 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            ref={panelRef}
            key="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#C6A87C]/25 bg-[#141417]/95 backdrop-blur-md text-[#F5F0EB]"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#C6A87C]/20 bg-[#141417]/90 backdrop-blur-md px-6 sm:px-10 py-5">
              <div className="flex items-center gap-3">
                <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#C6A87C]">
                  {item.category}
                </span>
                <span className="text-[#C6A87C]/40">/</span>
                <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A39B90] tabular-nums">
                  {item.year}
                </span>
                <span className="text-[#C6A87C]/40 hidden sm:inline">/</span>
                <span className="hidden sm:inline font-sans text-[10px] uppercase tracking-[0.22em] text-[#E5E4E2]/80">
                  {item.rarityTier}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close detail view"
                className="cursor-pointer inline-flex h-9 w-9 items-center justify-center border border-[#C6A87C]/25 text-[#F5F0EB] hover:border-[#C6A87C] hover:text-[#C6A87C] focus-visible:border-[#C6A87C] focus-visible:outline-none transition-colors"
              >
                <X className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>

            {/* Hero Image */}
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0B0B0D] border-b border-[#C6A87C]/15">
              <img
                src={item.image}
                alt={`${item.brand} ${item.title}`}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-transparent to-transparent opacity-60" />
            </div>

            {/* Content Body */}
            <div className="flex flex-1 flex-col gap-8 px-6 sm:px-10 py-8 sm:py-10">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#C6A87C]">
                  {item.brand}
                </p>
                <h2
                  id="drawer-piece-title"
                  className="mt-2 font-serif text-3xl sm:text-5xl font-light leading-[1.08] text-[#F5F0EB]"
                >
                  {item.title}
                </h2>
                <p className="mt-2 font-serif italic text-lg text-[#E5E4E2]/80">
                  {item.subtitle}
                </p>
              </div>

              {/* Estimated Value & Rarity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#C6A87C]/20 py-6">
                <div>
                  <span className="block font-sans text-[10px] uppercase tracking-[0.24em] text-[#A39B90]">
                    Estimated Valuation
                  </span>
                  <span className="mt-1.5 block font-serif text-2xl font-normal text-[#F5F0EB] tabular-nums">
                    {item.estimatedValue}
                  </span>
                </div>
                <div>
                  <span className="block font-sans text-[10px] uppercase tracking-[0.24em] text-[#A39B90]">
                    Provenance &amp; Rarity
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-2 font-sans text-xs font-light text-[#C6A87C]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.25} />
                    {item.rarityNote}
                  </span>
                </div>
              </div>

              {/* Editorial Story */}
              <div>
                <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#A39B90] mb-3">
                  Editorial Notes
                </h3>
                <p className="font-sans text-sm font-light leading-relaxed text-[#F5F0EB]/85">
                  {item.story}
                </p>
              </div>

              {/* Specifications Table */}
              <div>
                <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#A39B90] mb-4">
                  Key Specifications
                </h3>
                <div className="border-t border-[#C6A87C]/15">
                  {item.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-[#C6A87C]/15 py-3.5"
                    >
                      <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#A39B90]">
                        {spec.label}
                      </span>
                      <span className="font-sans text-xs sm:text-sm font-normal text-[#F5F0EB] tabular-nums">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curatorial Note Footer */}
              <div className="mt-auto pt-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A39B90] text-center border border-[#C6A87C]/20 bg-[#0B0B0D]/60 py-3.5 px-4">
                  Curated Showcase Archive — Private Acquisition Inquiry Only
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
