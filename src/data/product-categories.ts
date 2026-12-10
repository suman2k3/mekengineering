export type CategoryGroup =
  | "All"
  | "Racking & Mezzanines"
  | "High-Density & Modular"
  | "Material Handling & Cranes"
  | "Cabinets, Lockers & Bins"
  | "Cable Management & Fittings";

export interface ProductCategoryItem {
  slug: string;
  name: string;
  group: Exclude<CategoryGroup, "All">;
  tagline: string;
  description: string;
  variants: string[];
  application: string;
  imageUrl: string;
}

export const CATEGORY_GROUPS: CategoryGroup[] = [
  "All",
  "Racking & Mezzanines",
  "High-Density & Modular",
  "Material Handling & Cranes",
  "Cabinets, Lockers & Bins",
  "Cable Management & Fittings",
];

export const PRODUCT_CATEGORIES_CATALOG: ProductCategoryItem[] = [
  {
    slug: "pallet-racking-system",
    name: "Pallet Racking System",
    group: "Racking & Mezzanines",
    tagline: "Heavy-duty selective & drum pallet storage",
    description:
      "Engineered for high-bay bulk pallet storage, drum cradling, and rapid forklift selectivity across industrial distribution centers.",
    variants: [
      "Heavy Duty Pallet Racking System",
      "Pallet Rack for Drum",
      "Pallet Rack Installation Service",
      "Heavy Duty Rack",
    ],
    application: "Warehouses, 3PL, Cold Storage & Logistics",
    imageUrl: "/images/gallery/gallery-06.jpg",
  },
  {
    slug: "slotted-angle-rack",
    name: "Slotted Angle Rack",
    group: "Racking & Mezzanines",
    tagline: "Versatile bolt-together steel shelving",
    description:
      "Modular slotted angle steel racks for light-to-medium duty cartons, archive files, and retail backroom inventory.",
    variants: [
      "Slotted Angle Racks",
      "Steel Rack",
      "Light Duty Storage Rack",
      "Medium Duty Slotted Angle Rack",
    ],
    application: "Offices, Workshops, Retail & Archive Rooms",
    imageUrl: "/images/slotted-angle-rack.jpg",
  },
  {
    slug: "mezzanine-floor",
    name: "Mezzanine Floor",
    group: "Racking & Mezzanines",
    tagline: "Relocatable structural overhead platforms",
    description:
      "High load-bearing modular and slotted-angle mezzanine floors that double usable warehouse headroom without civil construction.",
    variants: ["Modular Mezzanine Floor", "Mezzanine Floor", "Warehouse Mezzanines"],
    application: "Factories, E-Commerce & Multi-Level Warehouses",
    imageUrl: "/images/gallery/gallery-13.jpg",
  },
  {
    slug: "cantilever-rack",
    name: "Cantilever Rack",
    group: "Racking & Mezzanines",
    tagline: "Unobstructed arms for long & irregular loads",
    description:
      "Single- and double-sided cantilevered arm racking built for pipes, steel bars, timber, sheets, and automotive profiles.",
    variants: ["Cantilever Racking System", "Material Handling Racks", "Cantilever Racks"],
    application: "Steel Yards, Timber, Automotive & Fabrication",
    imageUrl: "/images/gallery/gallery-18.jpg",
  },
  {
    slug: "two-tier-rack",
    name: "Two Tier Rack",
    group: "Racking & Mezzanines",
    tagline: "Double-deck picking with integrated catwalks",
    description:
      "Two-level racking with steel walkway flooring, handrails, and staircases for light, medium, and heavy manual picking.",
    variants: ["Two Tier Heavy Duty Rack", "Two Tier Flooring", "Two Tier Storage System"],
    application: "Automotive Spare Parts, Pharma & Fulfillment",
    imageUrl: "/images/gallery/gallery-10.jpg",
  },
  {
    slug: "three-tier-rack",
    name: "Three Tier Rack",
    group: "Racking & Mezzanines",
    tagline: "High-rise multi-walkway storage modules",
    description:
      "Three-level structural shelving modules maximizing vertical cube space in high-ceiling SKU picking facilities.",
    variants: ["Three Tier Rack", "Multi-Tier Walkway System"],
    application: "Large E-Commerce & OEM Parts Distribution",
    imageUrl: "/images/gallery/gallery-11.jpg",
  },
  {
    slug: "warehouse-rack-storage-system",
    name: "Warehouse Rack Storage System",
    group: "Racking & Mezzanines",
    tagline: "Custom turnkey bay-to-bay warehouse racking",
    description:
      "Complete engineered warehouse storage systems combining selective, long-span, and high-bay racking layouts.",
    variants: ["Warehouse Storage Rack", "Warehouse Racks"],
    application: "Regional Distribution Centers & Cargo Hubs",
    imageUrl: "/images/about-warehouse-racks.jpg",
  },
  {
    slug: "industrial-storage-systems",
    name: "Industrial Storage Systems",
    group: "Racking & Mezzanines",
    tagline: "Heavy-gauge shop-floor & plant racking",
    description:
      "Rugged industrial storage racks built from high-tensile mild and stainless steel for continuous plant operations.",
    variants: ["Industrial Storage Racks", "Industrial Storage System"],
    application: "Manufacturing Plants & Heavy Engineering",
    imageUrl: "/images/gallery/gallery-01.jpg",
  },
  {
    slug: "fifo-rack",
    name: "FIFO Rack",
    group: "High-Density & Modular",
    tagline: "Gravity-flow first-in, first-out inventory",
    description:
      "Inclined roller-track material flow systems ensuring automatic stock rotation and streamlined order picking.",
    variants: ["FIFO Rack System", "See-Saw FIFO Racking System", "FIFO System"],
    application: "FMCG, Food & Beverage, Assembly Lines",
    imageUrl: "/images/gallery/gallery-17.jpg",
  },
  {
    slug: "mobile-compactor-storage-systems",
    name: "Mobile Compactor Storage Systems",
    group: "High-Density & Modular",
    tagline: "Track-mounted space-saving carriages",
    description:
      "Multi-rack mobile compactors eliminating fixed aisles while protecting documents, spares, and goods from dust.",
    variants: [
      "Mobile Compactor Racks",
      "Mobile Compactor",
      "Mobile Compactor Storage",
      "Mobile Compactor Storage System",
    ],
    application: "Hospitals, Banks, Libraries & Cleanrooms",
    imageUrl: "/images/gallery/gallery-14.jpg",
  },
  {
    slug: "pigeon-hole-rack",
    name: "Pigeon Hole Rack",
    group: "High-Density & Modular",
    tagline: "Compartmentalized small-parts organization",
    description:
      "Multi-compartment steel racks with partition plates, stoppers, and label holders for sorted hardware and spares.",
    variants: ["Pigeon Hole Racks", "Small Part Pigeon Hole Rack", "Industrial Pigeon Hole Rack"],
    application: "Automobile Workshops, Tool Rooms & Stores",
    imageUrl: "/images/gallery/gallery-03.jpg",
  },
  {
    slug: "mold-racks",
    name: "Mold Racks",
    group: "High-Density & Modular",
    tagline: "Telescopic heavy-duty die & mould drawers",
    description:
      "Pull-out drawer racking engineered for safe, crane-accessible storage of heavy injection moulds and press dies.",
    variants: ["Mold Rack", "Die Storage Racking System"],
    application: "Tooling Rooms, Plastic Moulding & Stamping",
    imageUrl: "/images/gallery/gallery-04.jpg",
  },
  {
    slug: "fabric-roll-rack",
    name: "Fabric Roll Rack",
    group: "High-Density & Modular",
    tagline: "Specialized cradle racking for textile rolls",
    description:
      "Wide-span heavy-duty racks configured for clean, crease-free horizontal storage of textile and carpet rolls.",
    variants: ["Fabric Roll Rack", "Textile Roll Storage System"],
    application: "Textile Mills, Garment Factories & Warehouses",
    imageUrl: "/images/categories/fabric-roll-rack.jpg",
  },
  {
    slug: "pallet-trucks",
    name: "Pallet Trucks",
    group: "Material Handling & Cranes",
    tagline: "Manual, high-lift & electric pallet movers",
    description:
      "Hydraulic hand pallet trucks, electric stand-on pallet trucks, long-fork movers, and manual hydraulic stackers.",
    variants: [
      "Standard Hand Hydraulic High-Lift Pallet Truck",
      "Electric Stand-on Hydraulic Pallet Truck",
      "Long Fork Pallet Truck",
      "Hand Operated Hydraulic Stacker",
    ],
    application: "Loading Bays, Shop Floors & Warehouses",
    imageUrl: "/images/categories/pallet-trucks.jpg",
  },
  {
    slug: "hydraulic-stacker",
    name: "Hydraulic Stacker",
    group: "Material Handling & Cranes",
    tagline: "Drum lifters, gantry lifters & scissor lifts",
    description:
      "Heavy-duty hydraulic drum tilters, drum carriers, gantry lifters, and pit-mounted hydraulic scissor lifts.",
    variants: [
      "Hydraulic Drum Lifter Cum Tilter",
      "Hydraulic Drum Carrier",
      "Gantry Lifters & Positioners",
      "Pit Mound Hydraulic Scissor Lift",
    ],
    application: "Chemical Plants, Loading Docks & Assembly",
    imageUrl: "/images/categories/hydraulic-stacker.jpg",
  },
  {
    slug: "cranes",
    name: "Cranes",
    group: "Material Handling & Cranes",
    tagline: "Mobile floor cranes & pillar-mount jib cranes",
    description:
      "Industrial material lifting cranes engineered for safe workshop hoisting, mould loading, and bay-level handling.",
    variants: ["Mobile Floor Crane", "Pillar Mount Jib Crane"],
    application: "Machine Shops, Maintenance Bays & Plants",
    imageUrl: "/images/categories/cranes.jpg",
  },
  {
    slug: "metal-bin",
    name: "Metal Bin",
    group: "Cabinets, Lockers & Bins",
    tagline: "Stackable 1-ton & 2-ton crane-liftable bins",
    description:
      "Heavy-gauge mild steel stacking bins and stillages built to client specifications for crane and forklift handling.",
    variants: ["Metal Bin 1 Ton", "2 Ton Metal Bin", "Metal Bin", "Metal Stacking Bins"],
    application: "Foundries, Forging, Auto & Bulk Parts",
    imageUrl: "/images/categories/metal-bin.jpg",
  },
  {
    slug: "cabinets",
    name: "Cabinets",
    group: "Cabinets, Lockers & Bins",
    tagline: "Office storewells, filing & tool cabinets",
    description:
      "Scratch-proof, corrosion-resistant steel storewell almirahs, vertical filing cabinets, and lockable workshop tool cabinets.",
    variants: [
      "Office Store Well System",
      "Cabinets or Storing Files",
      "Filing Cabinet",
      "Tool Cabinet",
    ],
    application: "Offices, Workshops, Tool Cribs & Banks",
    imageUrl: "/images/gallery/gallery-21.jpg",
  },
  {
    slug: "workers-locker",
    name: "Workers Locker",
    group: "Cabinets, Lockers & Bins",
    tagline: "Multi-door ventilated industrial staff lockers",
    description:
      "Durable powder-coated steel employee lockers with secure key locking for factories, institutions, and cleanrooms.",
    variants: ["Storage Lockers", "Industrial Locker"],
    application: "Factories, Hospitals, Schools & Warehouses",
    imageUrl: "/images/gallery/gallery-24.jpg",
  },
  {
    slug: "plastic-pallets",
    name: "Plastic Pallets",
    group: "Cabinets, Lockers & Bins",
    tagline: "Heavy-duty hygienic & rackable pallets",
    description:
      "High-impact industrial plastic pallets engineered for racking compatibility, moisture resistance, and clean logistics.",
    variants: ["Industrial Pallet", "Heavy Duty Rackable Plastic Pallet"],
    application: "Pharma, Food Processing, Cold Chain & Export",
    imageUrl: "/images/categories/plastic-pallets.jpg",
  },
  {
    slug: "cable-tray",
    name: "Cable Tray",
    group: "Cable Management & Fittings",
    tagline: "Perforated, ladder-type & coupler systems",
    description:
      "Galvanized and powder-coated perforated cable trays, ladder trays, covers, and coupler plates for industrial power routing.",
    variants: [
      "Perforated Cable Tray",
      "Cable Tray Cover",
      "Ladder Type Cable Tray",
      "Coupler Plate",
    ],
    application: "Power Plants, Factories & Commercial Buildings",
    imageUrl: "/images/cable-tray.jpg",
  },
  {
    slug: "cable-raceway",
    name: "Cable Raceway",
    group: "Cable Management & Fittings",
    tagline: "GI & powder-coated enclosed cable raceways",
    description:
      "Precision-formed GI and enclosed steel cable raceways protecting instrumentation, data, and power wiring.",
    variants: ["GI Raceway", "Cable Raceway"],
    application: "Industrial Automation, Data Centers & Plants",
    imageUrl: "/images/categories/cable-raceway.jpg",
  },
  {
    slug: "rack-fittings",
    name: "Rack Fittings",
    group: "Cable Management & Fittings",
    tagline: "Upright baseplates, connectors & safety guards",
    description:
      "Precision-punched structural rack fittings, upright footplates, row spacers, and column protectors for rack integrity.",
    variants: ["Upright Pallet", "Baseplates, Safety Locks & Upright Guards"],
    application: "Rack Upgrades, Retrofits & Safety Compliance",
    imageUrl: "/images/categories/rack-fittings.jpg",
  },
];
