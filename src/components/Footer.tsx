"use client";

import { CollectionCategory } from "@/data/collections";
import { useLenis } from "@/components/SmoothScrollProvider";

interface FooterProps {
  onSelectCategory?: (category: CollectionCategory | "ALL") => void;
}

const FOOTER_LINKS: { label: string; category: CollectionCategory | "ALL" }[] = [
  { label: "ALL COLLECTIONS", category: "ALL" },
  { label: "HOROLOGY", category: "HOROLOGY" },
  { label: "AUTOMOBILES", category: "AUTOMOBILES" },
  { label: "COUTURE", category: "COUTURE" },
  { label: "PERFUMES", category: "PERFUMES" },
];

export default function Footer({ onSelectCategory }: FooterProps) {
  const lenis = useLenis();

  const handleLinkClick = (category: CollectionCategory | "ALL") => {
    onSelectCategory?.(category);
    if (lenis) {
      lenis.scrollTo("#curated-grid", { offset: -72 });
    } else {
      const grid = document.querySelector("#curated-grid");
      if (grid) {
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative w-full border-t border-[#C6A87C]/20 bg-[#0B0B0D] pt-24 pb-14">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col items-center text-center">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#C6A87C] mb-6">
            GENEVA • PARIS • MILAN • LONDON
          </p>

          <a
            href="#top"
            onClick={handleBackToTop}
            className="font-serif text-5xl sm:text-7xl md:text-8xl font-light tracking-[0.22em] text-[#F5F0EB] hover:text-[#C6A87C] transition-colors duration-700"
          >
            PREMORA
          </a>

          <p className="mt-6 max-w-lg font-sans text-xs sm:text-sm font-light leading-relaxed text-[#A39B90]">
            Premora is a curated showcase of the world&apos;s most exclusive and
            prestigious brands—where rarity, style, and the art of living
            luxuriously converge.
          </p>
        </div>

        {/* Navigation Row */}
        <nav
          aria-label="Footer Collection Links"
          className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-y border-[#C6A87C]/15 py-6"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.category)}
              className="cursor-pointer font-sans text-[11px] uppercase tracking-[0.22em] text-[#A39B90] hover:text-[#F5F0EB] transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A39B90]">
            &copy; 2026 PREMORA. ALL RIGHTS RESERVED.
          </span>
          <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A39B90]">
            QUIET LUXURY EDITORIAL ARCHIVE
          </span>
        </div>
      </div>
    </footer>
  );
}
