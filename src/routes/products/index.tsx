import { useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronsRight, Layers, PackageCheck, Search } from "lucide-react";

import { EnquiryModal } from "@/components/industrial/EnquiryModal";
import { SiteFooter } from "@/components/industrial/SiteFooter";
import { SiteHeader } from "@/components/industrial/SiteHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CATEGORY_GROUPS,
  PRODUCT_CATEGORIES_CATALOG,
  type CategoryGroup,
} from "@/data/product-categories";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products & Categories — MEK Structural Engineering Pvt. Ltd." },
      {
        name: "description",
        content:
          "Explore 23 industrial storage and material handling categories by MEK Structural Engineering: Pallet Racking, Slotted Angle Racks, Mezzanine Floors, Mobile Compactors, Cranes, and more.",
      },
      {
        property: "og:title",
        content: "Products & Categories — MEK Structural Engineering Pvt. Ltd.",
      },
      {
        property: "og:description",
        content:
          "Explore 23 industrial storage and material handling categories by MEK Structural Engineering: Pallet Racking, Slotted Angle Racks, Mezzanine Floors, Mobile Compactors, Cranes, and more.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [activeGroup, setActiveGroup] = useState<CategoryGroup>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);
  const cardsSectionRef = useRef<HTMLDivElement | null>(null);

  const handleSelectGroup = (group: CategoryGroup) => {
    setActiveGroup(group);
    if (typeof cardsSectionRef.current?.scrollIntoView === "function") {
      cardsSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCT_CATEGORIES_CATALOG.filter((item) => {
      const matchesGroup = activeGroup === "All" || item.group === activeGroup;
      if (!matchesGroup) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.variants.some((v) => v.toLowerCase().includes(query))
      );
    });
  }, [activeGroup, searchQuery]);

  const handleOpenEnquiry = (productName?: string) => {
    setSelectedProduct(productName);
    setEnquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {/* Modern Architectural Products Hero */}
        <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20">
          <div className="absolute inset-0">
            <img
              src="/images/about-banner.jpg"
              alt="MEK Structural Engineering product range"
              className="h-full w-full object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/65" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs text-white/85 backdrop-blur-xs"
            >
              <Link to="/" className="transition-colors hover:text-accent">
                Home
              </Link>
              <ChevronsRight className="h-3.5 w-3.5 text-accent" />
              <span className="font-semibold text-white">Products</span>
            </nav>

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-4">
                <Badge className="border-accent/40 bg-accent/15 text-accent hover:bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  <PackageCheck className="mr-1.5 h-3.5 w-3.5" />
                  23 Product Categories &bull; Mild &amp; Stainless Steel
                </Badge>
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  Industrial Storage &amp; Material Handling Catalog
                </h1>
                <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
                  Browse our complete range of engineered racking systems, mezzanines, compactors,
                  material handling equipment, lockers, and cable trays—crafted to client
                  specifications since 1966.
                </p>
              </div>

              {/* Search Input inside Hero */}
              <div className="w-full max-w-md">
                <label htmlFor="product-category-search" className="sr-only">
                  Search product categories or variants
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="product-category-search"
                    type="search"
                    placeholder="Search racks, cranes, lockers, cable trays..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-11 border-white/20 bg-white pl-10 text-foreground shadow-md placeholder:text-muted-foreground"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter Tabs & Cards Grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-center">
              <div
                role="tablist"
                aria-label="Filter product categories by group"
                className="flex flex-wrap gap-2"
              >
                {CATEGORY_GROUPS.map((group) => {
                  const isActive = activeGroup === group;
                  const count =
                    group === "All"
                      ? PRODUCT_CATEGORIES_CATALOG.length
                      : PRODUCT_CATEGORIES_CATALOG.filter((c) => c.group === group).length;
                  return (
                    <button
                      key={group}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectGroup(group)}
                      className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "border border-border bg-secondary/60 text-foreground/80 hover:bg-secondary"
                      }`}
                    >
                      {group} <span className="ml-1 opacity-70">({count})</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                Showing {filteredCategories.length} of {PRODUCT_CATEGORIES_CATALOG.length}{" "}
                categories
              </p>
            </div>

            {filteredCategories.length === 0 ? (
              <div className="my-12 rounded-2xl border border-border bg-secondary/40 p-10 text-center">
                <p className="font-display text-lg font-bold text-foreground">
                  No categories match “{searchQuery}”
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try clearing your search or selecting “All” categories.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveGroup("All");
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div
                ref={cardsSectionRef}
                className="mt-8 grid scroll-mt-24 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredCategories.map((category) => (
                  <article
                    key={category.slug}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
                  >
                    <Link
                      to="/products/$slug"
                      params={{ slug: category.slug }}
                      className="relative aspect-[16/10] overflow-hidden bg-muted"
                    >
                      <img
                        src={category.imageUrl}
                        alt={category.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-md bg-primary/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground backdrop-blur-xs">
                        {category.group}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-bold text-foreground shadow-xs">
                        <Layers className="h-3.5 w-3.5 text-accent" />
                        {category.variants.length}{" "}
                        {category.variants.length === 1 ? "Model" : "Models"}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <div>
                        <Link
                          to="/products/$slug"
                          params={{ slug: category.slug }}
                          className="font-display text-xl font-bold text-foreground transition-colors hover:text-accent"
                        >
                          {category.name}
                        </Link>
                        <p className="mt-0.5 text-xs font-semibold text-accent">
                          {category.tagline}
                        </p>
                      </div>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {category.description}
                      </p>

                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {category.variants.slice(0, 4).map((variant) => (
                          <li
                            key={variant}
                            className="rounded border border-border bg-secondary/45 px-2 py-0.5 text-[11px] font-medium text-foreground/85"
                          >
                            {variant}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
                        <Button asChild variant="outline" className="flex-1 font-semibold">
                          <Link to="/products/$slug" params={{ slug: category.slug }}>
                            Explore Category
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => handleOpenEnquiry(category.name)}
                          className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                        >
                          Quote
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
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
