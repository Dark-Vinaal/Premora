"use client";

import { MARQUEE_BRANDS } from "@/data/collections";

export default function BrandMarquee() {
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
                <span className="font-sans text-[11px] font-normal uppercase tracking-[0.28em] text-[#8C857B] hover:text-[#F5F0EB] transition-colors duration-300 px-6 sm:px-8 whitespace-nowrap">
                  {brand}
                </span>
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
