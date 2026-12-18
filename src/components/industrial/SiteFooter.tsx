import { Link } from "react-router-dom";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

import { MekLogo } from "@/components/industrial/MekLogo";
import { SocialLinks } from "@/components/industrial/SocialLinks";
import { TrustBadges } from "@/components/industrial/TrustBadges";

interface SiteFooterProps {
  onOpenEnquiry: (productName?: string) => void;
}

export function SiteFooter({ onOpenEnquiry }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.95fr_0.9fr_1.15fr]">
          {/* Brand column */}
          <div className="flex flex-col items-start space-y-4">
            <MekLogo
              className="h-9 w-auto"
              showSubtitle
              subtitleClassName="text-primary-foreground/65"
            />
            <p className="text-justify text-sm leading-relaxed text-primary-foreground/75">
              MEK Structural Engineering Pvt. Ltd. manufactures, supplies, and
              exports heavy-duty pallet racking, mezzanine floors, mobile compactors, and cable
              trays.
            </p>
            <TrustBadges onDark imgClassName="h-6 w-auto" />
          </div>

          {/* Storage Systems */}
          <div className="lg:pt-1">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
              MEK Product Range
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              {[
                "Slotted Angle Racks",
                "Pallet & Long Span Racking System",
                "Mezzanine Floor",
                "Mobile Compactor",
                "Die Mould Rack",
                "Cable Tray",
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(item)}
                    className="cursor-pointer text-left transition-colors hover:text-sky-200"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:pt-1">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-primary-foreground/75 lg:grid-cols-1">
              <li>
                <Link to="/" className="transition-colors hover:text-sky-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-sky-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-sky-200">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-sky-200">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-sky-200">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-sky-200">
                  Product Catalog
                </Link>
              </li>
              <li>
                <a href="/#industries" className="transition-colors hover:text-sky-200">
                  Industries Served
                </a>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-sky-200">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info from MEK Brochure */}
          <div className="lg:pt-1">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
              Factory &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>
                  <strong className="text-primary-foreground">Factory:</strong> F-525, F-538, Phase-2,
                  UPSIDC, Masuri, Ghaziabad (U.P.) - 201015
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>Mob: +91 98107 31193, +91 98107 31110</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>info@mekengineering.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-sky-300" />
                <span>www.mekengineering.com</span>
              </li>
            </ul>
            <div className="mt-4">
              <SocialLinks variant="footer" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-primary-foreground/60 sm:flex-row">
          <p>&copy; {currentYear} MEK Structural Engineering Pvt. Ltd. All rights reserved.</p>
          <p>Where Quality Is Commitment</p>
        </div>
      </div>
    </footer>
  );
}
