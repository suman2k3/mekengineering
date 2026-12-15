export type CategoryGroup =
  | "All"
  | "Racking & Mezzanines"
  | "High-Density & Specialized"
  | "Bins, Pallets, Lockers & Cable Trays";

export interface ProductCategoryItem {
  slug: string;
  name: string;
  group: Exclude<CategoryGroup, "All">;
  tagline: string;
  description: string;
  variants: string[];
  application: string;
  imageUrl: string;
  bannerImageUrl?: string;
  overview?: string[];
  advantages?: string[];
  galleryImages?: string[];
}

export const CATEGORY_GROUPS: CategoryGroup[] = [
  "All",
  "Racking & Mezzanines",
  "High-Density & Specialized",
  "Bins, Pallets, Lockers & Cable Trays",
];

export const PRODUCT_CATEGORIES_CATALOG: ProductCategoryItem[] = [
  {
    slug: "selective-pallet-racking",
    name: "Selective Pallet Racking",
    group: "Racking & Mezzanines",
    tagline: "Pallet & Bin Storage System",
    description:
      "Engineered for direct forklift access to every pallet and bin position with adjustable beam levels for industrial warehouses and distribution centers.",
    variants: ["Pallet Storage Racking", "Bin Storage Racking", "Heavy Duty Selective Rack"],
    application: "Warehouses, 3PL, Cold Storage & Logistics",
    imageUrl: "/images/products/selective-pallet-1.jpg",
    bannerImageUrl: "/images/products/selective-pallet-banner.jpg",
    overview: [
      "The most universal system for direct and single access to each pallet. The optimal solution for those warehouses with palletised products and a wide variety of SKUs.",
      "The working aisle measurement between each rack and the rack height depends upon the characteristics of the forklift trucks or lifting devices, pallet size, and the height of the warehouse itself.",
    ],
    advantages: [
      "Total stock control: each storage space is taken up by a single pallet.",
      "Maximum adaptability to any load type both in terms of weight and volume.",
      "Can be combined with longspan beams for manual selection of goods.",
      "In order to store a greater number of pallets, double-deep racks can be installed enabling one pallet to be stored in front of another on each side of the aisle.",
    ],
    galleryImages: [
      "/images/products/selective-pallet-1.jpg",
      "/images/products/selective-pallet-2.jpg",
      "/images/products/selective-pallet-3.jpg",
    ],
  },
  {
    slug: "radio-pallet-shuttle-racking",
    name: "Radio Pallet Shuttle Racking",
    group: "Racking & Mezzanines",
    tagline: "Semi-automated high-density deep-lane storage",
    description:
      "Remote-controlled radio shuttle pallet racking that maximizes cube utilization and speeds up deep-lane loading/unloading in FIFO or LIFO mode.",
    variants: ["Radio Shuttle Rack", "Semi-Automated Pallet Shuttle", "Cold Room Shuttle System"],
    application: "FMCG, Beverages, Cold Storage & High-Volume DCs",
    imageUrl: "/images/products/radio-shuttle-1.jpg",
    bannerImageUrl: "/images/products/radio-shuttle-banner.jpg",
    overview: [
      "The Pallet Shuttle is a high-density compact storage solution that uses powered shuttles to automatically carry loads into the rack. The pallet shuttles are remotely controlled by an operator, delivering optimum use of storage space while reducing workplace accident rates.",
      "Using automated shuttles in place of forklifts during the storage process reduces both accident risks and maintenance costs resulting from rack damage.",
    ],
    advantages: [
      "Optimum use of storage space with high-density compact lane depth.",
      "Automated shuttles replace forklift entry inside racks, reducing workplace accidents and rack damage maintenance costs.",
      "Works either as FIFO or as LIFO, even in freezer chambers with temperatures down to -30°C.",
      "Reinforces logistical capacity qualitatively and quantitatively with sensor-based inventory counting of stored pallets.",
    ],
    galleryImages: [
      "/images/products/radio-shuttle-1.jpg",
      "/images/products/radio-shuttle-2.jpg",
      "/images/products/radio-shuttle-3.jpg",
    ],
  },
  {
    slug: "push-back-pallet-racking",
    name: "Push-Back Pallet Racking",
    group: "Racking & Mezzanines",
    tagline: "High-density LIFO nested-cart pallet storage",
    description:
      "Gravity-fed inclined rail and nested trolley system allowing 2 to 6 pallets deep per lane from a single working aisle.",
    variants: ["Push-Back Pallet Rack", "Nested Cart Racking", "LIFO High-Density System"],
    application: "Bulk Distribution, Manufacturing & Cold Chains",
    imageUrl: "/images/gallery/gallery-07.jpg",
    bannerImageUrl: "/images/products/push-back-banner.jpg",
    overview: [
      "Push-Back Pallet Racking is a high-density, dynamic storage system engineered for full pallets operating on a LIFO (Last-In, First-Out) inventory principle. Pallets sit on nested carts riding along inclined heavy-duty rails.",
      "Each lane stores 2 to 6 pallets deep from a single front working aisle. When a forklift loads a new pallet, it gently pushes previous pallets back; when the front pallet is picked, the next pallet glides smoothly forward.",
    ],
    advantages: [
      "High storage density with fewer working aisles than selective pallet racking.",
      "Forklifts load and unload from the front aisle only, reducing handling time and rack impact damage.",
      "Supports multiple SKUs per bay height (2 to 6+ pallets deep per lane) for medium-to-high turnover goods.",
      "Faster picking and replenishment cycles without driving inside the racking structure.",
    ],
    galleryImages: [
      "/images/gallery/gallery-07.jpg",
      "/images/gallery/gallery-06.jpg",
      "/images/products/selective-pallet-3.jpg",
    ],
  },
  {
    slug: "drive-in-pallet-racking",
    name: "Drive-In Pallet Racking",
    group: "Racking & Mezzanines",
    tagline: "Aisle-free deep-lane block pallet storage",
    description:
      "Forklift-accessible drive-in and drive-through pallet racking built for homogeneous SKUs requiring maximum floor-space density.",
    variants: ["Drive-In Pallet Rack", "Drive-Through Racking", "High-Density Block Storage"],
    application: "Cold Storage, Food & Beverage, Bulk Raw Materials",
    imageUrl: "/images/products/drive-in-3.jpg",
    bannerImageUrl: "/images/products/drive-in-banner.jpg",
    overview: [
      "This system is based on the storage by accumulation principle, which enables the highest use of available space in terms of both area and height.",
      "Drive-in racking is designed for the storage of homogenous products. It accommodates a large number of pallets for each SKU.",
      "The system is frequently used in cold stores (refrigeration and freezing) which require maximum use of space for the storage of products in a controlled temperature.",
    ],
    advantages: [
      "Maximum profitability of the available space (up to 85%).",
      "Removal of aisles between the racking.",
      "Rigorous control of entries and exits.",
      "Allows as many SKUs as loading lanes.",
    ],
    galleryImages: [
      "/images/products/drive-in-1.jpg",
      "/images/products/drive-in-2.jpg",
      "/images/products/drive-in-3.jpg",
    ],
  },
  {
    slug: "long-span-racking",
    name: "Long Span Racking",
    group: "Racking & Mezzanines",
    tagline: "Heavy, Medium & Light Duty modular shelving",
    description:
      "Versatile boltless and bolted long-span steel shelving engineered across Heavy Duty, Medium Duty, and Light Duty load ratings.",
    variants: ["Heavy Duty Racking", "Medium Duty Rack", "Light Duty Rack"],
    application: "Factories, Spare Parts, Retail & Archive Stores",
    imageUrl: "/images/gallery/gallery-01.jpg",
    overview: [
      "Long Span Racking bridges the gap between pallet racking and light shelving for hand-loaded cartons, loose parts, and bulky non-palletized inventory. Engineered across Heavy Duty Racking, Medium Duty Rack, and Light Duty Rack ratings.",
      "Wide-span steel beams without center uprights allow unobstructed manual picking from both sides, while modular boltless/bolted slots adjust effortlessly as SKU sizes evolve.",
    ],
    advantages: [
      "Available in Heavy Duty Racking (450–900+ kg/level), Medium Duty Rack (300–600 kg/level), and Light Duty Rack (100–250 kg/level).",
      "Wide unobstructed bay spans for bulky cartons, spare parts, and archive boxes.",
      "Quick modular reconfiguration with adjustable shelf pitches and steel or timber decking.",
      "Maximizes vertical storeroom height with safe, ergonomic manual picking.",
    ],
    galleryImages: [
      "/images/gallery/gallery-01.jpg",
      "/images/slotted-angle-rack.jpg",
      "/images/gallery/gallery-10.jpg",
    ],
  },
  {
    slug: "automobile-rack",
    name: "Automobile Rack",
    group: "High-Density & Specialized",
    tagline: "Tailored OEM & service-center parts racking",
    description:
      "Dedicated automotive storage racks engineered for tyres, windshields, exhausts, body panels, and compartmentalized spare parts.",
    variants: ["Tyre Storage Rack", "Windshield & Glass Rack", "Auto Spare Parts Shelving"],
    application: "Automotive OEMs, Dealerships & Service Workshops",
    imageUrl: "/images/gallery/gallery-04.jpg",
    bannerImageUrl: "/images/products/automobile-rack-banner.jpg",
    overview: [
      "Automobile Racks are purpose-engineered for bulky, irregular, and high-value automotive components including tyres, windshields, exhausts, bumpers, engines, and compartmentalized spare parts.",
      "Custom cradle bars, vertical dividers, and cushioned contact rails protect painted body panels and glass while maximizing vertical parts-room density.",
    ],
    advantages: [
      "Dedicated configurations for tyres, windshields, body panels, and small spare parts.",
      "Maximizes vertical dealership and OEM warehouse space without cluttering shop floors.",
      "Protected contact surfaces prevent scratching or deformation of painted and glass components.",
      "Faster part retrieval for service bays and assembly-line replenishment.",
    ],
    galleryImages: [
      "/images/gallery/gallery-04.jpg",
      "/images/industries/automobile-workshops.jpg",
      "/images/gallery/gallery-03.jpg",
    ],
  },
  {
    slug: "multi-tier-racking",
    name: "Multi-Tier Racking",
    group: "Racking & Mezzanines",
    tagline: "Two-tier & three-tier manual picking walkways",
    description:
      "High-rise multi-level shelving structures with integrated steel catwalks, staircases, and safety handrails to double or triple picking density.",
    variants: ["Two-Tier Racking", "Three-Tier Racking", "Multi-Tier Walkway System"],
    application: "E-Commerce Fulfillment, Pharma & Auto Components",
    imageUrl: "/images/products/multi-tier-3.jpg",
    bannerImageUrl: "/images/products/multi-tier-banner.jpg",
    overview: [
      "Heavy Multi-tier racking is the construction of shelving at two or more levels using the same components used for Pallet racking, Heavy duty racking or Medium duty racking. Multi-tier Shelving is suitable for medium to large size warehouses and is ideal for storage and distribution of large small-parts SKUs with medium turnover.",
      "Multi-tier shelving provides storage space at multiple levels, maximizing the utilization of vertical space available in a warehouse and making it easier for businesses to store more inventory and increase overall warehouse capacity.",
    ],
    advantages: [
      "Ideal system for manufacturing operations and spare parts storage.",
      "Optimum utilization of warehouse vertical space.",
      "Compact storage with manual handling.",
    ],
    galleryImages: [
      "/images/products/multi-tier-1.jpg",
      "/images/products/multi-tier-2.jpg",
      "/images/products/multi-tier-3.jpg",
    ],
  },
  {
    slug: "mezzanine-floor",
    name: "Mezzanine Floor",
    group: "Racking & Mezzanines",
    tagline: "Relocatable structural steel overhead platforms",
    description:
      "Heavy-duty modular and rack-supported mezzanine floors creating additional storage, assembly, or office levels without civil construction.",
    variants: ["Modular Mezzanine Floor", "Rack-Supported Mezzanine", "Slotted Angle Mezzanine"],
    application: "Factories, Warehouses & Industrial Plants",
    imageUrl: "/images/products/mezzanine-1.jpg",
    bannerImageUrl: "/images/products/mezzanine-banner.jpg",
    overview: [
      "Mezzanine Floor System is a quick-to-install modular interlocking system aimed at achieving additional space for storage or office in a cost-effective way. This system can expand the storage area without the need for any additional material handling equipment.",
    ],
    advantages: [
      "This solution takes a standard load up to 1000kg/m2.",
      "Creating additional space.",
    ],
    galleryImages: ["/images/products/mezzanine-1.jpg", "/images/products/mezzanine-2.jpg"],
  },
  {
    slug: "bins-flow-fifo-rack",
    name: "Bins Flow Rack / FIFO Rack",
    group: "High-Density & Specialized",
    tagline: "Gravity roller-track first-in, first-out flow",
    description:
      "Inclined roller-track carton and bin flow racking ensuring automatic stock rotation, ergonomic line-side picking, and zero aisle congestion.",
    variants: ["Bins Flow Rack", "FIFO Gravity Flow Rack", "Line-Side Kanban Rack"],
    application: "Assembly Lines, Pharma, FMCG & E-Commerce",
    imageUrl: "/images/gallery/gallery-15.jpg",
    bannerImageUrl: "/images/products/bins-flow-fifo-banner.jpg",
    overview: [
      "Bins Flow / FIFO Racks use inclined gravity roller tracks to move cartons, totes, and bins smoothly from the rear loading aisle to the front picking face.",
      "Designed on the First-In, First-Out (FIFO) principle, older stock automatically feeds forward to the operator—making it essential for pharma, FMCG, and high-speed assembly lines.",
    ],
    advantages: [
      "Automated FIFO stock rotation eliminates manual sorting and expiry guesswork.",
      "Separate loading and picking sides reduce aisle congestion and boost picking speed.",
      "High space efficiency with compact, ergonomic line-side presentation.",
      "Supports varied carton and plastic bin sizes with adjustable roller tracks.",
    ],
    galleryImages: [
      "/images/gallery/gallery-15.jpg",
      "/images/gallery/gallery-17.jpg",
      "/images/gallery/gallery-14.jpg",
    ],
  },
  {
    slug: "mobile-compactor-optimizer",
    name: "Mobile Compactor / Optimizer",
    group: "High-Density & Specialized",
    tagline: "Track-mounted high-density aisleless storage",
    description:
      "Mechanically driven mobile compactor carriages that eliminate fixed aisles and double storage capacity in offices, banks, and cleanrooms.",
    variants: ["Mobile Compactor System", "Manual Drive Optimizer", "Archive Compactor Rack"],
    application: "Hospitals, Banks, Libraries, Labs & Corporate Archives",
    imageUrl: "/images/gallery/gallery-16.jpg",
    bannerImageUrl: "/images/products/mobile-compactor-banner.jpg",
    overview: [
      "Mobile Compactor / Optimizer systems mount high-strength steel shelving onto heavy-duty wheeled carriages running along precision floor rails, eliminating dead static aisles.",
      "Operators turn an ergonomic mechanical drive wheel (or use push-pull handles) to open only the specific aisle needed, doubling storage capacity within the same room footprint.",
    ],
    advantages: [
      "Increases usable storage capacity by 50% to 80% within the exact same floor area.",
      "Central locking mechanism protects confidential files, pharmaceuticals, and tools from dust and unauthorized access.",
      "Anti-tilt tracks and smooth geared drives ensure effortless, safe daily operation.",
      "Ideal for high-cost office real estate, hospital records, banks, and cleanrooms.",
    ],
    galleryImages: [
      "/images/gallery/gallery-16.jpg",
      "/images/gallery/gallery-20.jpg",
      "/images/gallery/gallery-21.jpg",
    ],
  },
  {
    slug: "die-mold-storage-rack",
    name: "Die Mold Storage Rack",
    group: "High-Density & Specialized",
    tagline: "Roll-out heavy-duty drawer racks for dies & moulds",
    description:
      "Heavy-duty structural racks with smooth-gliding lockable pull-out drawers for safe crane or hoist handling of heavy dies and moulds.",
    variants: ["Full-Extension Die Rack", "Half-Pull Mold Rack", "Hoist-Ready Tooling Rack"],
    application: "Injection Molding, Tool Rooms & Press Shops",
    imageUrl: "/images/products/die-mold-rack.jpg",
    bannerImageUrl: "/images/products/die-mold-banner.jpg",
    overview: [
      "Die Mold Storage Racks are heavy-duty structural steel racks fitted with smooth-gliding, lockable pull-out drawer shelves engineered for heavy stamping dies, injection moulds, and tooling.",
      "Each drawer extends out cleanly so an overhead EOT crane, jib crane, or stacker can vertically lift heavy dies without risky floor-dragging or awkward rigging.",
    ],
    advantages: [
      "Extreme load-bearing capacity from several hundred kilograms to multi-ton dies per drawer.",
      "Roll-out drawers enable safe vertical crane or hoist lifting, reducing workplace injury risks.",
      "Protects precision-machined moulds from collisions, scratches, and shop-floor debris.",
      "Organizes heavy tooling vertically to reclaim valuable production floor space.",
    ],
    galleryImages: [
      "/images/products/die-mold-rack.jpg",
      "/images/gallery/gallery-19.jpg",
      "/images/industries/factories-plants.jpg",
    ],
  },
  {
    slug: "cantilever-racking",
    name: "Cantilever Racking",
    group: "High-Density & Specialized",
    tagline: "Unobstructed arms for long & irregular loads",
    description:
      "Single- and double-sided cantilevered arm racking engineered for steel pipes, bars, structural sections, timber, and sheet bundles.",
    variants: ["Single-Sided Cantilever", "Double-Sided Cantilever", "Heavy Steel Bar Rack"],
    application: "Steel Yards, Timber, Fabrication & Hardware",
    imageUrl: "/images/gallery/gallery-18.jpg",
    bannerImageUrl: "/images/products/cantilever-banner.jpg",
    overview: [
      "Cantilever Racking is built without front upright columns, using heavy-duty vertical columns, anchored bases, and projecting horizontal arms to store long, bulky, or irregularly shaped materials.",
      "Available in single-sided and double-sided configurations, it handles steel pipes, structural bars, aluminum extrusions, timber planks, and sheet bundles with unobstructed forklift or crane access.",
    ],
    advantages: [
      "Open-front column-free design allows effortless loading of long and odd-sized goods.",
      "Vertically adjustable cantilever arms adapt to varying stock heights and bundle dimensions.",
      "Single- and double-sided layouts maximize yard and indoor warehouse space.",
      "Keeps long steel sections cleanly segregated for faster inventory checks and safer handling.",
    ],
    galleryImages: [
      "/images/gallery/gallery-18.jpg",
      "/images/industries/biotech-heavy-steel.jpg",
      "/images/about-warehouse-racks.jpg",
    ],
  },
  {
    slug: "metal-bins",
    name: "Metal Bins",
    group: "Bins, Pallets, Lockers & Cable Trays",
    tagline: "Stackable & crane-liftable industrial steel bins",
    description:
      "Fabricated mild steel and galvanized industrial storage bins, wire-mesh cages, and heavy-duty tote containers built for shop-floor handling.",
    variants: ["Heavy Duty Steel Bin", "Stackable Metal Crate", "Wire Mesh Storage Cage"],
    application: "Manufacturing Plants, Forging & Automotive Units",
    imageUrl: "/images/categories/metal-bin.jpg",
    bannerImageUrl: "/images/products/metal-bins-banner.jpg",
    overview: [
      "MEK Metal Bins are fabricated from heavy-gauge mild steel and galvanized sheets to store, stack, and transport loose forgings, fasteners, castings, and sharp industrial components.",
      "Built to withstand abrasive shop-floor conditions and high-load stacking, they outperform plastic or wooden crates in heavy manufacturing and automotive environments.",
    ],
    advantages: [
      "High load-bearing strength for sharp, hot, or heavy metal parts without cracking or warping.",
      "Stackable and crane/forklift-liftable designs speed up shop-floor material movement.",
      "Non-combustible steel construction improves plant fire safety and reduces lifecycle cost.",
      "Custom sizes, half-drop gates, and wire-mesh sides tailored to your part dimensions.",
    ],
    galleryImages: [
      "/images/categories/metal-bin.jpg",
      "/images/gallery/gallery-22.jpg",
      "/images/gallery/gallery-23.jpg",
    ],
  },
  {
    slug: "metal-pallets",
    name: "Metal Pallets",
    group: "Bins, Pallets, Lockers & Cable Trays",
    tagline: "High-load fabricated steel & GI warehouse pallets",
    description:
      "Corrosion-resistant mild steel and galvanized pallets engineered for heavy racking loads, high-temperature zones, and long service life.",
    variants: ["Two-Way Steel Pallet", "Four-Way Forklift Pallet", "Galvanized Metal Pallet"],
    application: "Heavy Manufacturing, Pharma & Export Warehousing",
    imageUrl: "/images/products/metal-pallet.webp",
    bannerImageUrl: "/images/products/metal-pallets-banner.jpg",
    overview: [
      "Metal Pallets are fabricated from high-tensile mild steel and galvanized (GI) channels to replace wooden pallets in heavy-load, high-hygiene, and automated warehouse environments.",
      "Unlike wood, steel pallets never splinter, absorb moisture, or harbor pests—providing consistent structural deflection performance on selective, drive-in, and shuttle racks.",
    ],
    advantages: [
      "Non-combustible, moisture-proof, and pest-free construction ideal for pharma and export.",
      "High static and dynamic racking load capacities without sagging or splintering.",
      "Available in two-way and four-way forklift/pallet-truck entry configurations.",
      "Long service life and 100% recyclability lower total cost of ownership.",
    ],
    galleryImages: [
      "/images/products/metal-pallet.webp",
      "/images/categories/plastic-pallets.jpg",
      "/images/gallery/gallery-14.jpg",
    ],
  },
  {
    slug: "cable-trays",
    name: "Cable Trays",
    group: "Bins, Pallets, Lockers & Cable Trays",
    tagline: "Perforated, ladder & raceway cable management",
    description:
      "Precision roll-formed GI, powder-coated, and stainless-steel cable trays with bends, couplers, and reducers for industrial power routing.",
    variants: ["Perforated Cable Tray", "Ladder Type Cable Tray", "GI Cable Raceway"],
    application: "Factories, Power Plants, Data Centers & Commercial",
    imageUrl: "/images/cable-tray.jpg",
    bannerImageUrl: "/images/products/cable-trays-banner.jpg",
    overview: [
      "MEK Cable Trays provide structured overhead and wall-mounted pathways to route, support, and protect heavy power cables, instrumentation wiring, and data networks across industrial plants.",
      "Manufactured in Perforated, Ladder Type, and GI Raceway profiles with matching bends, tees, couplers, and reducers in galvanized, powder-coated, and stainless-steel finishes.",
    ],
    advantages: [
      "Perforated and ladder designs maximize airflow to prevent cable overheating and derating.",
      "Keeps factory floors clear of tangled wiring, improving workplace safety and maintenance access.",
      "High structural rigidity over long spans in GI, powder-coated, and SS finishes.",
      "Complete accessory range (elbows, tees, risers, couplers) for fast site installation.",
    ],
    galleryImages: [
      "/images/cable-tray.jpg",
      "/images/categories/cable-raceway.jpg",
      "/images/engineering/cnc-steel-fabrication.jpg",
    ],
  },
  {
    slug: "worker-lockers",
    name: "Worker Lockers",
    group: "Bins, Pallets, Lockers & Cable Trays",
    tagline: "Multi-compartment ventilated industrial lockers",
    description:
      "Powder-coated CRC steel worker lockers with louvered ventilation, padlock/cam-lock options, and multi-door configurations.",
    variants: ["6-Door Industrial Locker", "12-Door Staff Locker", "18-Door Factory Locker"],
    application: "Factories, Hospitals, Warehouses & Institutions",
    imageUrl: "/images/worker-locker-storewell.jpg",
    bannerImageUrl: "/images/products/worker-lockers-banner.jpg",
    overview: [
      "MEK Worker Lockers are heavy-gauge CRC steel lockers engineered for factory change rooms, hospitals, warehouses, and institutions to securely store staff uniforms, PPE, and personal belongings.",
      "Finished in 7-tank pretreated, anti-corrosion powder coat with louvered ventilation doors, reinforced hinges, and padlock or cam-lock latches across 6-door, 12-door, and 18-door layouts.",
    ],
    advantages: [
      "Heavy-gauge powder-coated CRC steel resists daily industrial wear and corrosion.",
      "Louvered air vents keep stored uniforms, safety shoes, and PPE fresh and dry.",
      "Secure individual compartments with padlock clasps or built-in cam locks.",
      "Modular multi-door configurations (6, 12, 18 doors) fit any staff room layout.",
    ],
    galleryImages: [
      "/images/worker-locker-storewell.jpg",
      "/images/gallery/gallery-24.jpg",
      "/images/gallery/gallery-20.jpg",
    ],
  },
];
