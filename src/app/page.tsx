"use client";

import { useState } from "react";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Preloader from "@/components/Preloader";
import ScrollProgressRail from "@/components/ScrollProgressRail";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandMarquee from "@/components/BrandMarquee";
import PhilosophyManifesto from "@/components/PhilosophyManifesto";
import HorizontalShowcase from "@/components/HorizontalShowcase";
import EditorialGrid from "@/components/EditorialGrid";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import PieceDetailDrawer from "@/components/PieceDetailDrawer";
import Footer from "@/components/Footer";
import { CollectionCategory, CollectionItem } from "@/data/collections";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<
    CollectionCategory | "ALL"
  >("ALL");
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen w-full overflow-x-hidden bg-[#0B0B0D]">
        <Preloader />
        <ScrollProgressRail />
        <Navbar />

        <main className="relative flex flex-col bg-[#0B0B0D]">
          <Hero />
          <BrandMarquee onSelectCategory={setActiveCategory} />
          <PhilosophyManifesto />
          <HorizontalShowcase onSelectCategory={setActiveCategory} />
          <EditorialGrid
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectItem={setSelectedItem}
          />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer onSelectCategory={setActiveCategory} />

        <PieceDetailDrawer
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      </div>
    </SmoothScrollProvider>
  );
}
