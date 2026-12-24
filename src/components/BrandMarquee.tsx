"use client";

import { CollectionCategory, MARQUEE_BRANDS } from "@/data/collections";
import { useLenis } from "@/components/SmoothScrollProvider";

const BRAND_CATEGORY_MAP: Record<string, CollectionCategory> = {
  "PATEK PHILIPPE": "HOROLOGY",
  "AUDEMARS PIGUET": "HOROLOGY",
  "RICHARD MILLE": "HOROLOGY",
  ROLEX: "HOROLOGY",
  "JACOB & CO.": "HOROLOGY",
  BUGATTI: "AUTOMOBILES",
  "ROLLS-ROYCE": "AUTOMOBILES",
  FERRARI: "AUTOMOBILES",
  KOENIGSEGG: "AUTOMOBILES",
  "HERMÈS": "COUTURE",
  DIOR: "COUTURE",
  CHANEL: "COUTURE",
  "LOUIS VUITTON": "COUTURE",
  VERSACE: "COUTURE",
  "ROJA PARFUMS": "PERFUMES",
  "MAISON FRANCIS KURKDJIAN": "PERFUMES",
};

interface BrandMarqueeProps {
  onSelectCategory?: (category: CollectionCategory) => void;
}

export default function BrandMarquee({ onSelectCategory }: BrandMarqueeProps) {
  const lenis = useLenis();

  const handleBrandClick = (brand: string) => {
    const category = BRAND_CATEGORY_MAP[brand];
    if (category) {
      onSelectCategory?.(category);
    }
    if (lenis) {
      lenis.scrollTo("#curated-grid", { offset: -72 });
    } else {
      const target = document.querySelector("#curated-grid");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      aria-label="Featured Luxury Houses"
      className="relative w-full overflow-hidden border-y border-[#C6A87C]/20 bg-[#0B0B0D] py-6 sm:py-8"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center"
          >
            {MARQUEE_BRANDS.map((brand) => (
              <div key={`${dupIndex}-${brand}`} className="flex items-center">
                <button
                  type="button"
                  tabIndex={dupIndex === 1 ? -1 : undefined}
                  onClick={() => handleBrandClick(brand)}
                  aria-label={`Filter curated archive by ${brand} (${BRAND_CATEGORY_MAP[brand] ?? "ALL"})`}
                  className="cursor-pointer font-sans text-[11px] font-normal uppercase tracking-[0.28em] text-[#A39B90] hover:text-[#F5F0EB] focus-visible:text-[#C6A87C] focus-visible:outline-none transition-colors duration-300 px-6 sm:px-8 whitespace-nowrap"
                >
                  {brand}
                </button>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[#C6A87C]/60"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
