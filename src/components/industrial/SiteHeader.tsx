import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, PhoneCall, ShieldCheck, X } from "lucide-react";

import { MekLogo } from "@/components/industrial/MekLogo";
import { SocialLinks } from "@/components/industrial/SocialLinks";
import { TrustBadges } from "@/components/industrial/TrustBadges";
import { Button } from "@/components/ui/button";
import { CATEGORY_GROUPS, PRODUCT_CATEGORIES_CATALOG } from "@/data/product-categories";

interface SiteHeaderProps {
  onOpenEnquiry: (productName?: string) => void;
}

const SERVICE_LINKS = [
  { label: "Consultancy", href: "/services#consultancy" },
  { label: "Designing", href: "/services#designing" },
  { label: "Installation", href: "/services#installation" },
  { label: "After Sales Services", href: "/services#after-sales" },
];

export function SiteHeader({ onOpenEnquiry }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const productGroups = CATEGORY_GROUPS.filter((g) => g !== "All");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (y > 80) return true;
        if (y < 12) return false;
        return prev;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setMobileProductsOpen(false);
    setServicesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-md">
      {/* Top engineering strip — auto-hides when scrolled */}
      <div
        data-testid="top-utility-bar"
        className={`hidden overflow-hidden bg-primary text-primary-foreground transition-all duration-300 md:block ${
          isScrolled
            ? "max-h-0 border-b-0 opacity-0"
            : "max-h-10 border-b border-border/60 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <div className="flex items-center gap-5 text-primary-foreground/85">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
              Established 1966 &bull; Where Quality Is Commitment
            </span>
            <span className="text-primary-foreground/40">|</span>
            <span>info@mekengineering.com</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+919810731193"
              className="inline-flex items-center gap-1.5 font-medium text-primary-foreground/90 transition-colors hover:text-sky-200"
            >
              <PhoneCall className="h-3.5 w-3.5 text-sky-300" />
              +91 98107 31193 / 98107 31110
            </a>
            <span className="text-primary-foreground/40">|</span>
            <SocialLinks />
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link
            to="/"
            aria-label="MEK Structural Engineering Pvt. Ltd. Home"
            className="flex items-center rounded-sm text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <MekLogo className="h-10 w-auto sm:h-12 xl:h-14" />
          </Link>
          <span
            className="hidden h-9 w-px bg-border sm:block lg:hidden xl:block"
            aria-hidden="true"
          />
          <div className="hidden sm:block lg:hidden xl:block">
            <TrustBadges imgClassName="h-7 w-auto xl:h-9" />
          </div>
        </div>

        {/* Desktop & Laptop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-8"
        >
          {/* Products Mega-Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsDropdownOpen(true)}
            onMouseLeave={() => setProductsDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/products"
                className="whitespace-nowrap text-[15px] font-bold text-foreground/85 transition-colors hover:text-accent xl:text-base [&.active]:text-accent"
              >
                Products
              </Link>
              <button
                type="button"
                aria-expanded={productsDropdownOpen}
                aria-haspopup="menu"
                aria-label="Toggle Products menu"
                onClick={() => setProductsDropdownOpen((prev) => !prev)}
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-foreground/75 transition-colors hover:text-accent"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    productsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {productsDropdownOpen && (
              <div
                role="menu"
                aria-label="Products submenu"
                className="fixed left-1/2 top-auto z-50 w-[min(780px,94vw)] -translate-x-1/2 pt-3"
              >
                <div className="rounded-2xl border border-border bg-card p-5 shadow-xl">
                  <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
                    {productGroups.map((group) => {
                      const items = PRODUCT_CATEGORIES_CATALOG.filter((c) => c.group === group);
                      return (
                        <div key={group} className="space-y-2">
                          <div className="border-b border-border pb-1 text-[11px] font-bold uppercase tracking-wider text-accent">
                            {group}
                          </div>
                          <ul className="space-y-1">
                            {items.map((cat) => (
                              <li key={cat.slug}>
                                <Link
                                  to={`/products/${cat.slug}`}
                                  role="menuitem"
                                  onClick={() => setProductsDropdownOpen(false)}
                                  className="block rounded-md px-2 py-1 text-xs font-semibold text-foreground/85 transition-colors hover:bg-secondary hover:text-accent"
                                >
                                  {cat.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    <span className="text-xs text-muted-foreground">
                      {PRODUCT_CATEGORIES_CATALOG.length} Industrial Storage &amp; Handling
                      Categories
                    </span>
                    <Link
                      to="/products"
                      onClick={() => setProductsDropdownOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                    >
                      View All Categories
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link
            to="/about"
            className="whitespace-nowrap text-[15px] font-bold text-foreground/85 transition-colors hover:text-accent xl:text-base [&.active]:text-accent"
          >
            About Us
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services"
                className="whitespace-nowrap text-[15px] font-bold text-foreground/85 transition-colors hover:text-accent xl:text-base [&.active]:text-accent"
              >
                Services
              </Link>
              <button
                type="button"
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="menu"
                aria-label="Toggle Services menu"
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-foreground/75 transition-colors hover:text-accent"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {servicesDropdownOpen && (
              <div
                role="menu"
                aria-label="Services submenu"
                className="absolute left-0 top-full z-50 w-56 pt-2"
              >
                <div className="rounded-xl border border-border bg-card p-1.5 shadow-lg">
                  {SERVICE_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-foreground/85 transition-colors hover:bg-secondary hover:text-accent"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/gallery"
            className="whitespace-nowrap text-[15px] font-bold text-foreground/85 transition-colors hover:text-accent xl:text-base [&.active]:text-accent"
          >
            Gallery
          </Link>
          <Link
            to="/blog"
            className="whitespace-nowrap text-[15px] font-bold text-foreground/85 transition-colors hover:text-accent xl:text-base [&.active]:text-accent"
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className="whitespace-nowrap text-[15px] font-bold text-foreground/85 transition-colors hover:text-accent xl:text-base [&.active]:text-accent"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap font-semibold shadow-xs"
          >
            Request Quote
          </Button>
        </div>

        {/* Mobile & Tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-secondary lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            <div className="space-y-1 py-1">
              <div className="flex items-center justify-between">
                <Link
                  to="/products"
                  onClick={handleNavClick}
                  className="flex-1 rounded-md px-3 py-2 text-base font-bold text-foreground/90 transition-colors hover:bg-secondary [&.active]:text-accent"
                >
                  Products
                </Link>
                <button
                  type="button"
                  aria-expanded={mobileProductsOpen}
                  aria-label="Toggle mobile Products categories"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground/75 hover:bg-secondary"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              {mobileProductsOpen && (
                <div className="ml-3 flex max-h-60 flex-col space-y-0.5 overflow-y-auto border-l border-border pl-3">
                  {PRODUCT_CATEGORIES_CATALOG.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/products/${cat.slug}`}
                      onClick={handleNavClick}
                      className="rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-accent"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/about"
              onClick={handleNavClick}
              className="rounded-md px-3 py-2.5 text-base font-bold text-foreground/90 transition-colors hover:bg-secondary [&.active]:bg-secondary [&.active]:text-accent"
            >
              About Us
            </Link>
            <div className="space-y-1 py-1">
              <Link
                to="/services"
                onClick={handleNavClick}
                className="block rounded-md px-3 py-2 text-base font-bold text-foreground transition-colors hover:bg-secondary [&.active]:text-accent"
              >
                Services
              </Link>
              <div className="ml-3 flex flex-col space-y-0.5 border-l border-border pl-3">
                {SERVICE_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-accent"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <Link
              to="/gallery"
              onClick={handleNavClick}
              className="rounded-md px-3 py-2.5 text-base font-bold text-foreground/90 transition-colors hover:bg-secondary [&.active]:bg-secondary [&.active]:text-accent"
            >
              Gallery
            </Link>
            <Link
              to="/blog"
              onClick={handleNavClick}
              className="rounded-md px-3 py-2.5 text-base font-bold text-foreground/90 transition-colors hover:bg-secondary [&.active]:bg-secondary [&.active]:text-accent"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              onClick={handleNavClick}
              className="rounded-md px-3 py-2.5 text-base font-bold text-foreground/90 transition-colors hover:bg-secondary [&.active]:bg-secondary [&.active]:text-accent"
            >
              Contact
            </Link>
            <div className="pt-3">
              <Button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="h-11 w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                Request Quote
              </Button>
            </div>
            <div className="flex justify-center pt-3 sm:hidden">
              <TrustBadges imgClassName="h-7 w-auto" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
