"use client";

import { useEffect, useState } from "react";
import { useLenis } from "@/components/SmoothScrollProvider";

type SectionId = "about" | "contact" | null;

const NAV_LINKS: { label: string; id: "about" | "contact"; href: string }[] = [
  { label: "ABOUT", id: "about", href: "#about" },
  { label: "CONTACT", id: "contact", href: "#contact" },
];

export default function Navbar() {
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const aboutEl = document.getElementById("about");
      const contactEl = document.getElementById("contact");
      const offset = window.innerHeight * 0.35;

      if (contactEl && contactEl.getBoundingClientRect().top <= offset) {
        setActiveSection("contact");
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= offset) {
        setActiveSection("about");
      } else {
        setActiveSection(null);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTarget = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    if (href === "#top") {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (lenis) {
      lenis.scrollTo(href, { offset: -72 });
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "bg-[#0B0B0D]/80 backdrop-blur-md border-b border-[#C6A87C]/20 py-4"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-12 lg:px-16">
        {/* Left Wordmark */}
        <a
          href="#top"
          onClick={(e) => scrollToTarget(e, "#top")}
          className="font-serif text-2xl sm:text-[26px] font-normal tracking-[0.28em] text-[#F5F0EB] hover:text-[#C6A87C] transition-colors duration-500"
        >
          PREMORA
        </a>

        {/* Right Navigation Links */}
        <nav aria-label="Primary Navigation" className="flex items-center gap-7 sm:gap-10">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToTarget(e, item.href)}
                className={`group relative py-1 font-sans text-[11px] font-normal uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive
                    ? "text-[#C6A87C]"
                    : "text-[#8C857B] hover:text-[#F5F0EB]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1px] w-full origin-left bg-[#C6A87C] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
