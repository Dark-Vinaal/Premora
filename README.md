<div align="center">

<!-- Animated Editorial Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B0B0D,50:141417,100:C6A87C&height=180&section=header&text=PREMORA&fontSize=58&fontColor=F5F0EB&fontAlignY=42&desc=Premium%20Aura%20%E2%80%A2%20Curated%20Luxury%20Showcase&descSize=16&descAlignY=62&descColor=C6A87C&animation=fadeIn" width="100%" alt="Premora Banner" />

<p align="center">
  <em>"Luxury is never loud—it is felt in the weight of a movement, the silence of a grand tourer, and the linger of a rare note."</em>
</p>

<br />

<!-- Shields.io Tech & Status Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16_Static_Export-0B0B0D?style=for-the-badge&logo=nextdotjs&logoColor=C6A87C" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-0B0B0D?style=for-the-badge&logo=typescript&logoColor=C6A87C" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0B0B0D?style=for-the-badge&logo=tailwindcss&logoColor=C6A87C" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-0B0B0D?style=for-the-badge&logo=greensock&logoColor=C6A87C" alt="GSAP" />
  <img src="https://img.shields.io/badge/Framer_Motion-GPU_60fps-0B0B0D?style=for-the-badge&logo=framer&logoColor=C6A87C" alt="Framer Motion" />
</p>

<!-- Shields.io Tech & Status Badges -->

<p align="center">
  <a href="https://github.com/Dark-Vinaal/premora">
    <img src="https://img.shields.io/github/stars/Dark-Vinaal/premora?style=flat-square&color=C6A87C&labelColor=141417" alt="Stars" />
  </a>
  <a href="https://github.com/Dark-Vinaal/premora/network/members">
    <img src="https://img.shields.io/github/forks/Dark-Vinaal/premora?style=flat-square&color=C6A87C&labelColor=141417" alt="Forks" />
  </a>
  <img src="https://img.shields.io/badge/License-MIT-F5F0EB?style=flat-square&labelColor=141417" alt="License" />
</p>

<br />
</div> 

---

## ✦ About Premora

> **Premora** *(short for **Premium Aura**)* is a curated, frontend-only digital sanctuary showcasing the world’s most exclusive and prestigious maisons.

Designed with **quiet luxury restraint**, Premora brings together four pillars of rarity under a single, unhurried editorial experience—zero clutter, zero backend bloat, and pure 60fps choreography:

| Pillar | Curated Houses | Visual Language |
| :--- | :--- | :--- |
| **⌚ Haute Horology** | Patek Philippe • Audemars Piguet • Richard Mille • Rolex • Jacob & Co. | Macro dark-studio dials & tourbillons |
| **🏎️ Iconic Automobiles** | Bugatti • Rolls-Royce • Ferrari • Koenigsegg | Low-angle night & studio reflections |
| **🧥 Haute Couture** | Hermès • Louis Vuitton • Dior • Chanel • Gucci • Prada • Versace • Ralph Lauren | Moody editorial tailoring & leather |
| **✨ Rare Perfumes** | Roja Parfums • Creed • Maison Francis Kurkdjian • Dior Privée | Backlit amber flacons & glass refraction |

---

## 🎨 Design System

Premora strictly avoids harsh pure black (`#000000`) and pure white (`#FFFFFF`) in favor of **Obsidian & Champagne**—giving every viewport tactile depth and warmth.

### Color Palette

<div align="center">

| Swatch | Token | Hex | Role |
| :---: | :--- | :--- | :--- |
| ![#0B0B0D](https://img.shields.io/badge/%20-0B0B0D?style=for-the-badge&color=0B0B0D) | **Deep Obsidian** | `#0B0B0D` | Primary viewport canvas |
| ![#141417](https://img.shields.io/badge/%20-141417?style=for-the-badge&color=141417) | **Charcoal Slate** | `#141417` | Glassmorphic cards & surfaces |
| ![#F5F0EB](https://img.shields.io/badge/%20-F5F0EB?style=for-the-badge&color=F5F0EB) | **Warm Ivory** | `#F5F0EB` | Primary editorial typography |
| ![#8C857B](https://img.shields.io/badge/%20-8C857B?style=for-the-badge&color=8C857B) | **Warm Taupe** | `#8C857B` | Muted metadata & micro-labels |
| ![#C6A87C](https://img.shields.io/badge/%20-C6A87C?style=for-the-badge&color=C6A87C) | **Brushed Champagne** | `#C6A87C` | Hairline borders, accents & progress rails |
| ![#E5E4E2](https://img.shields.io/badge/%20-E5E4E2?style=for-the-badge&color=E5E4E2) | **Platinum** | `#E5E4E2` | Subtle hover luminance shifts |

</div>

### Typography Pairing

```text
DISPLAY / HEADINGS  →  Cormorant Garamond  (300–600 • Regular & Italic)
UI / BODY / NAV     →  Plus Jakarta Sans   (300–500 • Uppercase 0.2em tracking)
ICONOGRAPHY         →  Lucide React        (strokeWidth={1.25} ultra-thin)
```

---

## ⚡ Motion Architecture

Every interaction uses **heavy, deliberate easing** (`cubic-bezier(0.22, 1, 0.36, 1)`) and strictly GPU-accelerated properties (`transform`, `opacity`, `clip-path`).

| Layer | Library | Responsibility |
| :--- | :--- | :--- |
| **Smooth Inertia** | `Lenis` | Silky, weighted page scrolling & anchor glides (`#about`, `#contact`) |
| **Scroll Sequences** | `GSAP + ScrollTrigger` | Pinned horizontal showcase (*The Maison Edit*) & parallax depth |
| **Choreography** | `Framer Motion` | Line-by-line text masks, `layoutId` filter underlines, `AnimatePresence` detail drawer |
| **Micro-Interactions** | Native CSS / Motion | Mouse-tracking champagne spotlight glow & horizontal button fill sweeps |

---

## 🗺️ Architecture Diagram

```mermaid
flowchart TD
    A["src/app/layout.tsx<br/>Fonts • Grain Overlay • Lenis"] --> B["src/app/page.tsx"]
    B --> C["Preloader<br/>Obsidian Curtain & Gold Bar"]
    B --> D["Navbar<br/>PREMORA • ABOUT • CONTACT"]
    B --> E["Hero & BrandMarquee<br/>Parallax Scale & Infinite Ticker"]
    B --> F["HorizontalShowcase<br/>GSAP ScrollTrigger Pinned Gallery"]
    B --> G["EditorialGrid<br/>Category Filters & Spotlight Cards"]
    G --> H["PieceDetailDrawer<br/>Framer Motion AnimatePresence"]
    B --> I["AboutSection #about<br/>Philosophy of Rarity"]
    B --> J["ContactSection #contact<br/>LinksHub • Portfolio • GitHub • LinkedIn"]
    B --> K["Footer<br/>© 2026 PREMORA"]
    L["src/data/collections.ts<br/>Typed Static Curation"] --> F
    L --> G
    L --> H

    style A fill:#141417,stroke:#C6A87C,color:#F5F0EB
    style B fill:#0B0B0D,stroke:#C6A87C,color:#F5F0EB
    style L fill:#141417,stroke:#8C857B,color:#F5F0EB
    style H fill:#141417,stroke:#C6A87C,color:#F5F0EB
```

---

## 📂 Project Structure

<details>
<summary><b>Click to expand folder architecture</b></summary>

```text
premora/
├── public/
│   └── images/                         # High-res studio editorial photography
├── src/
│   ├── app/
│   │   ├── globals.css                 # Tailwind v4 tokens & film grain overlay
│   │   ├── layout.tsx                  # Google Fonts, metadata & hydration guard
│   │   └── page.tsx                    # Main showcase composition
│   ├── components/
│   │   ├── AboutSection.tsx            # Dedicated #about editorial manifesto
│   │   ├── BrandMarquee.tsx            # Infinite prestige house ticker
│   │   ├── ContactSection.tsx          # #contact social & creator cards
│   │   ├── EditorialGrid.tsx           # Filterable showcase grid + spotlight hover
│   │   ├── Footer.tsx                  # Minimalist obsidian footer
│   │   ├── Hero.tsx                    # Full-viewport cinematic hero
│   │   ├── HorizontalShowcase.tsx      # GSAP pinned horizontal scroll gallery
│   │   ├── Navbar.tsx                  # Minimalist sticky header (About / Contact)
│   │   ├── PieceDetailDrawer.tsx       # Slide-over inspection modal
│   │   ├── Preloader.tsx               # Staggered intro curtain
│   │   └── SmoothScrollProvider.tsx    # Lenis smooth scroll wrapper
│   └── data/
│       └── collections.ts              # Typed static showcase catalog
├── next.config.ts                      # output: "export" • images: { unoptimized: true }
├── package.json
└── tsconfig.json
```

</details>

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/Dark-Vinaal/premora.git
cd premora
npm install
```

### 2. Run Locally

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 3. Build Static Export (Zero-Cost Vercel Ready)

```bash
npm run build
```

This compiles the entire application into a lightweight static bundle inside `out/`—requiring **zero server compute** or paid image transformation quotas on Vercel's free Hobby tier.

---

## 🌐 Deployment Pipeline

```mermaid
sequenceDiagram
    participant Dev as Local Dev (Antigravity)
    participant GH as GitHub Repo (main)
    participant V as Vercel Hobby (Free CDN)
    Dev->>GH: git push origin main
    GH->>V: Auto-trigger static build
    V->>V: next build (output: "export")
    V-->>Dev: Live Global HTTPS Deployment
```

<details>
<summary><b>Deployment Configuration (<code>next.config.ts</code>)</b></summary>

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

</details>

> ⭐ If you found this project useful, consider giving it a star and sharing it with fellow developers!

---

## Connect

### Author 

**Vinaal R** 

<p align="center">
  <a href="https://vinaalr.netlify.app/">
    <img src="https://img.shields.io/badge/View_Portfolio-0B0B0D?style=for-the-badge&logo=netlify&logoColor=C6A87C" alt="View Portfolio" />
  </a>
  <a href="https://darkxzz.netlify.app/">
    <img src="https://img.shields.io/badge/Explore_Linktree-0B0B0D?style=for-the-badge&logo=linktree&logoColor=C6A87C" alt="Explore Linktree" />
  </a>
  <a href="https://www.linkedin.com/in/vinaal/">
    <img src="https://img.shields.io/badge/Connect_on_LinkedIn-0B0B0D?style=for-the-badge&logo=linkedin&logoColor=C6A87C" alt="Connect on LinkedIn" />
  </a>
  <a href="https://github.com/Dark-Vinaal">
    <img src="https://img.shields.io/badge/Open_GitHub_Profile-0B0B0D?style=for-the-badge&logo=github&logoColor=C6A87C" alt="Open GitHub Profile" />
  </a>
</p>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:C6A87C,50:141417,100:0B0B0D&height=100&section=footer" width="100%" alt="Premora Footer" />

<div align="center">
  
<sub>© 2026 PREMORA — Engineered with restraint, precision, and quiet luxury.</sub>

</div>