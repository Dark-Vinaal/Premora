export type CollectionCategory =
  | "HOROLOGY"
  | "AUTOMOBILES"
  | "COUTURE"
  | "PERFUMES";

export interface CollectionSpec {
  label: string;
  value: string;
}

export interface CollectionItem {
  id: string;
  brand: string;
  title: string;
  subtitle: string;
  category: CollectionCategory;
  year: string;
  rarityTier: string;
  estimatedValue: string;
  rarityNote: string;
  story: string;
  image: string;
  aspect: "portrait" | "landscape";
  featured?: boolean;
  specs: CollectionSpec[];
}

export interface MaisonPillar {
  id: string;
  number: string;
  category: CollectionCategory;
  title: string;
  italicWord: string;
  subtitle: string;
  description: string;
  maisonList: string;
  image: string;
}

export interface HeritageStat {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const HERITAGE_STATS: HeritageStat[] = [
  {
    value: 16,
    suffix: "+",
    label: "ICONIC MAISONS",
    detail: "Geneva, Paris, Milan & Maranello",
  },
  {
    value: 4,
    suffix: "",
    label: "PILLARS OF LUXURY",
    detail: "Horology, Automobiles, Couture & Parfums",
  },
  {
    value: 100,
    suffix: "%",
    label: "RARE EDITIONS",
    detail: "Application & Atelier-Only Pieces",
  },
  {
    value: 185,
    suffix: "+",
    label: "ATELIER CRAFT HOURS",
    detail: "Minimum Hand-Finishing Per Commission",
  },
];

export const MAISON_PILLARS: MaisonPillar[] = [
  {
    id: "pillar-horology",
    number: "01",
    category: "HOROLOGY",
    title: "Haute",
    italicWord: "Horology",
    subtitle: "PERPETUAL COMPLICATIONS",
    description:
      "Hand-finished calibres, flying tourbillons, and grand complications forged in Geneva and Le Brassus for collectors who measure time in generations.",
    maisonList: "Patek Philippe • Audemars Piguet • Richard Mille • Rolex • Jacob & Co.",
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "pillar-automobiles",
    number: "02",
    category: "AUTOMOBILES",
    title: "Iconic",
    italicWord: "Automobiles",
    subtitle: "COACHBUILT GRAND TOURERS",
    description:
      "Sculpted carbon-fiber silhouettes and naturally aspirated symphonies engineered in limited-series ateliers for effortless velocity.",
    maisonList: "Bugatti • Rolls-Royce • Ferrari • Koenigsegg",
    image:
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "pillar-couture",
    number: "03",
    category: "COUTURE",
    title: "Haute",
    italicWord: "Couture",
    subtitle: "ATELIER SAVOIR-FAIRE",
    description:
      "Architectural tailoring, hand-loomed cashmeres, and heritage leathercraft born in the storied salons of Paris and Milan.",
    maisonList: "Hermès • Louis Vuitton • Chanel • Versace • Dior",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "pillar-perfumes",
    number: "04",
    category: "PERFUMES",
    title: "Rare",
    italicWord: "Perfumes",
    subtitle: "EXTRAIT DE PARFUM",
    description:
      "Aged oud, Grasse May rose, and smoky iris macerated in crystal flacons—olfactory signatures reserved for the discerning few.",
    maisonList: "Roja Parfums • Creed • Maison Francis Kurkdjian • Dior Privé",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1400&q=85",
  },
];

export const MARQUEE_BRANDS: string[] = [
  "PATEK PHILIPPE",
  "AUDEMARS PIGUET",
  "RICHARD MILLE",
  "ROLEX",
  "JACOB & CO.",
  "BUGATTI",
  "ROLLS-ROYCE",
  "FERRARI",
  "KOENIGSEGG",
  "HERMÈS",
  "DIOR",
  "CHANEL",
  "LOUIS VUITTON",
  "VERSACE",
  "ROJA PARFUMS",
  "MAISON FRANCIS KURKDJIAN",
];

export const COLLECTIONS: CollectionItem[] = [
  // ── HAUTE HOROLOGY (5 pieces) ──
  {
    id: "patek-grandmaster",
    brand: "PATEK PHILIPPE",
    title: "Grandmaster Chime Ref. 6300G",
    subtitle: "Reversible Double-Face Haute Horlogerie",
    category: "HOROLOGY",
    year: "2025",
    rarityTier: "APPLICATION PIECE",
    estimatedValue: "$3,250,000",
    rarityNote: "Application Piece — Fewer than 12 delivered annually",
    story:
      "Crafted in 18k white gold with a hand-guilloché hobnail pattern, the Grandmaster Chime unites twenty complications across two independent dials, including five acoustic chiming modes.",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    featured: true,
    specs: [
      { label: "Calibre", value: "300 GS AL 36-750 QIS FUS IRM" },
      { label: "Case", value: "47.7 mm 18k White Gold" },
      { label: "Components", value: "1,366 Hand-Finished Parts" },
      { label: "Power Reserve", value: "72 Hours (Movement)" },
    ],
  },
  {
    id: "ap-royal-oak-openworked",
    brand: "AUDEMARS PIGUET",
    title: "Royal Oak Double Balance Wheel",
    subtitle: "Black Ceramic Openworked",
    category: "HOROLOGY",
    year: "2025",
    rarityTier: "BOUTIQUE ALLOCATION",
    estimatedValue: "$195,000",
    rarityNote: "Boutique Exclusive Allocation",
    story:
      "Hand-sintered black ceramic houses an architectural openworked calibre featuring two balance wheels and two hairsprings on the same axis for heightened chronometric precision.",
    image:
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Calibre", value: "3132 Selfwinding Openworked" },
      { label: "Case", value: "41 mm Black Ceramic & Rose Gold" },
      { label: "Water Resistance", value: "50 Meters" },
      { label: "Finishing", value: "Hand-Beveled Bridges" },
    ],
  },
  {
    id: "richard-mille-rm11",
    brand: "RICHARD MILLE",
    title: "RM 11-03 Automatic Flyback",
    subtitle: "Carbon TPT & Grade 5 Titanium Chronograph",
    category: "HOROLOGY",
    year: "2024",
    rarityTier: "LIMITED SERIES",
    estimatedValue: "$480,000",
    rarityNote: "Discontinued Atelier Reference",
    story:
      "Engineered like a Formula 1 chassis for the wrist, the RM 11-03 pairs a skeletonized Grade 5 titanium movement with a variable-geometry rotor and flyback chronograph.",
    image:
      "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Calibre", value: "RMAC3 Skeletonized Flyback" },
      { label: "Case", value: "Carbon TPT / Titanium" },
      { label: "Complications", value: "Annual Calendar & 12h Totalizer" },
      { label: "Power Reserve", value: "55 Hours (Twin Barrel)" },
    ],
  },
  {
    id: "rolex-daytona-le-mans",
    brand: "ROLEX",
    title: "Cosmograph Daytona 100th Le Mans",
    subtitle: "18k White Gold Paul Newman Sub-Dials",
    category: "HOROLOGY",
    year: "2024",
    rarityTier: "OFF-CATALOG EDITION",
    estimatedValue: "$265,000",
    rarityNote: "Secret Atelier Production — One-Year Run",
    story:
      "Featuring a sapphire caseback revealing Calibre 4132 and a red ceramic '100' on the Cerachrom bezel, this commemorative Daytona bridges endurance racing heritage with modern Geneva mastery.",
    image:
      "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Calibre", value: "4132 Perpetual 24h Chronograph" },
      { label: "Case", value: "40 mm 18k White Gold" },
      { label: "Bezel", value: "Monobloc Black Cerachrom" },
      { label: "Chronometry", value: "Superlative (-2/+2 sec/day)" },
    ],
  },
  {
    id: "jacob-bugatti-chiron",
    brand: "JACOB & CO.",
    title: "Bugatti Chiron Tourbillon",
    subtitle: "Working W16 Engine Automaton & 30° Tourbillon",
    category: "HOROLOGY",
    year: "2025",
    rarityTier: "NUMBERED EDITION",
    estimatedValue: "$380,000",
    rarityNote: "Limited to 126 Pieces in Black Titanium",
    story:
      "Beneath a single block of sapphire crystal, sixteen miniature pistons pump in a working W16 crankshaft automaton alongside a 30-degree inclined flying tourbillon.",
    image:
      "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Calibre", value: "JCAM37 Manual-Wind" },
      { label: "Components", value: "578 Hand-Assembled Parts" },
      { label: "Automaton", value: "16-Piston Crankshaft & Twin Turbos" },
      { label: "Power Reserve", value: "60 Hours" },
    ],
  },

  // ── ICONIC AUTOMOBILES (4 pieces) ──
  {
    id: "bugatti-tourbillon",
    brand: "BUGATTI",
    title: "Tourbillon V16 Hybrid",
    subtitle: "Molsheim Coachbuilt Hypercar",
    category: "AUTOMOBILES",
    year: "2026",
    rarityTier: "ATELIER COMMISSION",
    estimatedValue: "$4,600,000",
    rarityNote: "Limited to 250 Examples Worldwide",
    story:
      "Sculpted around a naturally aspirated 8.3-liter V16 paired with three electric motors, its instrument cluster is hand-assembled by Swiss watchmakers in solid titanium and sapphire.",
    image:
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1400&q=85",
    aspect: "landscape",
    featured: true,
    specs: [
      { label: "Powertrain", value: "8.3L NA V16 + Tri-Motor Hybrid" },
      { label: "Total Output", value: "1,800 PS (9,000 RPM Redline)" },
      { label: "0–100 km/h", value: "2.0 Seconds" },
      { label: "Cluster", value: "Swiss Mechanical Skeletonized Gauge" },
    ],
  },
  {
    id: "rolls-royce-spectre",
    brand: "ROLLS-ROYCE",
    title: "Spectre Black Badge",
    subtitle: "Bespoke Electric Ultra-Luxury Coupé",
    category: "AUTOMOBILES",
    year: "2026",
    rarityTier: "PRIVATE OFFICE",
    estimatedValue: "$540,000",
    rarityNote: "Commissioned via Goodwood Private Office",
    story:
      "Finished in Obsidian Metallic with Starlight Doors containing 4,796 illuminated perforations, Spectre delivers whisper-silent torque wrapped in lambswool and open-pore Canadel paneling.",
    image:
      "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1400&q=85",
    aspect: "landscape",
    specs: [
      { label: "Architecture", value: "All-Aluminum Spaceframe" },
      { label: "Power", value: "577 hp / 900 Nm Instant Torque" },
      { label: "0–60 mph", value: "4.4 Seconds" },
      { label: "Interior", value: "5,500+ Starlight Fascia Nodes" },
    ],
  },
  {
    id: "ferrari-daytona-sp3",
    brand: "FERRARI",
    title: "Daytona SP3 Icona",
    subtitle: "Mid-Rear Naturally Aspirated V12",
    category: "AUTOMOBILES",
    year: "2025",
    rarityTier: "ICONA SERIES",
    estimatedValue: "$2,450,000",
    rarityNote: "1 of 599 Client-Invited Allocations",
    story:
      "Paying homage to the 1967 24 Hours of Daytona podium sweep, the Daytona SP3 wraps Maranello's purest 840 CV atmospheric V12 in a wraparound carbon-composite targa silhouette.",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=85",
    aspect: "landscape",
    specs: [
      { label: "Engine", value: "6.5L F140HC Naturally Aspirated V12" },
      { label: "Output", value: "840 CV @ 9,250 RPM" },
      { label: "Chassis", value: "F1-Derived Carbon Composite Tub" },
      { label: "Top Speed", value: "> 340 km/h" },
    ],
  },
  {
    id: "koenigsegg-jesko-absolut",
    brand: "KOENIGSEGG",
    title: "Jesko Absolut",
    subtitle: "Low-Drag Megacar in Exposed Carbon",
    category: "AUTOMOBILES",
    year: "2025",
    rarityTier: "MEGACAR EDITION",
    estimatedValue: "$3,400,000",
    rarityNote: "Hand-Built in Ängelholm — Sold Out",
    story:
      "Stripped of active rear wings for an ultra-low 0.278 drag coefficient, the Jesko Absolut channels 1,600 hp through a nine-speed Light Speed Transmission with near-zero shift time.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85",
    aspect: "landscape",
    specs: [
      { label: "Powertrain", value: "5.0L Twin-Turbo V8 (E85)" },
      { label: "Output", value: "1,600 hp / 1,500 Nm" },
      { label: "Transmission", value: "9-Speed Light Speed (LST)" },
      { label: "Dry Weight", value: "1,290 kg" },
    ],
  },

  // ── RARE PERFUMES (4 pieces) ──
  {
    id: "roja-haute-luxe",
    brand: "ROJA PARFUMS",
    title: "Haute Luxe Extrait",
    subtitle: "24k Gold Leaf Infused Chypre Floral",
    category: "PERFUMES",
    year: "2025",
    rarityTier: "BESPOKE FLACON",
    estimatedValue: "$3,500",
    rarityNote: "Limited to 500 Hand-Numbered Bottles Yearly",
    story:
      "Originally blended solely for Roja Dove's personal collection, this opulent chypre layers Grasse May rose, jasmine, and Florentine orris over aged Siam benzoin and oakmoss.",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    featured: true,
    specs: [
      { label: "Concentration", value: "40% Pure Extrait de Parfum" },
      { label: "Key Notes", value: "May Rose, Orris, Benzoin, Oakmoss" },
      { label: "Presentation", value: "24k Gold Leaf Suspension" },
      { label: "Volume", value: "100 ml Crystal Flacon" },
    ],
  },
  {
    id: "creed-aventus-absolu",
    brand: "CREED",
    title: "Absolu Aventus",
    subtitle: "Triple-Aged Citrus, Cardamom & Vetiver",
    category: "PERFUMES",
    year: "2025",
    rarityTier: "MILLÉSIME RESERVE",
    estimatedValue: "$580",
    rarityNote: "Small-Batch Heritage Maceration",
    story:
      "A nocturnal reinterpretation of the house icon, balancing luminous Calabrian grapefruit and zesty bergamot against smoky Haitian vetiver, cinnamon bark, and dark patchouli.",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Olfactory Family", value: "Woody Chypre" },
      { label: "Top Notes", value: "Grapefruit, Bergamot, Blackcurrant" },
      { label: "Base Notes", value: "Haitian Vetiver, Ambroxan, Musk" },
      { label: "Volume", value: "75 ml Matte Obsidian Glass" },
    ],
  },
  {
    id: "mfk-baccarat-540-extrait",
    brand: "MAISON FRANCIS KURKDJIAN",
    title: "Baccarat Rouge 540 Extrait",
    subtitle: "Bitter Almond, Saffron & Ambergris",
    category: "PERFUMES",
    year: "2025",
    rarityTier: "GRAND EXTRAIT",
    estimatedValue: "$950",
    rarityNote: "Macerated with 24k Gold Powder Heritage",
    story:
      "Intensifying the radiant alchemy of Egyptian grandiflorum jasmine and Moroccan bitter almond, this extrait lingers on skin like molten amber and cedarwood.",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Concentration", value: "35% Extrait de Parfum" },
      { label: "Key Notes", value: "Saffron, Bitter Almond, Cedar" },
      { label: "Craft", value: "Parisian Haute Parfumerie" },
      { label: "Volume", value: "200 ml Lacquered Flacon" },
    ],
  },
  {
    id: "dior-privee-oud-rosewood",
    brand: "DIOR PRIVÉ",
    title: "Oud Rosewood La Collection",
    subtitle: "Creamy Sandalwood & Animalic Agarwood",
    category: "PERFUMES",
    year: "2025",
    rarityTier: "LA COLLECTION PRIVÉE",
    estimatedValue: "$490",
    rarityNote: "30 Montaigne Boutique Exclusive",
    story:
      "Inspired by the resonance of rare stringed instruments, Oud Rosewood contrasts velvety Indian sandalwood and rosewood with a deeply resonant, smoky oud accord.",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Perfumer", value: "François Demachy" },
      { label: "Key Notes", value: "Quince, Rosewood, Sandalwood, Oud" },
      { label: "Origin", value: "Grasse & Paris, France" },
      { label: "Volume", value: "250 ml Trunk-Ready Flacon" },
    ],
  },

  // ── HAUTE COUTURE & LIFESTYLE (4 pieces) ──
  {
    id: "hermes-birkin-faubourg",
    brand: "HERMÈS",
    title: "Birkin 20 Faubourg Sellier",
    subtitle: "Matte Alligator & Sombrero Calfskin",
    category: "COUTURE",
    year: "2025",
    rarityTier: "COLLECTOR GRAIL",
    estimatedValue: "$285,000",
    rarityNote: "Single-Artisan Saddle-Stitched Tribute",
    story:
      "Recreating the historic storefront at 24 Rue du Faubourg Saint-Honoré in miniature architectural leatherwork, complete with striped canvas awnings and a matte alligator clochette.",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    featured: true,
    specs: [
      { label: "Leathers", value: "Matte Alligator, Epsom & Swift" },
      { label: "Hardware", value: "Brushed Palladium" },
      { label: "Dimensions", value: "20 cm Sellier Architecture" },
      { label: "Origin", value: "Pantin Atelier, France" },
    ],
  },
  {
    id: "lv-malle-courrier",
    brand: "LOUIS VUITTON",
    title: "Malle Courrier 110",
    subtitle: "Monogram Eclipse & Ruthenium Lozine",
    category: "COUTURE",
    year: "2025",
    rarityTier: "ASNIÈRES BESPOKE",
    estimatedValue: "$78,000",
    rarityNote: "Hand-Built in Historic Asnières Workshop",
    story:
      "Constructed over a thirty-year-cured poplar wood frame, reinforced with hand-nailed ruthenium brass corners and a custom-fitted suede watch and fragrance interior.",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Frame", value: "30-Year Cured French Poplar" },
      { label: "Exterior", value: "Monogram Eclipse Coated Canvas" },
      { label: "Lock", value: "Unpickable 5-Tumbler Brass Lock" },
      { label: "Origin", value: "Asnières-sur-Seine, France" },
    ],
  },
  {
    id: "chanel-haute-couture",
    brand: "CHANEL",
    title: "31 Rue Cambon Tweed Tailleur",
    subtitle: "Lesage Embroidered Silk & Wool",
    category: "COUTURE",
    year: "2026",
    rarityTier: "HAUTE COUTURE",
    estimatedValue: "$92,000",
    rarityNote: "One-of-One Salon Commission",
    story:
      "Hand-woven with obsidian bouclé wool and metallic champagne threads, lined in weighted silk with a signature hand-sewn brass chain at the hem for effortless drape.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Atelier", value: "31 Rue Cambon, Paris" },
      { label: "Embroidery", value: "Maison Lesage Hand-Beaded" },
      { label: "Craft Hours", value: "240 Hours by Petites Mains" },
      { label: "Edition", value: "Bespoke Measurement Only" },
    ],
  },
  {
    id: "versace-atelier-evening",
    brand: "VERSACE ATELIER",
    title: "Oroton Draped Evening Gown",
    subtitle: "Liquid Metallic Mesh & Silk Crepe",
    category: "COUTURE",
    year: "2026",
    rarityTier: "ATELIER MILANO",
    estimatedValue: "$64,000",
    rarityNote: "Custom-Fitted Via Gesù Salon",
    story:
      "Woven from featherlight champagne Oroton metal mesh that flows like liquid gold over sculpted obsidian silk crepe, celebrating Milanese architectural glamour.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85",
    aspect: "portrait",
    specs: [
      { label: "Material", value: "Signature Oroton Mesh & Silk" },
      { label: "Atelier", value: "Via Gesù 12, Milan" },
      { label: "Craft Hours", value: "190 Hours Hand-Draped" },
      { label: "Edition", value: "Private Red-Carpet Archive" },
    ],
  },
];
