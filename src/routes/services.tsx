import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronsRight,
  Compass,
  Headset,
  Ruler,
  Wrench,
} from "lucide-react";

import { EnquiryModal } from "@/components/industrial/EnquiryModal";
import { SiteFooter } from "@/components/industrial/SiteFooter";
import { SiteHeader } from "@/components/industrial/SiteHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — MEK Structural Engineering Pvt. Ltd." },
      {
        name: "description",
        content:
          "End-to-end industrial storage services from MEK Structural Engineering: Consultancy, CAD Designing, Turnkey Installation, and After Sales Services.",
      },
      {
        property: "og:title",
        content: "Services — MEK Structural Engineering Pvt. Ltd.",
      },
      {
        property: "og:description",
        content:
          "End-to-end industrial storage services from MEK Structural Engineering: Consultancy, CAD Designing, Turnkey Installation, and After Sales Services.",
      },
    ],
  }),
  component: ServicesPage,
});

const SERVICES_DATA = [
  {
    id: "consultancy",
    step: "01",
    title: "Consultancy",
    subtitle: "Capacity Planning, Storage Utilization & Performance Tuning",
    icon: Compass,
    imageUrl: "/images/about-warehouse-racks.jpg",
    imageAlt: "Industrial storage consultancy and capacity planning in a high-bay warehouse",
    paragraphs: [
      "We design and construct space-efficient storage solutions using proven, advanced engineering practices. Our expertise and experience help clients maximize warehouse utilization while keeping operations agile and cost-effective.",
      "Our consultancy services cover capacity arrangements that help you oversee Storage Utilization, Capacity Planning, and Performance Tuning—supported by a specialized team trained to optimize space across every product line.",
    ],
    checklistTitle: "As advisers for Industrial Storage, we give consultancy to:",
    highlights: [
      "Storage Infrastructure Design",
      "Warehouse Consolidation",
      "Storage Capacity Planning",
      "Preventive Maintenance Plans",
      "Support, Implementations, and Upgrades",
    ],
  },
  {
    id: "designing",
    step: "02",
    title: "Designing",
    subtitle: "Feasible, Practical & CAD-Engineered Storage Layouts",
    icon: Ruler,
    imageUrl: "/images/gallery/gallery-05.jpg",
    imageAlt: "3D CAD warehouse pallet racking design and layout visualization",
    paragraphs: [
      "Before constructing any storage system, we conceptualize and visualize it clearly—shaping every detail on screen before fabrication begins. Whether outlining a distribution center or a high-rise racking framework, our knowledge-driven team engineers strong, efficient layouts.",
      "Our creative designers use advanced CAD and structural software to deliver designs that are feasible, practical for your available resources, and engineered for real-world load strength.",
    ],
    checklistTitle: "What our Designing team delivers:",
    highlights: [
      "Extensive on-site facility review",
      "End-to-end consultation throughout the procedure",
      "Optimal layout for your room & accessible space, down to individual drawer format",
      "Execution-ready blueprints for trained installers",
    ],
  },
  {
    id: "installation",
    step: "03",
    title: "Installation",
    subtitle: "A-to-Z Turnkey Erection by Experienced Field Engineers",
    icon: Wrench,
    imageUrl: "/images/gallery/gallery-11.jpg",
    imageAlt: "Multi-tier warehouse racking installation by MEK engineers",
    paragraphs: [
      "A sturdy, efficient design requires equally precise installation. Our experienced field engineers and skilled crews ensure every upright, beam, mezzanine deck, and anchor is set up accurately for maximum structural safety.",
      "From small storeroom setups to large industrial facilities, we handle A-to-Z installation so your storage investment delivers maximum capacity and lasts for decades while you stay focused on your core business.",
    ],
    checklistTitle: "Turnkey Installation Scope:",
    highlights: [
      "Dedicated on-site engineers & trained erection crew",
      "Precision leveling, anchoring & safety-brace checks",
      "Scalable for both small storerooms and large warehouses",
      "Built for long-term load capacity & operational safety",
    ],
  },
  {
    id: "after-sales",
    step: "04",
    title: "After Sales Services",
    subtitle: "Long-Term Preservation, Repairs & Client Support",
    icon: Headset,
    imageUrl: "/images/about-material-handling.jpg",
    imageAlt: "Ongoing warehouse support and material handling maintenance",
    paragraphs: [
      "Once you partner with MEK, our relationship continues well beyond commissioning. We stand behind our products across every stage—ensuring you never face operational inconvenience and always have responsive engineering support.",
      "Our after-sales service includes periodic or on-demand preservation, inspection, and repair of equipment supplied by us—both during and after the warranty stage—alongside ongoing client support and expansion upgrades.",
    ],
    checklistTitle: "Ongoing Support & Care:",
    highlights: [
      "Periodic & as-required equipment preservation and repairs",
      "Support during and after the warranty period",
      "Dedicated client discounts & upgrade offers on expansions",
      "Long-term relationship management & rapid response",
    ],
  },
];

function ServicesPage() {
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
        {/* Modern Services Hero Banner */}
        <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-24">
          <div className="absolute inset-0">
            <img
              src="/images/about-banner.jpg"
              alt="MEK Structural Engineering warehouse services"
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
              <span className="font-semibold text-white">Services</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <Badge className="border-accent/40 bg-accent/15 text-accent hover:bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                End-to-End Storage Lifecycle
              </Badge>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Engineering &amp; Turnkey Services
              </h1>
              <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
                From initial space consultancy and CAD layout designing to A-to-Z installation and
                lifelong after-sales care, MEK Structural Engineering supports every phase of your
                storage infrastructure.
              </p>

              {/* Quick-jump section pills */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {SERVICES_DATA.map((service) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground sm:text-sm"
                  >
                    <span className="text-accent group-hover:text-current">{service.step}</span>
                    {service.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* All 4 Services in Dedicated Sections */}
        <div className="divide-y divide-border">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 1;
            return (
              <section
                key={service.id}
                id={service.id}
                aria-labelledby={`${service.id}-heading`}
                className={`scroll-mt-24 py-16 sm:py-24 ${isEven ? "bg-secondary/40" : "bg-background"}`}
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    {/* Text Column */}
                    <div
                      className={`space-y-5 lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-display text-sm font-bold uppercase tracking-widest text-accent">
                          Service {service.step}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h2
                          id={`${service.id}-heading`}
                          className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
                        >
                          {service.title}
                        </h2>
                        <p className="text-sm font-semibold text-foreground/80 sm:text-base">
                          {service.subtitle}
                        </p>
                      </div>

                      <div className="space-y-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {service.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      <div className="rounded-xl border border-border bg-card p-5 shadow-2xs">
                        <h3 className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                          {service.checklistTitle}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-foreground/85"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-1">
                        <Button
                          type="button"
                          onClick={() => handleOpenEnquiry(`Service: ${service.title}`)}
                          className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                        >
                          Enquire About {service.title}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Visual Column */}
                    <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                      <div className="overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-sm">
                        <div className="overflow-hidden rounded-xl bg-white">
                          <img
                            src={service.imageUrl}
                            alt={service.imageAlt}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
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
