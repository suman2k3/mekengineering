export interface BlogPost {
  slug: string;
  title: string;
  category: "Racking Systems" | "Space Optimization" | "Engineering & Safety";
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  content: string[];
  keyTakeaways: string[];
}

export const BLOG_CATEGORIES = [
  "All",
  "Racking Systems",
  "Space Optimization",
  "Engineering & Safety",
] as const;

export type BlogCategoryFilter = (typeof BLOG_CATEGORIES)[number];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "selective-vs-drive-in-vs-radio-shuttle-pallet-racking",
    title: "How to Choose Between Selective, Drive-In, and Radio Shuttle Pallet Racking",
    category: "Racking Systems",
    date: "December 10, 2026",
    readTime: "5 min read",
    author: "MEK Engineering Desk",
    excerpt:
      "Compare SKU selectivity, forklift aisle requirements, FIFO/LIFO flow, and floor-space density to select the right heavy-duty pallet racking architecture.",
    imageUrl: "/images/products/selective-pallet-banner.jpg",
    imageAlt: "High-bay selective pallet racking aisle in an industrial warehouse",
    content: [
      "Choosing the right pallet racking system is one of the highest-impact decisions in warehouse design. Every facility balances two competing priorities: direct access to individual SKUs (selectivity) and maximum pallet positions per square foot (density).",
      "Selective Pallet Racking remains the universal benchmark when you manage a wide variety of SKUs requiring 100% direct forklift access to every pallet position. Working aisle widths are tailored to your reach trucks or counterbalanced forklifts, and long-span beams can be integrated at lower levels for manual carton picking.",
      "When your inventory consists of large batches of homogeneous products—especially in cold stores or beverage distribution—Drive-In Pallet Racking eliminates intermediate aisles using the storage-by-accumulation principle, reclaiming up to 85% of available floor and height volume.",
      "For high-throughput facilities seeking both deep-lane density and faster loading cycles, Radio Pallet Shuttle Racking replaces forklift entry inside the racks with operator-controlled powered shuttles that support both FIFO and LIFO workflows down to -30°C.",
    ],
    keyTakeaways: [
      "Use Selective Pallet Racking for high SKU variety and 100% single-pallet access.",
      "Choose Drive-In Racking for homogeneous bulk pallets and cold-room space maximization.",
      "Adopt Radio Pallet Shuttle Racking to eliminate forklift rack-impact damage and automate deep-lane handling.",
    ],
  },
  {
    slug: "mezzanine-floors-vs-multi-tier-racking-vertical-space",
    title: "Mezzanine Floors vs. Multi-Tier Racking: Maximizing Vertical Warehouse Space",
    category: "Space Optimization",
    date: "December 04, 2026",
    readTime: "4 min read",
    author: "MEK Design & CAD Team",
    excerpt:
      "Double or triple usable storage capacity without civil construction by matching clear warehouse height with modular mezzanine decks or multi-tier walkways.",
    imageUrl: "/images/products/multi-tier-banner.jpg",
    imageAlt: "Multi-tier structural warehouse racking with yellow safety walkways and stairs",
    content: [
      "Rising industrial real estate costs make expanding upward far more economical than leasing or building additional floor area. Before committing to new construction, facilities with 6 m to 12 m clear heights can unlock 2x to 3x capacity using structural steel vertical systems.",
      "A Modular Mezzanine Floor creates an unobstructed elevated platform—capable of supporting standard loads up to 1,000 kg/m²—ideal for bulk staging, assembly lines, packaging zones, or elevated site offices without civil masonry.",
      "In contrast, Multi-Tier Racking integrates two or more levels of shelving directly with steel catwalk walkways, staircases, and safety handrails. This architecture excels for medium-to-large warehouses handling thousands of small-parts SKUs and manual order picking.",
      "Our CAD engineering team evaluates slab point-loads, column grid spacing, sprinkler clearances, and goods-lift integration so your vertical expansion complies with structural deflection limits from day one.",
    ],
    keyTakeaways: [
      "Mezzanine Floors support up to 1,000 kg/m² for open-deck storage, production, or office space.",
      "Multi-Tier Racking maximizes vertical density for high-SKU manual picking operations.",
      "Both systems are relocatable and avoid lengthy civil construction timelines.",
    ],
  },
  {
    slug: "industrial-racking-safety-load-rating-inspection-checklist",
    title: "Essential Safety & Load-Rating Checklist for Industrial Racking Systems",
    category: "Engineering & Safety",
    date: "November 26, 2026",
    readTime: "6 min read",
    author: "MEK Quality & QA Team",
    excerpt:
      "Key structural checks—from baseplate anchoring and upright plumbness to beam deflection and aisle protection—for ISO-compliant warehouse operations.",
    imageUrl: "/images/engineering/warehouse-cad-engineering.jpg",
    imageAlt: "Warehouse structural engineering layout and CAD load planning",
    content: [
      "Heavy-duty storage racks carry tens of tons of elevated inventory above active warehouse aisles every day. Maintaining structural integrity starts during engineering design and continues through periodic after-sales inspections.",
      "First, every bay configuration must match verified Uniformly Distributed Load (UDL) ratings across Heavy Duty, Medium Duty, and Light Duty beams, with clear load-notice plaques mounted at aisle ends.",
      "Second, upright frames require precision leveling, heavy-duty anchor bolting into verified concrete slabs, and column guards at forklift turning corners to absorb accidental impacts.",
      "Finally, scheduling periodic maintenance inspections with trained field engineers ensures bent braces, missing safety locking pins, or overloaded shelves are corrected before they disrupt plant operations.",
    ],
    keyTakeaways: [
      "Always display verified UDL load-capacity signage on every pallet and long-span bay.",
      "Protect end-of-aisle uprights with bolted steel column guards and barrier rails.",
      "Schedule periodic post-installation inspections to catch beam deflection or anchor wear early.",
    ],
  },
];
