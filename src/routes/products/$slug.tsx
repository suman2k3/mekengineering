import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronsRight, Download, Layers } from "lucide-react";

import { EnquiryModal } from "@/components/industrial/EnquiryModal";
import { SiteFooter } from "@/components/industrial/SiteFooter";
import { SiteHeader } from "@/components/industrial/SiteHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRODUCT_CATEGORIES_CATALOG } from "@/data/product-categories";

export default function ProductCategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = PRODUCT_CATEGORIES_CATALOG.find((c) => c.slug === slug);

  useEffect(() => {
    document.title = category
      ? `${category.name} — MEK Structural Engineering Pvt. Ltd.`
      : "Product Not Found — MEK Structural Engineering Pvt. Ltd.";
  }, [category]);

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);

  if (!category) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <h1 className="text-7xl font-bold text-foreground">404</h1>
          <h2 className="mt-4 text-xl font-semibold text-foreground">Product category not found</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The product category you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-6">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Browse All Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
        <section
          className={`relative overflow-hidden border-b border-border text-slate-900 ${
            category.bannerImageUrl
              ? "bg-white py-10 lg:flex lg:h-[578px] lg:items-center lg:py-0"
              : "bg-gradient-to-br from-slate-50 via-white to-slate-100 py-14 sm:py-20"
          }`}
        >
          {category.bannerImageUrl && (
            <div className="absolute inset-0">
              <img
                src={category.bannerImageUrl}
                alt={`${category.name} banner`}
                className="h-full w-full object-cover object-center"
              />
            </div>
          )}
          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Breadcrumb"
              className={`${
                category.bannerImageUrl ? "mb-4" : "mb-6"
              } inline-flex flex-wrap items-center gap-1.5 rounded-full border border-slate-300/80 bg-white px-3.5 py-1 text-xs text-slate-700 shadow-xs`}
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
              <div
                className={`space-y-5 lg:col-span-7 ${
                  category.bannerImageUrl
                    ? "rounded-2xl border border-white/50 bg-white/50 p-6 shadow-sm backdrop-blur-sm sm:p-8"
                    : ""
                }`}
              >
                <Badge className="border-primary/25 bg-primary/10 text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  {category.group}
                </Badge>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                  {category.name}
                </h1>
                {category.overview && category.overview.length > 0 ? (
                  <div className="space-y-3 text-base leading-relaxed text-slate-900 sm:text-lg">
                    {category.overview.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-base leading-relaxed text-slate-900 sm:text-lg">
                    {category.description}
                  </p>
                )}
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
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                  >
                    <a
                      href="/brochures/mek-product-catalogue.pdf"
                      download="MEK-Product-Catalogue.pdf"
                    >
                      <Download className="h-4 w-4" />
                      Download Catalogue (PDF)
                    </a>
                  </Button>
                </div>
              </div>

              {!category.bannerImageUrl && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-3 shadow-lg">
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      className="aspect-[16/11] w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Full-Length Advantages & Gallery Section (when provided) */}
        {(category.advantages || category.galleryImages) && (
          <section className="bg-primary py-14 text-primary-foreground sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              {category.advantages && category.advantages.length > 0 && (
                <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xs sm:p-8">
                  <span className="text-xs font-bold uppercase tracking-widest text-sky-200">
                    Key Benefits
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    Advantages
                  </h2>
                  <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {category.advantages.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-white/20 bg-white p-4 text-sm leading-relaxed text-slate-800 shadow-xs sm:text-base"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {category.galleryImages && category.galleryImages.length > 0 && (
                <div
                  className={`mt-8 grid grid-cols-1 gap-5 ${
                    category.galleryImages.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                  }`}
                >
                  {category.galleryImages.map((imgSrc, index) => (
                    <div
                      key={imgSrc}
                      className="overflow-hidden rounded-2xl border border-white/20 bg-white p-2 shadow-sm"
                    >
                      <img
                        src={imgSrc}
                        alt={`${category.name} installation view ${index + 1}`}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Related Categories (styled like Available Configurations) */}
        {relatedCategories.length > 0 && (
          <section className="py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    Explore More Solutions
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                    Related {category.group} Categories
                  </h2>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  Ideal for: <strong className="text-foreground">{category.application}</strong>
                </span>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedCategories.map((rel) => (
                  <article
                    key={rel.slug}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                          <Layers className="h-5 w-5" />
                        </span>
                        <img
                          src={rel.imageUrl}
                          alt={rel.name}
                          className="h-12 w-16 rounded-lg object-cover"
                        />
                      </div>
                      <h3 className="font-display text-lg font-bold text-foreground">{rel.name}</h3>
                      <p className="text-xs text-muted-foreground">{rel.tagline}</p>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {rel.variants.slice(0, 2).map((variant) => (
                          <li key={variant} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                            {variant}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 border-t border-border pt-4">
                      <Button
                        asChild
                        variant="outline"
                        className="w-full justify-between font-semibold hover:border-accent hover:bg-accent hover:text-accent-foreground"
                      >
                        <Link to={`/products/${rel.slug}`}>
                          <span>Explore {rel.name}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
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
