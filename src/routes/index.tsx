import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  Factory,
  Layers,
  Ruler,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { AboutSection } from "@/components/industrial/AboutSection";
import { ClientsMarquee } from "@/components/industrial/ClientsMarquee";
import { ContactInfoCards } from "@/components/industrial/ContactInfoCards";
import { EnquiryForm, EnquiryModal } from "@/components/industrial/EnquiryModal";
import { SiteFooter } from "@/components/industrial/SiteFooter";
import { SiteHeader } from "@/components/industrial/SiteHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CTA_MEDIA,
  ENGINEERING_MEDIA,
  HERO_MEDIA,
  INDUSTRIES_SERVED,
  KEY_METRICS,
  WHY_CHOOSE_PILLARS,
} from "@/data/industrial-storage";
import {
  CATEGORY_GROUPS,
  PRODUCT_CATEGORIES_CATALOG,
  type CategoryGroup,
} from "@/data/product-categories";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEK Structural Engineering Pvt. Ltd. — Industrial Storage & Racking Systems" },
      {
        name: "description",
        content:
          "Established 1966. Manufacturers and exporters of pallet racking, mezzanine floors, slotted angle racks, mobile compactors, cable trays, and material handling equipment.",
      },
      {
        property: "og:title",
        content: "MEK Structural Engineering Pvt. Ltd. — Industrial Storage & Racking Systems",
      },
      {
        property: "og:description",
        content:
          "Established 1966. Manufacturers and exporters of pallet racking, mezzanine floors, slotted angle racks, mobile compactors, cable trays, and material handling equipment.",
      },
    ],
  }),
  component: Index,
});

const PILLAR_ICONS = [ShieldCheck, Factory, Compass, Wrench];

function Index() {
  const [activeGroup, setActiveGroup] = useState<CategoryGroup>("All");
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = true;
    void Promise.resolve(video.play?.()).catch(() => {});
  }, []);

  const filteredProducts =
    activeGroup === "All"
      ? PRODUCT_CATEGORIES_CATALOG
      : PRODUCT_CATEGORIES_CATALOG.filter((product) => product.group === activeGroup);

  const visibleProducts = showAllProducts ? filteredProducts : filteredProducts.slice(0, 6);

  const handleOpenEnquiry = (productName?: string) => {
    setSelectedProduct(productName);
    setEnquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white text-slate-900">
          <div className="absolute inset-0">
            <video
              ref={heroVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster={HERO_MEDIA.imageUrl}
              aria-label={HERO_MEDIA.imageAlt}
              onEnded={(event) => {
                event.currentTarget.currentTime = 0;
                void Promise.resolve(event.currentTarget.play?.()).catch(() => {});
              }}
              className="h-full w-full object-cover object-center"
            >
              <source src={HERO_MEDIA.videoUrl} type="video/mp4" />
            </video>
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
            <div className="max-w-3xl space-y-6">
              <Badge className="border-white/40 bg-primary/90 text-white hover:bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider shadow-xs">
                Est. 1966 &bull; Where Quality Is Commitment
              </Badge>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-6xl">
                Premium Industrial Storage Systems &amp; Material Handling Equipment
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] sm:text-lg">
                MEK Structural Engineering Pvt. Ltd. manufactures, supplies, and exports Pallet
                Racks, Slotted Angle Mezzanine Floors, Mobile Compactors, Cable Trays, Goods Lifts,
                Scissor Lifts, and Dock Levelers crafted from top-grade mild and stainless steel.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => handleOpenEnquiry()}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-md"
                >
                  Request Custom Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-white/90 text-slate-900 hover:bg-white hover:text-slate-950 shadow-sm"
                >
                  <a href="#products">
                    Explore {PRODUCT_CATEGORIES_CATALOG.length} Product Categories
                  </a>
                </Button>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/25 pt-8 sm:grid-cols-4 lg:gap-8">
              {KEY_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="font-display text-2xl font-extrabold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] sm:text-sm">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sliding Clients Logo Row */}
        <ClientsMarquee />

        {/* About Us Section */}
        <AboutSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Products Catalog Section */}
        <section id="products" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  Product Portfolio
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Industrial Racking &amp; Storage Systems
                </h2>
                <p className="text-base text-muted-foreground">
                  Select a category to filter our core racking, mezzanine, and specialized
                  material-handling solutions.
                </p>
              </div>

              {/* Category Filter Tabs + Expand All Dropdown */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Filter storage systems by category"
                  className="flex flex-wrap gap-2"
                >
                  {CATEGORY_GROUPS.map((group) => {
                    const isActive = activeGroup === group;
                    return (
                      <button
                        key={group}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveGroup(group)}
                        className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                          isActive
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "border border-border bg-secondary/60 text-foreground/80 hover:bg-secondary"
                        }`}
                      >
                        {group}
                      </button>
                    );
                  })}
                </div>

                {filteredProducts.length > 6 && (
                  <button
                    type="button"
                    aria-expanded={showAllProducts}
                    onClick={() => setShowAllProducts((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-accent/40 bg-accent/10 px-3.5 py-2 text-xs font-bold text-accent transition-colors hover:bg-accent hover:text-accent-foreground sm:text-sm"
                  >
                    <span>
                      {showAllProducts ? "Show Top 6" : `View All (${filteredProducts.length})`}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        showAllProducts ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Product Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <article
                  key={product.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
                >
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="relative aspect-[16/10] overflow-hidden bg-muted"
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-primary/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground backdrop-blur-xs">
                      {product.group}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-bold text-foreground shadow-xs">
                      <Layers className="h-3.5 w-3.5 text-accent" />
                      {product.variants.length} {product.variants.length === 1 ? "Model" : "Models"}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <Link
                      to="/products/$slug"
                      params={{ slug: product.slug }}
                      className="font-display text-xl font-bold text-foreground transition-colors hover:text-accent"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-xs font-semibold text-accent">{product.tagline}</p>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>

                    {product.variants.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {product.variants.slice(0, 4).map((variant) => (
                          <li
                            key={variant}
                            className="rounded border border-border bg-secondary/40 px-2 py-0.5 text-[11px] font-medium text-foreground/80"
                          >
                            {variant}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                      <Button asChild variant="outline" className="flex-1 font-semibold">
                        <Link to="/products/$slug" params={{ slug: product.slug }}>
                          Explore Category
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        onClick={() => handleOpenEnquiry(product.name)}
                        className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                      >
                        Enquire Now
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering & Fabrication Section */}
        <section
          id="engineering"
          className="scroll-mt-20 border-y border-border bg-secondary/45 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Design to Installation
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Precision Engineering &amp; Automated Steel Fabrication
              </h2>
              <p className="text-base text-muted-foreground">
                Every racking installation begins with structural load modeling and ends with
                in-house roll-formed high-tensile steel components.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Layout Engineering Card */}
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                <div className="aspect-[16/9] overflow-hidden bg-muted">
                  <img
                    src={ENGINEERING_MEDIA.layoutImageUrl}
                    alt={ENGINEERING_MEDIA.layoutImageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-4 p-6">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                    <Ruler className="h-4 w-4" />
                    Warehouse CAD &amp; Structural Engineering
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Optimized Aisle Geometry &amp; Seismic Load Modeling
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    We analyze pallet dimensions, reach-truck turning clearances, slab bearing
                    capacity, and fire-sprinkler clearances to deliver stamped CAD layouts before
                    fabrication starts.
                  </p>
                  <ul className="grid grid-cols-1 gap-2 pt-1 text-sm text-foreground/90 sm:grid-cols-2">
                    {[
                      "2D / 3D CAD layout drawings",
                      "FEM & RMI deflection checks",
                      "Slab point-load verification",
                      "VNA & standard aisle profiling",
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Steel Fabrication Card */}
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                <div className="aspect-[16/9] overflow-hidden bg-muted">
                  <img
                    src={ENGINEERING_MEDIA.fabricationImageUrl}
                    alt={ENGINEERING_MEDIA.fabricationImageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-4 p-6">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                    <Factory className="h-4 w-4" />
                    In-House Steel Manufacturing
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    CNC Roll-Forming &amp; 7-Tank Powder Coating
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    High-yield structural steel coils are precision-punched on 50 mm / 75 mm
                    pitches, robotically welded at end-connectors, and finished in high-visibility
                    industrial powder coat.
                  </p>
                  <ul className="grid grid-cols-1 gap-2 pt-1 text-sm text-foreground/90 sm:grid-cols-2">
                    {[
                      "High-tensile IS / EN steel grades",
                      "Robotic connector-plate welding",
                      "7-tank anti-corrosion pretreatment",
                      "Batch traceability & QA testing",
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries Served Section */}
        <section id="industries" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Sector Expertise
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Industries We Equip
              </h2>
              <p className="text-base text-muted-foreground">
                Purpose-configured storage infrastructure supporting high-velocity distribution,
                discrete manufacturing, and heavy industrial yards.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIES_SERVED.map((industry) => (
                <div
                  key={industry.id}
                  className="group overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={industry.imageUrl}
                      alt={industry.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <h3 className="absolute bottom-3 left-4 right-4 font-display text-xl font-bold text-white">
                      {industry.name}
                    </h3>
                  </div>
                  <div className="space-y-3 p-5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {industry.description}
                    </p>
                    <div className="rounded-md bg-secondary/70 px-3 py-2 text-xs">
                      <span className="font-semibold text-foreground">Recommended: </span>
                      <span className="text-muted-foreground">{industry.systems}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          id="why-us"
          className="scroll-mt-20 border-t border-border bg-secondary/45 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Company Profile &bull; Est. 1966
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Choose MEK Structural Engineering
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index] ?? ShieldCheck;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-border bg-card p-6 shadow-xs"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Full-Width CTA Banner */}
        <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20">
          <div className="absolute inset-0">
            <img
              src={CTA_MEDIA.imageUrl}
              alt={CTA_MEDIA.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-primary/85" />
          </div>
          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Planning a New Warehouse or Expansion?
              </h2>
              <p className="text-base text-primary-foreground/85">
                Get a custom bay-by-bay CAD layout and structural load quotation tailored to your
                pallet specs and clear height.
              </p>
            </div>
            <Button
              type="button"
              size="lg"
              onClick={() => handleOpenEnquiry("Custom Turnkey Warehouse Solution")}
              className="bg-white text-primary hover:bg-sky-50 font-semibold shrink-0 shadow-md"
            >
              Get Free Layout Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>

        {/* Contact & Enquiry Section */}
        <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    Project Enquiry
                  </span>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    Request Specifications &amp; Pricing
                  </h2>
                  <p className="text-base text-muted-foreground">
                    Share your facility dimensions and load requirements below. Our engineering team
                    uses these parameters to prepare rack elevations, anchor specs, and commercial
                    proposals.
                  </p>
                </div>

                <div className="space-y-3 rounded-xl border border-border bg-secondary/50 p-5">
                  <h3 className="font-display text-base font-bold text-foreground">
                    What to Include for a Fast Quote
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {[
                      "Warehouse clear height & total floor area",
                      "Pallet dimensions (L × W × H) & max unit weight",
                      "Material handling equipment (reach truck / forklift)",
                      "Target number of pallet positions or shelves",
                    ].map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:col-span-7">
                <EnquiryForm idPrefix="section-enquiry" />
              </div>
            </div>

            {/* Contact Info Cards below Project Enquiry */}
            <div className="mt-12">
              <ContactInfoCards />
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
    </div>
  );
}
