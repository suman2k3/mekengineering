import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronsRight, Layers } from "lucide-react";

import { EnquiryModal } from "@/components/industrial/EnquiryModal";
import { SiteFooter } from "@/components/industrial/SiteFooter";
import { SiteHeader } from "@/components/industrial/SiteHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRODUCT_CATEGORIES_CATALOG } from "@/data/product-categories";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const category = PRODUCT_CATEGORIES_CATALOG.find((c) => c.slug === params.slug);
    if (!category) {
      throw notFound();
    }
    return { category };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.category.name ?? "Product Category";
    const desc =
      loaderData?.category.description ??
      "Industrial storage and material handling systems by MEK Structural Engineering Pvt. Ltd.";
    return {
      meta: [
        { title: `${name} — MEK Structural Engineering Pvt. Ltd.` },
        { name: "description", content: desc },
        { property: "og:title", content: `${name} — MEK Structural Engineering Pvt. Ltd.` },
        { property: "og:description", content: desc },
      ],
    };
  },
  component: ProductCategoryDetailPage,
});

function ProductCategoryDetailPage() {
  const { category } = Route.useLoaderData();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);

  const relatedCategories = PRODUCT_CATEGORIES_CATALOG.filter(
    (c) => c.group === category.group && c.slug !== category.slug,
  ).slice(0, 3);

  const handleOpenEnquiry = (productName?: string) => {
    setSelectedProduct(productName ?? category.name);
    setEnquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {/* Category Header Banner */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-slate-50 via-white to-slate-100 py-14 text-slate-900 sm:py-20">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-slate-300/80 bg-white px-3.5 py-1 text-xs text-slate-700 shadow-xs"
            >
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <ChevronsRight className="h-3.5 w-3.5 text-accent" />
              <Link to="/products" className="transition-colors hover:text-primary">
                Products
              </Link>
              <ChevronsRight className="h-3.5 w-3.5 text-accent" />
              <span className="font-semibold text-slate-950">{category.name}</span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <Badge className="border-primary/25 bg-primary/10 text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  {category.group}
                </Badge>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                  {category.name}
                </h1>
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => handleOpenEnquiry(category.name)}
                    className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                  >
                    Request Quote for {category.name}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-slate-300 bg-white text-slate-900 hover:bg-slate-100 hover:text-slate-950"
                  >
                    <Link to="/products">
                      <ArrowLeft className="h-4 w-4" />
                      All Categories
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-3 shadow-lg">
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="aspect-[16/11] w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Models & Specifications */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  Available Configurations
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  {category.name} Models &amp; Variants
                </h2>
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                Ideal for: <strong className="text-foreground">{category.application}</strong>
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {category.variants.map((variant) => (
                <article
                  key={variant}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
                >
                  <div className="space-y-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Layers className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground">{variant}</h3>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                        Custom dimensions &amp; load ratings
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                        Mild steel / stainless steel fabrication
                      </li>
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-border pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleOpenEnquiry(`${category.name} — ${variant}`)}
                      className="w-full justify-between font-semibold hover:border-accent hover:bg-accent hover:text-accent-foreground"
                    >
                      <span>Enquire About This Model</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            {relatedCategories.length > 0 && (
              <div className="mt-16 border-t border-border pt-12">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Related {category.group} Categories
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {relatedCategories.map((rel) => (
                    <Link
                      key={rel.slug}
                      to="/products/$slug"
                      params={{ slug: rel.slug }}
                      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-2xs transition-colors hover:border-accent/50"
                    >
                      <img
                        src={rel.imageUrl}
                        alt={rel.name}
                        className="h-16 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div>
                        <div className="font-display text-base font-bold text-foreground group-hover:text-accent">
                          {rel.name}
                        </div>
                        <div className="text-xs text-muted-foreground">{rel.tagline}</div>
                      </div>
                    </Link>
                  ))}
                </div>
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
