import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronsRight, ExternalLink } from "lucide-react";

import { ContactInfoCards } from "@/components/industrial/ContactInfoCards";
import { EnquiryForm, EnquiryModal } from "@/components/industrial/EnquiryModal";
import { SiteFooter } from "@/components/industrial/SiteFooter";
import { SiteHeader } from "@/components/industrial/SiteHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CONTACT_RECIPIENT_EMAIL, GMB_SHARE_URL } from "@/data/industrial-storage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — MEK Structural Engineering Pvt. Ltd." },
      {
        name: "description",
        content:
          "Contact MEK Structural Engineering Pvt. Ltd. — Sales Office in New Delhi, Manufacturing Unit in Ghaziabad, Google Business Profile map, phone numbers, and enquiry form.",
      },
      {
        property: "og:title",
        content: "Contact Us — MEK Structural Engineering Pvt. Ltd.",
      },
      {
        property: "og:description",
        content:
          "Contact MEK Structural Engineering Pvt. Ltd. — Sales Office in New Delhi, Manufacturing Unit in Ghaziabad, Google Business Profile map, phone numbers, and enquiry form.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);

  const handleOpenEnquiry = (productName?: string) => {
    setSelectedProduct(productName);
    setEnquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {/* Contact Hero Banner */}
        <section className="relative overflow-hidden border-b border-border bg-white py-16 text-slate-900 sm:py-20">
          <div className="absolute inset-0">
            <img
              src="/images/page-banner.jpg"
              alt="MEK Structural Engineering facility"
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
              <span className="font-semibold text-slate-950">Contact Us</span>
            </nav>

            <div className="max-w-2xl space-y-4 rounded-2xl border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur-md sm:p-8">
              <Badge className="border-primary/25 bg-primary/10 text-primary hover:bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                Sales Office &amp; Manufacturing Unit
              </Badge>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Contact MEK Structural Engineering
              </h1>
              <p className="text-base leading-relaxed text-slate-800 sm:text-lg">
                Connect with our engineering team for custom pallet racking layouts, mezzanine
                quotations, site inspections, or factory visits.
              </p>
            </div>
          </div>
        </section>

        {/* GMB Map View + Contact Form */}
        <section className="border-b border-border bg-secondary/40 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* GMB Map Column */}
              <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    Google Business Profile
                  </span>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
                    Locate Our Manufacturing Facility
                  </h2>
                  <p className="text-sm text-muted-foreground sm:text-base">
                    Visit MEK Structural Engineering Pvt. Ltd. at UPSIDC Phase-2, Masuri, Ghaziabad
                    or open our Google Business Profile for live directions and reviews.
                  </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                  <iframe
                    title="MEK Structural Engineering Google Business Profile Map"
                    src="https://maps.google.com/maps?q=MEK+Structural+Engineering+Pvt.+Ltd.+F-525+Phase-2+UPSIDC+Masuri+Ghaziabad&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    className="h-80 w-full border-0 sm:h-96"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-card px-5 py-4">
                    <div className="text-xs sm:text-sm">
                      <div className="font-display font-bold text-foreground">
                        MEK Structural Engineering Pvt. Ltd.
                      </div>
                      <div className="text-muted-foreground">
                        F-525, Phase-2, UPSIDC, Masuri, Ghaziabad
                      </div>
                    </div>
                    <Button
                      asChild
                      size="sm"
                      className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                    >
                      <a href={GMB_SHARE_URL} target="_blank" rel="noopener noreferrer">
                        Open Google Maps / GMB
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Direct Enquiry Form Column */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <div className="mb-6 space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">
                      Direct Enquiry
                    </span>
                    <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      All enquiries route to{" "}
                      <strong className="text-foreground">{CONTACT_RECIPIENT_EMAIL}</strong>.
                    </p>
                  </div>
                  <EnquiryForm idPrefix="contact-page-enquiry" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Cards Grid */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <ContactInfoCards />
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
