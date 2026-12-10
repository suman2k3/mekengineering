import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronsRight,
  Cog,
  Factory,
  Layers,
  Quote,
  ShieldCheck,
  Star,
  ZoomIn,
} from "lucide-react";

import { ClientsMarquee } from "@/components/industrial/ClientsMarquee";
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

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — MEK Structural Engineering Pvt. Ltd." },
      {
        name: "description",
        content:
          "Established in 1966, MEK Structural Engineering Pvt. Ltd. manufactures, supplies, and exports industrial storage racks, mezzanine floors, and material handling equipment.",
      },
      {
        property: "og:title",
        content: "About Us — MEK Structural Engineering Pvt. Ltd.",
      },
      {
        property: "og:description",
        content:
          "Established in 1966, MEK Structural Engineering Pvt. Ltd. manufactures, supplies, and exports industrial storage racks, mezzanine floors, and material handling equipment.",
      },
    ],
  }),
  component: AboutPage,
});

const ABOUT_METRICS = [
  { value: "1966", label: "Established Heritage" },
  { value: "14+", label: "Core Storage Lines" },
  { value: "MS & SS", label: "Certified Raw Steel" },
  { value: "CNC", label: "Bending, Shearing & Press" },
];

const MANUFACTURING_STEPS = [
  {
    step: "01",
    title: "Grade-A Raw Material Sourcing",
    description:
      "Every rack and mezzanine begins with top-grade mild steel and stainless steel procured from reliable vendors nationwide.",
    icon: Layers,
  },
  {
    step: "02",
    title: "CNC Precision Fabrication",
    description:
      "Skilled engineers operate advanced CNC Bending Machines, CNC Shearing Machines, and heavy Power Presses for tight structural tolerances.",
    icon: Cog,
  },
  {
    step: "03",
    title: "Quality Checks & Turnkey Dispatch",
    description:
      "Special care is taken to inspect load integrity, surface finish, and dimensional accuracy before pan-India and export delivery.",
    icon: Factory,
  },
];

const SECTORS_LIST = [
  "Warehouses",
  "Factories",
  "Industries",
  "Workshops",
  "Showrooms",
  "Shops",
  "Supermarkets",
  "Hospitals",
  "Hotels",
  "Educational Institutions",
  "Banks",
  "Libraries",
  "Airlines",
  "Cargo Stations",
];

const CERTIFICATIONS = [
  {
    code: "ISO 9001:2015",
    title: "Quality Management System",
    certNo: "22DQJL39",
    scope:
      "Design, manufacturing, delivery & installation of material storage facilities including storage racks, shelves, pallets, and shop floor storage products.",
    imageUrl: "/images/certifications/iso-9001-2015.jpg",
    imageAlt: "MEK Structural Engineering ISO 9001:2015 Quality Management System Certificate",
  },
  {
    code: "ISO 45001:2018",
    title: "Occupational Health & Safety",
    certNo: "24DOMM84",
    scope:
      "Certified occupational health and safety management across design, manufacturing, delivery, and installation of industrial and institutional storage systems.",
    imageUrl: "/images/certifications/iso-45001-2018.jpg",
    imageAlt: "MEK Structural Engineering ISO 45001:2018 Occupational Health & Safety Certificate",
  },
  {
    code: "ISO 14001:2015",
    title: "Environmental Management System",
    certNo: "24DEME75",
    scope:
      "Conforming to international environmental management standards throughout steel fabrication, finishing, and turnkey storage system delivery.",
    imageUrl: "/images/certifications/iso-14001-2015.jpg",
    imageAlt: "MEK Structural Engineering ISO 14001:2015 Environmental Management Certificate",
  },
];

const TESTIMONIALS = [
  {
    name: "Gurudyal Singh",
    role: "Roadster Guru/PMO",
    quote:
      "Reasonable price. Maintained good coordination through design. MEK Structural Engineering timely completion of design, plans and specifications. Checked your work. Appreciated your effort on this project.",
  },
  {
    name: "Sandeep Goal",
    role: "Sriram Piston/CEO",
    quote:
      "Appreciate attention to detail and work performed on a tight schedule. Ajay Singh was responsive to project needs and performed work quickly. Keep it up.",
  },
];

function AboutPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);
  const [activeCertificate, setActiveCertificate] = useState<
    (typeof CERTIFICATIONS)[number] | null
  >(null);

  const handleOpenEnquiry = (productName?: string) => {
    setSelectedProduct(productName);
    setEnquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {/* Modern Architectural Hero Banner */}
        <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-24">
          <div className="absolute inset-0">
            <img
              src="/images/about-banner.jpg"
              alt="MEK Structural Engineering warehouse racking facility"
              className="h-full w-full object-cover object-center opacity-35"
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
              <span className="font-semibold text-white">About Us</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <Badge className="border-accent/40 bg-accent/15 text-accent hover:bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                Est. 1966 &bull; Best Storage Rack Suppliers
              </Badge>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                About Us
              </h1>
              <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
                Nearly six decades of engineering precision in storage racks, slotted angle
                mezzanine floors, mobile compactors, and material handling equipment—built on our
                core promise: <em>Where Quality Is Commitment</em>.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 sm:grid-cols-4 lg:gap-8">
              {ABOUT_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="font-display text-2xl font-extrabold text-accent sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="text-xs font-medium uppercase tracking-wide text-primary-foreground/75 sm:text-sm">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Story & Visual Showcase */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    Our Heritage &amp; Craft
                  </span>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                    MEK STRUCTURAL ENGINEERING
                  </h2>
                </div>

                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  <p>
                    The Company MEK Structural Engineering Pvt. Ltd. established in 1966 has emerged
                    as one of the renowned brands in manufacturing, supplying and exporting multiple
                    storage system and Material Handling Equipments. We offer premium quality
                    storage system products ranging from Pallet Racking System, Slotted Angle
                    Mezzanine Floor, and Mobile Compactors Storage System.
                  </p>
                  <p>
                    These are designed and developed by highly skilful and experienced workers using
                    best grade quality raw material such as mild steel and stainless steel, procured
                    from reliable vendors across the country. We make use of technically advanced
                    machines like CNC Bending Machine, CNC Shearing Machine and Power Press.
                  </p>
                </div>

                <blockquote className="rounded-xl border-l-4 border-accent bg-secondary/60 px-5 py-4 text-sm font-semibold text-foreground sm:text-base">
                  “Our Products are very popular among our clients due to their excellent quality.”
                </blockquote>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="button"
                    onClick={() => handleOpenEnquiry()}
                    className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                  >
                    Request a Quote
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button asChild variant="outline">
                    <a href="/#products">Explore Storage Systems</a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-2xl border border-border bg-secondary/40 p-6 shadow-sm">
                  <div className="overflow-hidden rounded-xl border border-border bg-white p-4">
                    <img
                      src="/images/about-page-rack.jpg"
                      alt="MEK heavy-duty pallet rack with storage bins and material handling stacker"
                      className="mx-auto aspect-[4/3] w-full object-contain"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-accent" />
                      Ghaziabad Manufacturing Unit (UPSIDC Masuri)
                    </span>
                    <span>CNC Bending &bull; Shearing &bull; Power Press</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modern 3-Step Manufacturing Process */}
        <section className="border-y border-border bg-secondary/45 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                How We Build
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Precision Steel Engineering Process
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {MANUFACTURING_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-xl border border-border bg-card p-6 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-3xl font-extrabold text-border">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quality Assurance, Infrastructure & Sectors */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-xs">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-foreground">
                    QUALITY ASSURANCE
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Our aim is to satisfy the clients to our utmost capabilities and to our best of
                    efforts. Every fabricated component undergoes dimensional and load-bearing
                    verification before dispatch.
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-4 text-xs font-semibold uppercase tracking-wider text-accent">
                  Tested Mild &amp; Stainless Steel Grade
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-xs">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Building2 className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-foreground">
                    OUR INFRASTRUCTURE
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    We strive to meet the expectations of the clients by offering a fine and
                    advanced quality of products and services. Special care is taken to check the
                    products across our CNC bending, shearing, and power-press lines.
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-4 text-xs font-semibold uppercase tracking-wider text-accent">
                  In-House Fabrication &bull; Pan-India &amp; Export
                </div>
              </div>
            </div>

            {/* Sectors Tailored to Client Requirements */}
            <div className="mt-12 rounded-2xl border border-border bg-secondary/45 p-6 sm:p-8">
              <div className="max-w-3xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  Built for Every Industry
                </span>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Tailored Storage Solutions Across 14+ Sectors
                </h3>
                <p className="text-sm text-muted-foreground">
                  Our storage racks and material handling equipment are specially designed as per
                  client requirements for:
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {SECTORS_LIST.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-2xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications & Accreditations */}
        <section
          id="certifications"
          aria-labelledby="certifications-heading"
          className="scroll-mt-20 border-t border-border bg-secondary/45 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent">
                  <Award className="h-3.5 w-3.5" />
                  Accredited Standards
                </span>
                <h2
                  id="certifications-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  ISO Certifications
                </h2>
                <p className="text-sm text-muted-foreground sm:text-base">
                  Independently audited and certified by ROHS Certification Pvt. Ltd. (IAF / EIAC)
                  for quality, occupational safety, and environmental management.
                </p>
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                Click any certificate to view full size
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.code}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(cert)}
                    className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden border-b border-border bg-white p-3 text-left"
                    aria-label={`View ${cert.code} certificate in full size`}
                  >
                    <img
                      src={cert.imageUrl}
                      alt={cert.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-primary/90 px-2.5 py-1 text-[11px] font-semibold text-primary-foreground opacity-90 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5 text-accent" />
                      View
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-accent/10 px-2.5 py-1 font-display text-xs font-bold text-accent">
                        {cert.code}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">
                        Cert No: {cert.certNo}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {cert.scope}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Modern Client Testimonials */}
        <section className="bg-primary py-16 text-primary-foreground sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  Testimonial
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Clients Love
                </h2>
              </div>
              <p className="max-w-md text-sm text-primary-foreground/75">
                Trusted by project managers, OEMs, and industrial leaders for timely design,
                specifications, and on-schedule execution.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.name}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex items-center gap-1 text-amber-400"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <Quote className="h-7 w-7 text-accent/60" />
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                      {item.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <div>
                      <div className="font-display text-sm font-bold text-white">{item.name}</div>
                      <div className="text-xs text-primary-foreground/70">{item.role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clients Marquee */}
        <ClientsMarquee />
      </main>

      <SiteFooter onOpenEnquiry={handleOpenEnquiry} />

      <EnquiryModal
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        selectedProduct={selectedProduct}
      />

      <Dialog
        open={Boolean(activeCertificate)}
        onOpenChange={(open) => {
          if (!open) setActiveCertificate(null);
        }}
      >
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
          {activeCertificate && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl font-bold">
                  {activeCertificate.code} — {activeCertificate.title}
                </DialogTitle>
                <DialogDescription>
                  Certificate No: {activeCertificate.certNo} &bull; MEK Structural Engineering Pvt.
                  Ltd.
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-lg border border-border bg-white p-2">
                <img
                  src={activeCertificate.imageUrl}
                  alt={activeCertificate.imageAlt}
                  className="mx-auto max-h-[72vh] w-auto object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
