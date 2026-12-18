import automobileRackAsset from "@/assets/industrial/automobile-rack.asset.json";
import cantileverRackAsset from "@/assets/industrial/cantilever-rack.asset.json";
import dieMouldRackAsset from "@/assets/industrial/die-mould-rack.asset.json";
import fifoRackAsset from "@/assets/industrial/fifo-rack.asset.json";
import metalBinsAsset from "@/assets/industrial/metal-bins.asset.json";
import mezzanineFloorAsset from "@/assets/industrial/mezzanine-floor.asset.json";
import mobileCompactorAsset from "@/assets/industrial/mobile-compactor.asset.json";
import multiTierRackingAsset from "@/assets/industrial/multi-tier-racking.asset.json";
import palletRackAsset from "@/assets/industrial/pallet-rack.asset.json";

// Single recipient email for all enquiry/contact forms and popups — update here when ready.
export const CONTACT_RECIPIENT_EMAIL = "info@mekengineering.com";
export const GMB_SHARE_URL = "https://share.google/u7HhVcKqAE0GNOQkU";

export type ProductCategory =
  "All" | "Racking & Mezzanines" | "High-Density & Automated" | "Specialized Storage";

export interface StorageProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  loadCapacity: string;
  specHighlight: string;
  subTypes: string[];
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  systems: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ClientItem {
  id: string;
  name: string;
  logoUrl: string;
  hasWordmark: boolean;
}

export const OUR_CLIENTS: ClientItem[] = [
  // Sheet 1 — Automotive & Mobility
  { id: "maruti-suzuki", name: "Maruti Suzuki", logoUrl: "/images/clients/maruti-suzuki.png", hasWordmark: true },
  { id: "mahindra", name: "Mahindra", logoUrl: "/images/clients/mahindra.png", hasWordmark: true },
  { id: "mitsubishi", name: "Mitsubishi", logoUrl: "/images/clients/mitsubishi.png", hasWordmark: true },
  { id: "spinny", name: "Spinny", logoUrl: "/images/clients/spinny.png", hasWordmark: true },
  { id: "honda", name: "Honda", logoUrl: "/images/clients/honda.png", hasWordmark: true },
  { id: "tata-motors", name: "Tata Motors", logoUrl: "/images/clients/tata-motors.png", hasWordmark: true },
  { id: "yokohama", name: "Yokohama", logoUrl: "/images/clients/yokohama.png", hasWordmark: true },
  { id: "mita-india", name: "MITA India", logoUrl: "/images/clients/mita-india.png", hasWordmark: true },
  { id: "indo-autotech", name: "Indo Autotech Limited", logoUrl: "/images/clients/indo-autotech.png", hasWordmark: true },
  { id: "escorts", name: "Escorts", logoUrl: "/images/clients/escorts.png", hasWordmark: true },
  { id: "jcb", name: "JCB", logoUrl: "/images/clients/jcb.png", hasWordmark: true },
  { id: "magneti-marelli", name: "Magneti Marelli", logoUrl: "/images/clients/magneti-marelli.png", hasWordmark: true },
  // Sheet 2 — Industrial Engineering, HVAC & Electrical
  { id: "ingersoll-rand", name: "Ingersoll Rand", logoUrl: "/images/clients/ingersoll-rand.png", hasWordmark: true },
  { id: "luman", name: "Luman", logoUrl: "/images/clients/luman.png", hasWordmark: true },
  { id: "bucher-hydraulics", name: "Bucher Hydraulics", logoUrl: "/images/clients/bucher-hydraulics.png", hasWordmark: true },
  { id: "masu", name: "MASU", logoUrl: "/images/clients/masu.png", hasWordmark: true },
  { id: "fedders-lloyd", name: "Fedders Lloyd", logoUrl: "/images/clients/fedders-lloyd.png", hasWordmark: true },
  { id: "hsil", name: "HSIL", logoUrl: "/images/clients/hsil.png", hasWordmark: true },
  { id: "hil", name: "HIL", logoUrl: "/images/clients/hil.png", hasWordmark: true },
  { id: "blue-star", name: "Blue Star", logoUrl: "/images/clients/blue-star.png", hasWordmark: true },
  { id: "daikin", name: "Daikin", logoUrl: "/images/clients/daikin.png", hasWordmark: true },
  { id: "legrand", name: "Legrand", logoUrl: "/images/clients/legrand.png", hasWordmark: true },
  { id: "panasonic", name: "Panasonic", logoUrl: "/images/clients/panasonic.png", hasWordmark: true },
  { id: "amtek", name: "Amtek", logoUrl: "/images/clients/amtek.png", hasWordmark: true },
  // Sheet 3 — Publishing, Universities & Food Brands
  { id: "delhi-book-store", name: "Delhi Book Store", logoUrl: "/images/clients/delhi-book-store.png", hasWordmark: true },
  { id: "dhanpat-rai", name: "Dhanpat Rai Publishing", logoUrl: "/images/clients/dhanpat-rai.png", hasWordmark: true },
  { id: "prakash-book-depot", name: "Prakash Book Depot", logoUrl: "/images/clients/prakash-book-depot.png", hasWordmark: true },
  { id: "punjab-agri-university", name: "Punjab Agricultural University", logoUrl: "/images/clients/punjab-agri-university.png", hasWordmark: true },
  { id: "viva", name: "Viva", logoUrl: "/images/clients/viva.png", hasWordmark: true },
  { id: "parrys", name: "Parry's", logoUrl: "/images/clients/parrys.png", hasWordmark: true },
  { id: "blue-mount", name: "Blue Mount", logoUrl: "/images/clients/blue-mount.png", hasWordmark: true },
  { id: "btw", name: "BTW", logoUrl: "/images/clients/btw.png", hasWordmark: true },
  { id: "hira-sweets", name: "Hira Sweets", logoUrl: "/images/clients/hira-sweets.png", hasWordmark: true },
  { id: "bikanervala", name: "Bikanervala", logoUrl: "/images/clients/bikanervala.png", hasWordmark: true },
  { id: "haldirams", name: "Haldiram's", logoUrl: "/images/clients/haldirams.png", hasWordmark: true },
  { id: "delhi-flour-mills", name: "Delhi Flour Mills", logoUrl: "/images/clients/delhi-flour-mills.png", hasWordmark: true },
  // Sheet 4 — EPC, Pharma, Agribusiness & Consumer
  { id: "larsen-toubro", name: "Larsen & Toubro", logoUrl: "/images/clients/larsen-toubro.png", hasWordmark: true },
  { id: "somany", name: "Somany", logoUrl: "/images/clients/somany.png", hasWordmark: true },
  { id: "vivo", name: "Vivo", logoUrl: "/images/clients/vivo.png", hasWordmark: true },
  { id: "alchem", name: "Alchem", logoUrl: "/images/clients/alchem.png", hasWordmark: true },
  { id: "ranbaxy", name: "Ranbaxy", logoUrl: "/images/clients/ranbaxy.png", hasWordmark: true },
  { id: "iffco", name: "IFFCO", logoUrl: "/images/clients/iffco.png", hasWordmark: true },
  { id: "eveready", name: "Eveready", logoUrl: "/images/clients/eveready.png", hasWordmark: true },
  { id: "agarwal-movers", name: "Agarwal Movers Group", logoUrl: "/images/clients/agarwal-movers.png", hasWordmark: true },
  { id: "hawkins", name: "Hawkins", logoUrl: "/images/clients/hawkins.png", hasWordmark: true },
  { id: "rasi-seeds", name: "Rasi Seeds", logoUrl: "/images/clients/rasi-seeds.png", hasWordmark: true },
  { id: "shriram", name: "Shriram", logoUrl: "/images/clients/shriram.png", hasWordmark: true },
  { id: "modi-dairy", name: "Modi Dairy", logoUrl: "/images/clients/modi-dairy.png", hasWordmark: true },
  { id: "avery-india", name: "Avery India Limited", logoUrl: "/images/clients/avery-india.png", hasWordmark: true },
  // Sheet 5 — Retail, Apparel, Research & Industrials
  { id: "lesso", name: "Lesso", logoUrl: "/images/clients/lesso.png", hasWordmark: true },
  { id: "alpine", name: "Alpine", logoUrl: "/images/clients/alpine.png", hasWordmark: true },
  { id: "jay", name: "Jay", logoUrl: "/images/clients/jay.png", hasWordmark: true },
  { id: "major-brands", name: "Major Brands", logoUrl: "/images/clients/major-brands.png", hasWordmark: true },
  { id: "teri", name: "TERI", logoUrl: "/images/clients/teri.png", hasWordmark: true },
  { id: "tecumseh", name: "Tecumseh", logoUrl: "/images/clients/tecumseh.png", hasWordmark: true },
  { id: "unicure", name: "Unicure", logoUrl: "/images/clients/unicure.png", hasWordmark: true },
  { id: "spectra-fashions", name: "Spectra Fashions", logoUrl: "/images/clients/spectra-fashions.png", hasWordmark: true },
  { id: "replika", name: "Replika", logoUrl: "/images/clients/replika.png", hasWordmark: true },
  { id: "b-brand", name: "B", logoUrl: "/images/clients/b-brand.png", hasWordmark: true },
  { id: "aura-cosmetics", name: "Aura Cosmetics", logoUrl: "/images/clients/aura-cosmetics.png", hasWordmark: true },
  { id: "fabindia", name: "Fabindia", logoUrl: "/images/clients/fabindia.png", hasWordmark: true },
  // Sheet 6 — Banking, Electronics, Projects & Polymers
  { id: "shiv-naresh", name: "Shiv-Naresh", logoUrl: "/images/clients/shiv-naresh.png", hasWordmark: true },
  { id: "au-small-finance-bank", name: "AU Small Finance Bank", logoUrl: "/images/clients/au-small-finance-bank.png", hasWordmark: true },
  { id: "pg-electroplast", name: "PG Electroplast", logoUrl: "/images/clients/pg-electroplast.png", hasWordmark: true },
  { id: "wanfeng-auto", name: "Wanfeng Auto", logoUrl: "/images/clients/wanfeng-auto.png", hasWordmark: true },
  { id: "tata-projects", name: "Tata Projects", logoUrl: "/images/clients/tata-projects.png", hasWordmark: true },
  { id: "voltas", name: "Voltas", logoUrl: "/images/clients/voltas.png", hasWordmark: true },
  { id: "harmony-plastics", name: "Harmony Plastics", logoUrl: "/images/clients/harmony-plastics.png", hasWordmark: true },
  { id: "sun-polytex", name: "Sun Polytex", logoUrl: "/images/clients/sun-polytex.png", hasWordmark: true },
  { id: "mewar-polytex", name: "Mewar Polytex", logoUrl: "/images/clients/mewar-polytex.png", hasWordmark: true },
  // Sheet 7 — Government, Defence & Public Sector Undertakings
  { id: "cpwd", name: "CPWD", logoUrl: "/images/clients/cpwd.png", hasWordmark: true },
  { id: "indian-air-force", name: "Indian Air Force", logoUrl: "/images/clients/indian-air-force.png", hasWordmark: true },
  { id: "gail", name: "GAIL", logoUrl: "/images/clients/gail.png", hasWordmark: true },
  { id: "oil-india", name: "Oil India Limited", logoUrl: "/images/clients/oil-india.png", hasWordmark: true },
  { id: "drdo", name: "DRDO", logoUrl: "/images/clients/drdo.png", hasWordmark: true },
  { id: "indianoil", name: "IndianOil", logoUrl: "/images/clients/indianoil.png", hasWordmark: true },
  { id: "engineers-india", name: "Engineers India Limited", logoUrl: "/images/clients/engineers-india.png", hasWordmark: true },
];

export const HERO_MEDIA = {
  videoUrl: "/videos/warehouse-hero.mp4",
  imageUrl: "/images/about-banner.jpg",
  imageAlt: "MEK Structural Engineering heavy-duty warehouse pallet racking installation",
};

export const ENGINEERING_MEDIA = {
  layoutImageUrl: "/images/engineering/warehouse-cad-engineering.jpg",
  layoutImageAlt: "Warehouse layout engineering and structural load planning",
  fabricationImageUrl: "/images/engineering/cnc-steel-fabrication.jpg",
  fabricationImageAlt: "CNC Bending, CNC Shearing, and Power Press steel fabrication",
};

export const CTA_MEDIA = {
  imageUrl: "/images/gallery/gallery-06.jpg",
  imageAlt: "MEK Structural Engineering industrial storage aisle",
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Racking & Mezzanines",
  "High-Density & Automated",
  "Specialized Storage",
];

export const STORAGE_PRODUCTS: StorageProduct[] = [
  {
    id: "slotted-angle-racks",
    name: "Slotted Angle Racks",
    category: "Racking & Mezzanines",
    loadCapacity: "Light to Medium Duty",
    specHighlight: "Partition plate & label holder",
    subTypes: ["Slotted Angle Storage System", "Steel Rack", "Pigeon Hole Rack"],
    description:
      "These have a partition plate together with a label holder and a plate as a stopper to avoid any chance of letting the stored products fall from the rack.",
    imageUrl: "/images/slotted-angle-rack.jpg",
    imageAlt: "MEK Slotted Angle Racks and Pigeon Hole Storage System",
  },
  {
    id: "pallet-long-span-racking",
    name: "Pallet & Long Span Racking System",
    category: "Racking & Mezzanines",
    loadCapacity: "Medium to Bulk Load",
    specHighlight: "Drums & irregular loads",
    subTypes: [
      "Long Span Racking System",
      "Heavy Duty Pallet Racking System",
      "Pallet Rack for Drum",
    ],
    description:
      "These systems are generally built for storing medium to bulk load, irregular size and Industrial Products, Drums etc.",
    imageUrl: palletRackAsset.url,
    imageAlt: "MEK Pallet and Long Span Racking System",
  },
  {
    id: "two-tier-rack",
    name: "Two Tier Rack",
    category: "Racking & Mezzanines",
    loadCapacity: "Light, Medium & Heavy",
    specHighlight: "Integrated catwalk flooring",
    subTypes: ["Two Tier Storage System", "Two Tier Heavy Duty Rack", "Two Tier Flooring System"],
    description:
      "Providing you the best range of two tier rack system suitable for light, medium and heavy storage application.",
    imageUrl: multiTierRackingAsset.url,
    imageAlt: "MEK Two Tier Rack System with integrated walkways",
  },
  {
    id: "cantilever-rack",
    name: "Cantilever Rack",
    category: "Racking & Mezzanines",
    loadCapacity: "Heavy Long-Length Loads",
    specHighlight: "Long, circular & irregular goods",
    subTypes: [
      "Cantilever Racking System",
      "Automobile Cantilever Rack",
      "Heavy-Duty Cantilever Rack",
    ],
    description:
      "Cantilever racks manufactured by us are used for storing of long, circular or irregular shaped goods.",
    imageUrl: cantileverRackAsset.url,
    imageAlt: "MEK Cantilever Racking System for long and circular goods",
  },
  {
    id: "mezzanine-floor",
    name: "Mezzanine Floor",
    category: "Racking & Mezzanines",
    loadCapacity: "High Load-Bearing Overhead",
    specHighlight: "Relocatable & expandable",
    subTypes: ["Modular Mezzanine Floor", "Mezzanine Floor", "Slotted Angle Mezzanine Floor"],
    description:
      "These can be easily relocated, enlarged with the property of high load bearing overhead levels.",
    imageUrl: mezzanineFloorAsset.url,
    imageAlt: "MEK Modular and Slotted Angle Mezzanine Floor",
  },
  {
    id: "fifo-racks",
    name: "FIFO Racks",
    category: "High-Density & Automated",
    loadCapacity: "Material Flow System",
    specHighlight: "Easy setup & inventory flow",
    subTypes: ["FIFO Racks", "FIFO Racking System", "FIFO Rack System"],
    description:
      "FIFO racks are based on material flow storage system. These are easy to setup and are used in managing inventory levels in a warehouse.",
    imageUrl: fifoRackAsset.url,
    imageAlt: "MEK FIFO Material Flow Racking System",
  },
  {
    id: "mobile-compactor",
    name: "Mobile Compactor",
    category: "High-Density & Automated",
    loadCapacity: "High-Density Track System",
    specHighlight: "Dust & insect protection",
    subTypes: ["Mobile Compactor Storage", "Push Pull Compactor Storage", "Mobile Compactor Rack"],
    description:
      "Our mobile compactor storage systems are mainly constructed for the space saving purpose as they have multiple racks one over the other and protect goods from dust and insects.",
    imageUrl: mobileCompactorAsset.url,
    imageAlt: "MEK Mobile Compactor Storage System",
  },
  {
    id: "vertical-carousel",
    name: "Carousel (Vertical Carousel)",
    category: "High-Density & Automated",
    loadCapacity: "Automated Rotary Storage",
    specHighlight: "Intelligent vertical space",
    subTypes: [
      "Storage Vertical Carousel",
      "Vertical Carousel Automatic Rack System",
      "Intelligent Storage",
    ],
    description:
      "Vertical carousel is an automated rotary storage system that makes effective use of vertical space. Carousel can store large volumes of items in a smaller footprint.",
    imageUrl: "/images/vertical-carousel.jpg",
    imageAlt: "MEK Vertical Carousel Automated Rotary Storage System",
  },
  {
    id: "die-mould-rack",
    name: "Die Mould Rack",
    category: "High-Density & Automated",
    loadCapacity: "Heavy Duty Die Storage",
    specHighlight: "Pull-out mould handling",
    subTypes: ["Heavy Duty Die Mould Rack", "Telescopic Drawer Mould Rack"],
    description:
      "Specially designed die mould racks are used for heavy duty storage systems. Dies that otherwise are quite troublesome while storing, are stored using these racks.",
    imageUrl: dieMouldRackAsset.url,
    imageAlt: "MEK Heavy Duty Die Mould Rack",
  },
  {
    id: "tissue-culture-rack",
    name: "Tissue Culture Rack",
    category: "Specialized Storage",
    loadCapacity: "Biotech & Agri Grade",
    specHighlight: "Lighting, darkroom & mobile",
    subTypes: [
      "Tissue Culture Rack with Lighting",
      "Tissue Culture Rack for Darkroom",
      "Tissue Culture Mobile Rack",
    ],
    description:
      "We manufacture, export and supply various tissue culture racks used in biotechnology and agricultural industry.",
    imageUrl: "/images/tissue-culture-rack.jpg",
    imageAlt: "MEK Tissue Culture Rack with LED lighting for biotechnology",
  },
  {
    id: "metal-bin",
    name: "Metal Bin",
    category: "Specialized Storage",
    loadCapacity: "1 Ton & 2 Ton Capacities",
    specHighlight: "Stackable & crane-liftable",
    subTypes: ["1 Ton Bin", "Stacking Bin", "2 Ton Bin"],
    description:
      "These can be stacked one above the other and can be lifted using rope and crane. These are constructed as per client's specification.",
    imageUrl: metalBinsAsset.url,
    imageAlt: "MEK Stackable 1 Ton and 2 Ton Industrial Metal Bins",
  },
  {
    id: "worker-locker-storewell",
    name: "Worker Locker & Office Storewell",
    category: "Specialized Storage",
    loadCapacity: "Scratch & Corrosion Resistant",
    specHighlight: "Secure locking & long life",
    subTypes: ["Industrial Worker Locker", "Office Storewell Cabinet"],
    description:
      "Optimum quality lockers with secure locking for employee belongings, alongside scratch-proof, corrosion-resistant storewells for office files, documents, and accessories.",
    imageUrl: "/images/worker-locker-storewell.jpg",
    imageAlt: "MEK Worker Locker and Office Storewell Steel Cabinet",
  },
  {
    id: "cable-tray",
    name: "Cable Tray",
    category: "Specialized Storage",
    loadCapacity: "Custom Industrial Routing",
    specHighlight: "Perforated, ladder & raceway",
    subTypes: ["Perforated Cable Tray", "Ladder Type Cable Tray", "Raceway"],
    description:
      "We are engaged in offering a huge gamut of Cable Trays in perforated, ladder, and raceway configurations as per the needs and demands of the customer.",
    imageUrl: "/images/cable-tray.jpg",
    imageAlt: "MEK Perforated, Ladder Type Cable Tray and Raceway",
  },
  {
    id: "automobile-workshop-storage",
    name: "Automobile Workshop & Body Parts Storage",
    category: "Specialized Storage",
    loadCapacity: "OEM & Dealership Grade",
    specHighlight: "Body parts & accessories",
    subTypes: [
      "Workshop Pigeon-Hole Bins",
      "Body Parts & Glass Racking",
      "Accessories & Spare Parts Rack",
    ],
    description:
      "Dedicated multi-compartment storage systems engineered for automobile workshops, body parts, windshields, tyres, and dealership accessories.",
    imageUrl: automobileRackAsset.url,
    imageAlt: "MEK Storage System for Automobile Workshop, Body Parts and Accessories",
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: "chemical",
    name: "Chemical Industry",
    description:
      "Corrosion-resistant heavy-duty pallet racking and drum storage systems engineered for safe chemical drums, IBC totes, and bulk raw materials.",
    systems: "Selective Pallet Racking, Heavy Duty Racks, Metal Pallets",
    imageUrl: "/images/industries/chemical-industry.jpg",
    imageAlt: "Chemical industry warehouse pallet racking",
  },
  {
    id: "apparel",
    name: "Apparel Industry",
    description:
      "High-density multi-tier shelving, long-span garment racks, and mezzanine floors designed for seasonal SKU sorting and textile distribution.",
    systems: "Multi-Tier Racking, Long Span Racking, Mezzanine Floors",
    imageUrl: "/images/industries/apparel-industry.jpg",
    imageAlt: "Apparel industry garment and textile storage racking",
  },
  {
    id: "food",
    name: "Food Industry",
    description:
      "Hygienic, high-throughput FIFO flow racks, drive-in cold-storage racking, and galvanized pallet systems built for rapid batch rotation.",
    systems: "Bins Flow / FIFO Rack, Drive-In Pallet Racking, Metal Pallets",
    imageUrl: "/images/industries/food-industry.jpg",
    imageAlt: "Food industry distribution warehouse racking",
  },
  {
    id: "electrical",
    name: "Electrical Industry",
    description:
      "Structured heavy-duty racking, cable-reel storage, perforated/ladder cable trays, and compartmentalized bins for switchgear and components.",
    systems: "Heavy Duty Racks, Cable Trays, Metal Bins, Cantilever Racking",
    imageUrl: "/images/industries/electrical-industry.jpg",
    imageAlt: "Electrical equipment and components warehouse racking",
  },
  {
    id: "furniture",
    name: "Furniture Industry",
    description:
      "Wide-span and cantilever racking systems tailored for oversized flat-packs, timber panels, upholstery rolls, and finished furniture stock.",
    systems: "Cantilever Racking, Long Span Racking, Mezzanine Floors",
    imageUrl: "/images/industries/furniture-industry.jpg",
    imageAlt: "Furniture manufacturing and distribution warehouse racking",
  },
  {
    id: "logistics-supply-chain",
    name: "Logistics Supply Chain",
    description:
      "High-bay selective pallet racking, radio shuttle systems, and push-back lanes engineered for high-velocity 3PL and fulfillment hubs.",
    systems: "Selective Pallet Racking, Radio Pallet Shuttle, Push-Back Racking",
    imageUrl: "/images/industries/logistics-supply-chain.jpg",
    imageAlt: "Logistics supply chain high-bay warehouse racking",
  },
];

export const KEY_METRICS = [
  { value: "Custom Solutions", label: "Tailored Storage Engineering" },
  { value: "14+", label: "Core Storage Product Lines" },
  { value: "MS Grade", label: "Mild Steel (MS) Construction" },
  { value: "CNC", label: "Bending, Shearing & Power Press" },
];

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Precision Engineering",
    description:
      "Carefully designed storage systems tailored to your warehouse layout and operational requirements.",
  },
  {
    title: "Advanced CNC Manufacturing",
    description:
      "Precision fabrication processes focused on consistency, quality, and reliable performance.",
  },
  {
    title: "Customized Storage Solutions",
    description:
      "Flexible racking and storage configurations designed around different industrial applications.",
  },
  {
    title: "End-to-End Project Support",
    description:
      "Support throughout planning, manufacturing, installation, and after-sales service.",
  },
];
