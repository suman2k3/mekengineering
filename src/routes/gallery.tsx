import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, ChevronLeft, ChevronRight, ChevronsRight, ZoomIn } from "lucide-react";

import { EnquiryModal } from "@/components/industrial/EnquiryModal";
import { SiteFooter } from "@/components/industrial/SiteFooter";
import { SiteHeader } from "@/components/industrial/SiteHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — MEK Structural Engineering Pvt. Ltd." },
      {
        name: "description",
        content:
          "Explore MEK Structural Engineering warehouse racking installations, slotted angle systems, die mould racks, mezzanine floors, mobile compactors, and 3D CAD layouts.",
      },
      {
        property: "og:title",
        content: "Gallery — MEK Structural Engineering Pvt. Ltd.",
      },
      {
        property: "og:description",
        content:
          "Explore MEK Structural Engineering warehouse racking installations, slotted angle systems, die mould racks, mezzanine floors, mobile compactors, and 3D CAD layouts.",
      },
    ],
  }),
  component: GalleryPage,
});

type GalleryCategory =
  "All" | "Warehouse Installations" | "3D CAD & Engineering" | "Cabinets, Lockers & Tooling";

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  productName: string;
  caption: string;
  imageUrl: string;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Warehouse Installations",
  "3D CAD & Engineering",
  "Cabinets, Lockers & Tooling",
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-01",
    title: "Long Span Heavy-Duty Racking Installation",
    category: "Warehouse Installations",
    productName: "Pallet & Long Span Racking System",
    caption: "Multi-bay steel decking long-span racking installed for bulk industrial storage.",
    imageUrl: "/images/gallery/gallery-01.jpg",
  },
  {
    id: "gallery-02",
    title: "Modular Steel Shelving Unit",
    category: "Warehouse Installations",
    productName: "Slotted Angle Racks",
    caption: "Powder-coated blue steel upright shelving with heavy-duty particle/steel decking.",
    imageUrl: "/images/gallery/gallery-02.jpg",
  },
  {
    id: "gallery-03",
    title: "Pigeon-Hole Compartment Rack",
    category: "Warehouse Installations",
    productName: "Slotted Angle Racks",
    caption:
      "Slotted angle pigeon-hole storage with partition plates, stoppers, and label holders.",
    imageUrl: "/images/gallery/gallery-03.jpg",
  },
  {
    id: "gallery-04",
    title: "Heavy-Duty Die Mould Rack",
    category: "Warehouse Installations",
    productName: "Die Mould Rack",
    caption: "Reinforced orange-and-blue die mould storage rack holding heavy industrial dies.",
    imageUrl: "/images/gallery/gallery-04.jpg",
  },
  {
    id: "gallery-05",
    title: "Selective Pallet Racking 3D Layout",
    category: "3D CAD & Engineering",
    productName: "Pallet & Long Span Racking System",
    caption:
      "3D warehouse engineering model illustrating pallet bays and forklift aisle clearance.",
    imageUrl: "/images/gallery/gallery-05.jpg",
  },
  {
    id: "gallery-06",
    title: "High-Bay Selective Pallet Aisle",
    category: "Warehouse Installations",
    productName: "Pallet & Long Span Racking System",
    caption:
      "Full-height industrial pallet racking aisle engineered for narrow-aisle reach trucks.",
    imageUrl: "/images/gallery/gallery-06.jpg",
  },
  {
    id: "gallery-07",
    title: "Drive-In Racking Structural Frame",
    category: "3D CAD & Engineering",
    productName: "Pallet & Long Span Racking System",
    caption: "3D structural frame elevation showing top bracing and pallet rail supports.",
    imageUrl: "/images/gallery/gallery-07.jpg",
  },
  {
    id: "gallery-08",
    title: "Radio Shuttle Deep-Lane System",
    category: "3D CAD & Engineering",
    productName: "FIFO Racks",
    caption: "High-density deep-lane pallet storage with automated shuttle rails and forklift.",
    imageUrl: "/images/gallery/gallery-08.jpg",
  },
  {
    id: "gallery-09",
    title: "FIFO / Push-Back Pallet Flow",
    category: "3D CAD & Engineering",
    productName: "FIFO Racks",
    caption: "3D material-flow racking layout for rapid inventory rotation and reach-truck access.",
    imageUrl: "/images/gallery/gallery-09.jpg",
  },
  {
    id: "gallery-10",
    title: "Two-Tier Racking & Catwalk System",
    category: "3D CAD & Engineering",
    productName: "Two Tier Rack",
    caption:
      "3D two-tier shelving layout with integrated mezzanine walkway, guardrail, and stairs.",
    imageUrl: "/images/gallery/gallery-10.jpg",
  },
  {
    id: "gallery-11",
    title: "Multi-Tier Warehouse Mezzanine Rack",
    category: "Warehouse Installations",
    productName: "Two Tier Rack",
    caption: "Installed multi-tier rack system with yellow safety handrails and central staircase.",
    imageUrl: "/images/gallery/gallery-11.jpg",
  },
  {
    id: "gallery-12",
    title: "High-Density Drive-In Warehouse Cutaway",
    category: "3D CAD & Engineering",
    productName: "Pallet & Long Span Racking System",
    caption: "Complete 3D warehouse cube utilization model for bulk palletized stock.",
    imageUrl: "/images/gallery/gallery-12.jpg",
  },
  {
    id: "gallery-13",
    title: "Structural Steel Mezzanine Floor",
    category: "3D CAD & Engineering",
    productName: "Mezzanine Floor",
    caption: "Relocatable heavy-load mezzanine platform with pallet loading gate and stairs.",
    imageUrl: "/images/gallery/gallery-13.jpg",
  },
  {
    id: "gallery-14",
    title: "Mobile Compactor Storage System",
    category: "Warehouse Installations",
    productName: "Mobile Compactor",
    caption: "Track-mounted high-density mobile compactor carriages with mechanical drive wheels.",
    imageUrl: "/images/gallery/gallery-14.jpg",
  },
  {
    id: "gallery-15",
    title: "Mobile Pallet Racking 3D System",
    category: "3D CAD & Engineering",
    productName: "Mobile Compactor",
    caption: "Heavy-duty rail-mounted mobile pallet racking maximizing warehouse floor density.",
    imageUrl: "/images/gallery/gallery-15.jpg",
  },
  {
    id: "gallery-16",
    title: "Carton Flow Gravity Roller Rack",
    category: "3D CAD & Engineering",
    productName: "FIFO Racks",
    caption: "Multi-tier inclined roller-track carton flow rack for high-speed order picking.",
    imageUrl: "/images/gallery/gallery-16.jpg",
  },
  {
    id: "gallery-17",
    title: "Pallet Flow Gravity Roller FIFO System",
    category: "3D CAD & Engineering",
    productName: "FIFO Racks",
    caption: "Heavy-duty pallet flow lanes with full-width steel rollers for strict FIFO rotation.",
    imageUrl: "/images/gallery/gallery-17.jpg",
  },
  {
    id: "gallery-18",
    title: "Double-Sided Cantilever Racking 3D",
    category: "3D CAD & Engineering",
    productName: "Cantilever Rack",
    caption: "Heavy structural cantilever bays engineered for long pipes, bars, and timber stock.",
    imageUrl: "/images/gallery/gallery-18.jpg",
  },
  {
    id: "gallery-19",
    title: "Industrial Pegboard Tool Cabinet",
    category: "Cabinets, Lockers & Tooling",
    productName: "Worker Locker & Office Storewell",
    caption: "Lockable workshop tool cabinet with perforated pegboard, bin doors, and drawers.",
    imageUrl: "/images/gallery/gallery-19.jpg",
  },
  {
    id: "gallery-20",
    title: "5-Drawer Flat Drawing & Die Cabinet",
    category: "Cabinets, Lockers & Tooling",
    productName: "Die Mould Rack",
    caption: "Heavy-gauge 5-drawer flat storage cabinet for engineering drawings, tools, and dies.",
    imageUrl: "/images/gallery/gallery-20.jpg",
  },
  {
    id: "gallery-21",
    title: "Steel Office Storewell Cabinet",
    category: "Cabinets, Lockers & Tooling",
    productName: "Worker Locker & Office Storewell",
    caption: "Scratch-proof, corrosion-resistant steel almirah with adjustable shelves for files.",
    imageUrl: "/images/gallery/gallery-21.jpg",
  },
  {
    id: "gallery-22",
    title: "Vertical Steel Filing Cabinets",
    category: "Cabinets, Lockers & Tooling",
    productName: "Worker Locker & Office Storewell",
    caption: "2-, 3-, and 4-drawer lockable steel filing cabinets with label holders.",
    imageUrl: "/images/gallery/gallery-22.jpg",
  },
  {
    id: "gallery-23",
    title: "Blue Steel Pigeon-Hole Bin Cabinet",
    category: "Cabinets, Lockers & Tooling",
    productName: "Slotted Angle Racks",
    caption: "Multi-compartment steel pigeon-hole cabinet for small hardware and spare parts.",
    imageUrl: "/images/gallery/gallery-23.jpg",
  },
  {
    id: "gallery-24",
    title: "16-Door Industrial Worker Locker",
    category: "Cabinets, Lockers & Tooling",
    productName: "Worker Locker & Office Storewell",
    caption: "Ventilated 16-compartment steel staff locker with individual key locks.",
    imageUrl: "/images/gallery/gallery-24.jpg",
  },
];

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem = activeIndex !== null ? (filteredItems[activeIndex] ?? null) : null;

  const handleOpenEnquiry = (productName?: string) => {
    setSelectedProduct(productName);
    setEnquiryOpen(true);
  };

  const handlePrev = () => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleNext = () => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex((activeIndex + 1) % filteredItems.length);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {/* Modern Gallery Hero Banner */}
        <section className="relative overflow-hidden border-b border-border bg-white py-16 text-slate-900 sm:py-20">
          <div className="absolute inset-0">
            <img
              src="/images/page-banner.jpg"
              alt="MEK Structural Engineering warehouse pallet racking installation"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-white/85 px-3.5 py-1 text-xs text-slate-700 shadow-xs backdrop-blur-xs"
            >
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <ChevronsRight className="h-3.5 w-3.5 text-accent" />
              <span className="font-semibold text-slate-950">Gallery</span>
            </nav>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-4 rounded-2xl border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur-md sm:p-8">
                <Badge className="border-primary/25 bg-primary/10 text-primary hover:bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  <Camera className="mr-1.5 h-3.5 w-3.5" />
                  Installations &amp; 3D CAD Engineering
                </Badge>
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                  Project &amp; Product Gallery
                </h1>
                <p className="text-base leading-relaxed text-slate-800 sm:text-lg">
                  Browse real warehouse installations, die mould racks, mobile compactors, and 3D
                  structural engineering layouts delivered by MEK Structural Engineering Pvt. Ltd.
                </p>
              </div>

              <div className="flex items-center gap-6 rounded-2xl border border-white/70 bg-white/85 px-6 py-4 shadow-sm backdrop-blur-md">
                <div>
                  <div className="font-display text-3xl font-extrabold text-primary">
                    {GALLERY_ITEMS.length}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-800">
                    Featured Projects
                  </div>
                </div>
                <div className="h-10 w-px bg-white/15" />
                <div>
                  <div className="font-display text-3xl font-extrabold text-white">1966</div>
                  <div className="text-xs font-medium uppercase tracking-wider text-primary-foreground/75">
                    Since Est.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Gallery Grid */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div
                role="tablist"
                aria-label="Filter gallery by category"
                className="flex flex-wrap gap-2"
              >
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCategory(category);
                        setActiveIndex(null);
                      }}
                      className={`cursor-pointer rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "border border-border bg-secondary/60 text-foreground/80 hover:bg-secondary"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                Showing {filteredItems.length} of {GALLERY_ITEMS.length} items &bull; Click any
                image to zoom
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${item.title} in lightbox`}
                    className="relative aspect-[16/11] w-full cursor-pointer overflow-hidden bg-white text-left"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-primary/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground backdrop-blur-xs">
                      {item.category}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-primary/90 px-2.5 py-1 text-[11px] font-semibold text-primary-foreground opacity-90 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5 text-accent" />
                      Zoom
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="font-display text-lg font-bold text-foreground">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {item.caption}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                      <span className="text-xs font-medium text-muted-foreground">
                        {item.productName}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenEnquiry(item.productName)}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-accent hover:underline"
                      >
                        Enquire
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onOpenEnquiry={handleOpenEnquiry} />

      <EnquiryModal
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        selectedProduct={selectedProduct}
      />

      {/* Gallery Lightbox Modal */}
      <Dialog
        open={Boolean(activeItem)}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
          {activeItem && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl font-bold">
                  {activeItem.title}
                </DialogTitle>
                <DialogDescription>
                  {activeItem.category} &bull; {activeItem.caption}
                </DialogDescription>
              </DialogHeader>

              <div className="relative overflow-hidden rounded-lg border border-border bg-white p-2">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="mx-auto max-h-[62vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={handlePrev}>
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <Button type="button" variant="outline" size="sm" onClick={handleNext}>
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    const product = activeItem.productName;
                    setActiveIndex(null);
                    handleOpenEnquiry(product);
                  }}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                >
                  Request Quote for This System
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
