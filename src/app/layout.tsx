import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PREMORA — The Art of Living Luxuriously",
  description:
    "Premora is a curated showcase of the world's most exclusive and prestigious brands. Here, elegance meets excellence—featuring elite perfumes, iconic automobiles, and premium lifestyle essentials that define sophistication.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} bg-[#0B0B0D] text-[#F5F0EB]`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0B0B0D] text-[#F5F0EB] font-sans antialiased selection:bg-[#C6A87C]/25 selection:text-[#F5F0EB]"
      >
        {/* Fixed subtle film grain overlay across the viewport */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[90] opacity-70"
        />
        {children}
      </body>
    </html>
  );
}
