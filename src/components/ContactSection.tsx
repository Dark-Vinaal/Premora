"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Globe,
  Link2,
  LucideIcon,
} from "lucide-react";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ContactChannel {
  title: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    title: "LinksHub",
    subtitle: "All platforms & socials",
    href: "https://darkxzz.netlify.app/",
    icon: Link2,
  },
  {
    title: "Portfolio",
    subtitle: "Projects & engineering",
    href: "https://vinaalr.netlify.app/",
    icon: Briefcase,
  },
  {
    title: "GitHub",
    subtitle: "@Dark-Vinaal",
    href: "https://github.com/Dark-Vinaal",
    icon: Code2,
  },
  {
    title: "LinkedIn",
    subtitle: "Connect professionally",
    href: "https://www.linkedin.com/in/vinaal",
    icon: Globe,
  },
];

function ContactCard({
  channel,
  index,
}: {
  channel: ContactChannel;
  index: number;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const Icon = channel.icon;

  const handlePointerMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <motion.a
      href={channel.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, delay: index * 0.08, ease: LUXURY_EASE }}
      className="group relative flex flex-col justify-between gap-10 border border-[#C6A87C]/20 bg-[#141417]/80 backdrop-blur-md p-7 sm:p-8 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#C6A87C]/60 overflow-hidden"
    >
      {/* Interactive Champagne Gold Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(198, 168, 124, 0.12), transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A87C]/25 bg-[#0B0B0D]/70 text-[#C6A87C] transition-colors duration-500 group-hover:border-[#C6A87C]/60">
          <Icon className="h-4 w-4" strokeWidth={1.25} />
        </span>

        <ArrowUpRight
          className="h-4 w-4 text-[#8C857B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#C6A87C] group-hover:translate-x-1 group-hover:-translate-y-1"
          strokeWidth={1.25}
        />
      </div>

      <div className="relative z-10">
        <h3 className="font-serif text-2xl sm:text-[26px] font-light text-[#F5F0EB] group-hover:text-[#E5E4E2] transition-colors">
          {channel.title}
          <span className="sr-only"> (opens in a new tab)</span>
        </h3>
        <p className="mt-1.5 font-sans text-xs font-light tracking-[0.04em] text-[#A39B90]">
          {channel.subtitle}
        </p>
      </div>
    </motion.a>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full scroll-mt-24 border-t border-[#C6A87C]/20 bg-[#0B0B0D] pt-14 pb-24 md:pt-20 md:pb-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 border-b border-[#C6A87C]/20 pb-10 mb-14">
          <div>
            <div className="overflow-hidden mb-3">
              <motion.p
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]"
              >
                CONNECT &amp; INQUIRIES
              </motion.p>
            </div>
            <h2
              id="contact-heading"
              className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.015em] text-[#F5F0EB]"
            >
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.95, ease: LUXURY_EASE }}
                  className="block"
                >
                  Curated by{" "}
                  <em className="italic font-normal text-[#C6A87C]">
                    PREMORA & Co.
                  </em>
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, delay: 0.15, ease: LUXURY_EASE }}
            className="max-w-md font-sans text-sm font-light leading-relaxed text-[#A39B90]"
          >
            For collaborations, creative direction, web craftsmanship, or
            curated conversations—reach out directly through the channels below.
          </motion.p>
        </div>

        {/* 4 Interactive Hairline Link Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONTACT_CHANNELS.map((channel, index) => (
            <ContactCard
              key={channel.title}
              channel={channel}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
