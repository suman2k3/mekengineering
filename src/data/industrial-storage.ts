import automobileRackAsset from "@/assets/industrial/automobile-rack.asset.json";
import cantileverRackAsset from "@/assets/industrial/cantilever-rack.asset.json";
import dieMouldRackAsset from "@/assets/industrial/die-mould-rack.asset.json";
import fifoRackAsset from "@/assets/industrial/fifo-rack.asset.json";
import metalBinsAsset from "@/assets/industrial/metal-bins.asset.json";
import mezzanineFloorAsset from "@/assets/industrial/mezzanine-floor.asset.json";
import mobileCompactorAsset from "@/assets/industrial/mobile-compactor.asset.json";
import multiTierRackingAsset from "@/assets/industrial/multi-tier-racking.asset.json";
import palletRackAsset from "@/assets/industrial/pallet-rack.asset.json";
import steelFabricationAsset from "@/assets/industrial/steel-fabrication.asset.json";
import warehouseCtaAsset from "@/assets/industrial/warehouse-cta.asset.json";
import warehouseEngineeringAsset from "@/assets/industrial/warehouse-engineering.asset.json";
import warehouseHeroAsset from "@/assets/industrial/warehouse-hero.asset.json";

// Single recipient email for all enquiry/contact forms and popups — update here when ready.
export const CONTACT_RECIPIENT_EMAIL = "info@mekengineering.com";
export const GMB_SHARE_URL = "https://share.google/u7HhVcKqAE0GNOQkU";

export type ProductCategory =
  "All" | "Racking & Mezzanines" | "High-Density & Automated" | "Specialized & Material Handling";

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
  {
    id: "hindustan-unilever",
    name: "Hindustan Unilever",
    logoUrl: "/images/clients/hindustan-unilever.svg",
    hasWordmark: true,
  },
  {
    id: "flipkart",
    name: "Flipkart",
    logoUrl: "/images/clients/flipkart.svg",
    hasWordmark: true,
  },
  {
    id: "apollo",
    name: "Apollo",
    logoUrl: "/images/clients/apollo.svg",
    hasWordmark: true,
  },
  {
    id: "mother-dairy",
    name: "Mother Dairy",
    logoUrl: "/images/clients/mother-dairy.svg",
    hasWordmark: true,
  },
  {
    id: "asian-paints",
    name: "Asian Paints",
    logoUrl: "/images/clients/asian-paints.svg",
    hasWordmark: true,
  },
  {
    id: "maruti-suzuki",
    name: "Maruti Suzuki",
    logoUrl: "/images/clients/maruti-suzuki.svg",
    hasWordmark: false,
  },
  {
    id: "tata-motors",
    name: "Tata Motors",
    logoUrl: "/images/clients/tata-motors.svg",
    hasWordmark: false,
  },
  {
    id: "legrand",
    name: "Legrand",
    logoUrl: "/images/clients/legrand.svg",
    hasWordmark: true,
  },
  {
    id: "yokohama",
    name: "Yokohama",
    logoUrl: "/images/clients/yokohama.svg",
    hasWordmark: true,
  },
  {
    id: "sleepwell",
    name: "Sleepwell",
    logoUrl: "/images/clients/sleepwell.svg",
    hasWordmark: true,
  },
  {
    id: "nerolac",
    name: "Nerolac",
    logoUrl: "/images/clients/nerolac.svg",
    hasWordmark: true,
  },
  {
    id: "defence",
    name: "Defence",
    logoUrl: "/images/clients/defence.svg",
    hasWordmark: true,
  },
  {
    id: "honda",
    name: "Honda",
    logoUrl: "/images/clients/honda.svg",
    hasWordmark: false,
  },
  {
    id: "mahindra",
    name: "Mahindra",
    logoUrl: "/images/clients/mahindra.svg",
    hasWordmark: false,
  },
  {
    id: "walmart",
    name: "Walmart",
    logoUrl: "/images/clients/walmart.svg",
    hasWordmark: true,
  },
];

export const HERO_MEDIA = {
  videoUrl: "/videos/warehouse-hero.mp4",
  imageUrl: warehouseHeroAsset.url,
  imageAlt: "MEK Structural Engineering heavy-duty warehouse pallet racking installation",
};

export const ENGINEERING_MEDIA = {
  layoutImageUrl: "/images/engineering/warehouse-cad-engineering.jpg",
  layoutImageAlt: "Warehouse layout engineering and structural load planning",
  fabricationImageUrl: "/images/engineering/cnc-steel-fabrication.jpg",
  fabricationImageAlt: "CNC Bending, CNC Shearing, and Power Press steel fabrication",
};

export const CTA_MEDIA = {
  imageUrl: warehouseCtaAsset.url,
  imageAlt: "MEK Structural Engineering industrial storage aisle",
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Racking & Mezzanines",
  "High-Density & Automated",
  "Specialized & Material Handling",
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
      "Material Handling Cantilever Rack",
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
    category: "Specialized & Material Handling",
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
    category: "Specialized & Material Handling",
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
    category: "Specialized & Material Handling",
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
    category: "Specialized & Material Handling",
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
    category: "Specialized & Material Handling",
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
    id: "logistics",
    name: "Warehouses, Airlines & Cargo Stations",
    description:
      "High-bay pallet racking, FIFO material flow lanes, and dock levelers built for rapid cargo handling and high-throughput distribution.",
    systems: "Pallet & Long Span Racks, FIFO Racks, Dock Levelers",
    imageUrl: "/images/industries/warehouses-cargo.jpg",
    imageAlt: "Warehouses, airlines and cargo station storage",
  },
  {
    id: "manufacturing",
    name: "Factories & Industrial Plants",
    description:
      "Heavy-duty die mould racks, crane-liftable 1 & 2 ton metal bins, perforated/ladder cable trays, and goods/scissor lifts.",
    systems: "Die Mould Racks, Metal Bins, Cable Trays, Goods Lifts",
    imageUrl: "/images/industries/factories-plants.jpg",
    imageAlt: "Manufacturing factory industrial storage",
  },
  {
    id: "automotive",
    name: "Automobile Workshops & OEMs",
    description:
      "Specialized slotted angle compartments, body-parts racks, and cantilever systems tailored for automotive service centers and spare parts.",
    systems: "Automobile Parts Storage, Cantilever, Slotted Angle",
    imageUrl: "/images/industries/automobile-workshops.jpg",
    imageAlt: "Automobile workshop and OEM parts storage",
  },
  {
    id: "ecommerce",
    name: "Supermarkets, Showrooms & Shops",
    description:
      "Two-tier shelving systems, modular mezzanine floors, and long-span racks designed for high-SKU retail and back-of-house stock.",
    systems: "Two Tier Racks, Mezzanine Floors, Long Span Racks",
    imageUrl: "/images/industries/supermarkets-retail.jpg",
    imageAlt: "Supermarket and showroom distribution storage",
  },
  {
    id: "institutions",
    name: "Hospitals, Hotels, Banks & Libraries",
    description:
      "Space-saving mobile compactors, dust-free archive storage, worker lockers, and corrosion-resistant office storewells.",
    systems: "Mobile Compactors, Worker Lockers, Office Storewells",
    imageUrl: "/images/industries/institutions-archives.jpg",
    imageAlt: "Institutional archive and commercial storage",
  },
  {
    id: "heavy-industry",
    name: "Biotech, Heavy Engineering & Steel",
    description:
      "Cantilever racks for long/circular steel goods alongside illuminated and darkroom tissue culture racks for biotechnology labs.",
    systems: "Cantilever Racks, Tissue Culture Racks, Heavy Duty Racks",
    imageUrl: "/images/industries/biotech-heavy-steel.jpg",
    imageAlt: "Heavy engineering and specialized industrial storage",
  },
];

export const KEY_METRICS = [
  { value: "Est. 1966", label: "Nearly 60 Years of Excellence" },
  { value: "14+", label: "Core Storage Product Lines" },
  { value: "MS & SS", label: "Mild & Stainless Steel Grade" },
  { value: "CNC", label: "Bending, Shearing & Power Press" },
];

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Established Heritage Since 1966",
    description:
      "MEK Structural Engineering Pvt. Ltd. is a renowned manufacturer, supplier, and exporter of industrial storage systems and material handling equipment.",
  },
  {
    title: "Advanced CNC Manufacturing",
    description:
      "Fabricated using CNC Bending Machines, CNC Shearing Machines, and Power Presses with mild steel and stainless steel from reliable vendors.",
  },
  {
    title: "Storage + Material Handling",
    description:
      "Beyond racking and mezzanine floors, we supply Goods Lifts, Scissor Lifts, Dock Levelers, and Industrial Cable Trays.",
  },
  {
    title: "Multi-Sector Customization",
    description:
      "Custom-engineered for warehouses, factories, workshops, supermarkets, hospitals, hotels, banks, libraries, airlines, and cargo stations.",
  },
];
