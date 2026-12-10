import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface AboutSectionProps {
  onOpenEnquiry: (productName?: string) => void;
}

export function AboutSection({ onOpenEnquiry }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-mek-heading"
      className="scroll-mt-20 border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left content column */}
          <div className="space-y-5 lg:col-span-6">
            <div className="space-y-2.5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent">
                Best Storage Rack Suppliers
              </span>
              <h2
                id="about-mek-heading"
                className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              >
                ABOUT - MEK STRUCTURAL ENGINEERING
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                The Company MEK Structural Engineering Pvt. Ltd. established in 1966 has emerged as
                one of the renowned brands in storage racks manufacturing, supplying, and exporting
                multiple storage systems and Material Handling Equipment. We offer premium quality
                storage system products ranging from Pallet rack system, Slotted Angle Mezzanine
                Floor, and Mobile Compactors Storage Systems. These are designed and developed by
                highly skillful and experienced workers using best-grade quality raw materials such
                as mild steel and stainless steel, procured from reliable vendors nationwide. As a
                leading Warehouse Racking Manufacturers, we use technically advanced machines like
                CNC Bending Machine, CNC Shearing Machine, and Power Press.
              </p>

              <p className="font-semibold text-foreground">
                Our Storage Racks are trendy among our clients due to their excellent quality.
              </p>

              <p>
                These solutions are specially designed by Warehouse Storage Racks manufacturers, and
                Industrial Rack Supplier to cater to various sectors such as warehouses, factories,
                industries, workshops, showrooms, shops, supermarkets, hospitals, hotels,
                educational institutions, banks, libraries, airlines, and cargo stations, all
                tailored to meet client requirements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                Request Custom Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button asChild variant="outline">
                <a href="#products">View Storage Systems</a>
              </Button>
            </div>
          </div>

          {/* Right images column */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-border bg-muted shadow-sm">
              <img
                src="/images/about-warehouse-racks.jpg"
                alt="High-bay industrial warehouse pallet racking aisle by MEK Structural Engineering"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-md bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-xs">
                Est. 1966 &bull; Warehouse Racking Systems
              </span>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-border bg-muted shadow-sm">
              <img
                src="/images/about-material-handling.jpg"
                alt="Industrial material handling facility with forklifts and heavy-duty racking"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-md bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-xs">
                Material Handling &amp; Custom Storage Solutions
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
