import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronsRight,
  Clock,
  User,
} from "lucide-react";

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
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategoryFilter,
  type BlogPost,
} from "@/data/blog-posts";

export default function BlogPage() {
  useEffect(() => {
    document.title = "Engineering Blog & Insights — MEK Structural Engineering Pvt. Ltd.";
  }, []);
  const [activeCategory, setActiveCategory] = useState<BlogCategoryFilter>("All");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);

  const filteredPosts =
    activeCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const handleOpenEnquiry = (productName?: string) => {
    setSelectedProduct(productName);
    setEnquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {/* Bright Architectural Hero Banner */}
        <section className="relative overflow-hidden border-b border-border bg-white py-16 text-slate-900 sm:py-20">
          <div className="absolute inset-0">
            <img
              src="/images/page-banner.jpg"
              alt="MEK Structural Engineering warehouse knowledge hub"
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
              <span className="font-semibold text-slate-950">Blog</span>
            </nav>

            <div className="max-w-2xl space-y-4 rounded-2xl border border-white/50 bg-white/50 p-6 shadow-sm backdrop-blur-sm sm:p-8">
              <Badge className="border-primary/25 bg-primary/10 text-primary hover:bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <BookOpen className="mr-1.5 h-3.5 w-3.5" />
                Engineering Insights &amp; Guides
              </Badge>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Storage &amp; Warehousing Blog
              </h1>
              <p className="text-base leading-relaxed text-slate-800 sm:text-lg">
                Practical engineering articles on pallet racking selection, mezzanine space
                optimization, and industrial warehouse safety from our engineering team.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter & Blog Posts Grid */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter blog posts by topic"
              >
                {BLOG_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                Showing {filteredPosts.length} of {BLOG_POSTS.length} articles
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                    <img
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-primary/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground backdrop-blur-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-accent" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-accent" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {post.title}
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-border pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setActivePost(post)}
                        className="w-full justify-between font-semibold hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Blue CTA Banner */}
        <section className="bg-primary py-14 text-primary-foreground sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Need Help Designing Your Warehouse Storage?
              </h2>
              <p className="text-sm text-primary-foreground/85 sm:text-base">
                Speak with our structural engineering desk for custom CAD layouts, pallet load
                calculations, and turnkey installation quotes.
              </p>
            </div>
            <Button
              type="button"
              size="lg"
              onClick={() => handleOpenEnquiry("Custom Turnkey Warehouse Solution")}
              className="shrink-0 bg-white font-semibold text-primary shadow-md hover:bg-sky-50"
            >
              Request Engineering Quote
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter onOpenEnquiry={handleOpenEnquiry} />

      {/* Article Reader Modal */}
      <Dialog open={Boolean(activePost)} onOpenChange={(open) => !open && setActivePost(null)}>
        {activePost && (
          <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Badge className="border-primary/25 bg-primary/10 text-primary">
                  {activePost.category}
                </Badge>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  {activePost.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  {activePost.readTime}
                </span>
                <span className="inline-flex items-center gap-1">
                  <User className="h-3.5 w-3.5 text-accent" />
                  {activePost.author}
                </span>
              </div>
              <DialogTitle className="pt-2 font-display text-2xl font-bold leading-snug">
                {activePost.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {activePost.excerpt}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-2 overflow-hidden rounded-xl border border-border">
              <img
                src={activePost.imageUrl}
                alt={activePost.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
              {activePost.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-primary/15 bg-secondary p-4 sm:p-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                Key Takeaways
              </h3>
              <ul className="mt-3 space-y-2">
                {activePost.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex justify-end gap-3 border-t border-border pt-4">
              <Button type="button" variant="outline" onClick={() => setActivePost(null)}>
                Close
              </Button>
              <Button
                type="button"
                onClick={() => {
                  const title = activePost.title;
                  setActivePost(null);
                  handleOpenEnquiry(`Blog Enquiry: ${title}`);
                }}
                className="bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Consult With Our Engineers
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>

      <EnquiryModal
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}
