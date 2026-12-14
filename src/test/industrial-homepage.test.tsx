import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", async () => {
  const actual =
    await vi.importActual<typeof import("@tanstack/react-router")>("@tanstack/react-router");
  return {
    ...actual,
    Link: ({
      to,
      children,
      ...rest
    }: {
      to: string;
      children: ReactNode;
      [key: string]: unknown;
    }) => (
      <a href={to} {...rest}>
        {children}
      </a>
    ),
  };
});

import { Route } from "@/routes/index";
import { Route as AboutRoute } from "@/routes/about";
import { Route as ContactRoute } from "@/routes/contact";
import { Route as GalleryRoute } from "@/routes/gallery";
import { Route as ProductsRoute } from "@/routes/products/index";
import { Route as ServicesRoute } from "@/routes/services";

describe("MEK Industrial Storage Homepage", () => {
  const IndexComponent = Route.options.component!;

  it("renders MEK logo and branding in both header and footer", () => {
    render(<IndexComponent />);

    const header = screen.getByRole("banner");
    const footer = screen.getByRole("contentinfo");

    expect(within(header).getByRole("img", { name: "MEK" })).toBeInTheDocument();
    expect(within(footer).getByRole("img", { name: "MEK" })).toBeInTheDocument();
    expect(
      within(footer).getAllByText(/MEK Structural Engineering Pvt\. Ltd\./i).length,
    ).toBeGreaterThan(0);

    for (const badgeAlt of ["ISO 9001 Certified", "Make in India", "JAS-ANZ Accredited"]) {
      expect(within(header).getByRole("img", { name: badgeAlt })).toBeInTheDocument();
      expect(within(footer).getByRole("img", { name: badgeAlt })).toBeInTheDocument();
    }
  });

  it("auto-hides the top utility bar when scrolled", () => {
    render(<IndexComponent />);

    const topBar = screen.getByTestId("top-utility-bar");
    expect(topBar.className).toContain("opacity-100");

    Object.defineProperty(window, "scrollY", { value: 120, writable: true, configurable: true });
    fireEvent.scroll(window);
    expect(topBar.className).toContain("opacity-0");
    expect(topBar.className).toContain("max-h-0");

    Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
    fireEvent.scroll(window);
    expect(topBar.className).toContain("opacity-100");
  });

  it("toggles the mobile navigation menu", () => {
    render(<IndexComponent />);

    const toggleButton = screen.getByRole("button", { name: /open navigation menu/i });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: /mobile navigation/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /close navigation menu/i }));
    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i }),
    ).not.toBeInTheDocument();
  });

  it("filters MEK storage products by category tab and expands from 6 to all 23 via dropdown button", () => {
    render(<IndexComponent />);

    // Initially only 6 products are shown on the homepage
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(6);

    // Clicking the dropdown toggle near the filter reveals all 23 products
    const toggleAllBtn = screen.getByRole("button", { name: /view all \(23\)/i });
    expect(toggleAllBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggleAllBtn);
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(23);

    fireEvent.click(screen.getByRole("tab", { name: "Racking & Mezzanines" }));
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(8);

    fireEvent.click(screen.getByRole("tab", { name: "Material Handling & Cranes" }));
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(3);

    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    fireEvent.click(screen.getByRole("button", { name: /show top 6/i }));
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(6);
  }, 15000);

  it("opens product enquiry modal with pre-selected product and shows honest frontend-only feedback", () => {
    render(<IndexComponent />);

    const palletRackingCard = screen
      .getByRole("link", { name: "Pallet Racking System" })
      .closest("article");
    expect(palletRackingCard).not.toBeNull();

    const enquireBtn = within(palletRackingCard!).getByRole("button", { name: /enquire now/i });
    fireEvent.click(enquireBtn);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Request Engineering Quote")).toBeInTheDocument();

    const select = within(dialog).getByLabelText(
      /storage system of interest/i,
    ) as HTMLSelectElement;
    expect(select.value).toBe("Pallet Racking System");

    // Submit empty form -> validation error
    fireEvent.click(within(dialog).getByRole("button", { name: /prepare enquiry/i }));
    expect(within(dialog).getByRole("alert")).toHaveTextContent(
      /please fill in your name, work email, and phone number/i,
    );

    // Fill valid fields and submit -> honest frontend-only confirmation
    fireEvent.change(within(dialog).getByLabelText(/full name/i), {
      target: { value: "Anita Verma" },
    });
    fireEvent.change(within(dialog).getByLabelText(/work email/i), {
      target: { value: "anita@logistics.example" },
    });
    fireEvent.change(within(dialog).getByLabelText(/phone/i), {
      target: { value: "+91 98111 22333" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: /prepare enquiry/i }));

    expect(within(dialog).getByRole("status")).toHaveTextContent(/frontend-only demo/i);
    expect(within(dialog).getByRole("status")).toHaveTextContent("Anita Verma");
    expect(within(dialog).getByRole("status")).toHaveTextContent("Pallet Racking System");
    expect(
      within(dialog).getByRole("link", { name: /send to info@mekengineering\.com/i }),
    ).toHaveAttribute("href", expect.stringContaining("mailto:info@mekengineering.com"));
  });

  it("renders the hero background video without an old poster flash", () => {
    const { container } = render(<IndexComponent />);

    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).not.toHaveAttribute("poster");

    const source = video?.querySelector("source");
    expect(source).toHaveAttribute("src", "/videos/warehouse-hero.mp4");
    expect(source).toHaveAttribute("type", "video/mp4");
  });

  it("renders the Our Clients sliding marquee with all 15 client logos", () => {
    render(<IndexComponent />);

    const clientsSection = screen.getByRole("region", { name: "Our Clients" });
    expect(
      within(clientsSection).getByText(
        /powering storage infrastructure for leading fmcg, automotive, retail & defence organizations/i,
      ),
    ).toBeInTheDocument();

    const expectedClients = [
      "Hindustan Unilever",
      "Flipkart",
      "Apollo",
      "Mother Dairy",
      "Asian Paints",
      "Maruti Suzuki",
      "Tata Motors",
      "Legrand",
      "Yokohama",
      "Sleepwell",
      "Nerolac",
      "Defence",
      "Honda",
      "Mahindra",
      "Walmart",
    ];
    for (const clientName of expectedClients) {
      expect(within(clientsSection).getAllByAltText(clientName).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("renders the About Us section below the client logos with both right-side images", () => {
    render(<IndexComponent />);

    const aboutSection = screen.getByRole("region", {
      name: /ABOUT - MEK STRUCTURAL ENGINEERING/i,
    });
    expect(within(aboutSection).getByText("Best Storage Rack Suppliers")).toBeInTheDocument();
    expect(
      within(aboutSection).getByText(
        /established in 1966 has emerged as one of the renowned brands/i,
      ),
    ).toBeInTheDocument();
    expect(
      within(aboutSection).getByAltText(/High-bay industrial warehouse pallet racking aisle/i),
    ).toHaveAttribute("src", "/images/about-warehouse-racks.jpg");
    expect(
      within(aboutSection).getByAltText(/Industrial material handling facility with forklifts/i),
    ).toHaveAttribute("src", "/images/about-material-handling.jpg");
  });

  it("replaces Engineering, Industries, and Company Profile in header nav with About Us, Services dropdown, and Gallery while keeping homepage sections", () => {
    render(<IndexComponent />);

    const header = screen.getByRole("banner");
    expect(within(header).queryByRole("link", { name: "Engineering" })).not.toBeInTheDocument();
    expect(within(header).queryByRole("link", { name: "Industries" })).not.toBeInTheDocument();
    expect(within(header).queryByRole("link", { name: "Company Profile" })).not.toBeInTheDocument();
    expect(within(header).getByRole("link", { name: "Products" })).toHaveAttribute(
      "href",
      "/products",
    );
    expect(within(header).getByRole("link", { name: "About Us" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(within(header).getByRole("link", { name: "Services" })).toHaveAttribute(
      "href",
      "/services",
    );
    expect(within(header).getByRole("link", { name: "Gallery" })).toHaveAttribute(
      "href",
      "/gallery",
    );
    expect(within(header).getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact",
    );

    // Open Products dropdown and verify category links
    fireEvent.click(within(header).getByRole("button", { name: /toggle products menu/i }));
    const productsMenu = within(header).getByRole("menu", { name: /products submenu/i });
    expect(within(productsMenu).getAllByRole("menuitem")).toHaveLength(23);
    expect(
      within(productsMenu).getByRole("menuitem", { name: "Pallet Racking System" }),
    ).toBeInTheDocument();
    expect(
      within(productsMenu).getByRole("menuitem", { name: "Pallet Trucks" }),
    ).toBeInTheDocument();
    expect(within(productsMenu).getByRole("menuitem", { name: "Cable Tray" })).toBeInTheDocument();

    // Open Services dropdown and verify direct section links
    fireEvent.click(within(header).getByRole("button", { name: /toggle services menu/i }));
    const submenu = within(header).getByRole("menu", { name: /services submenu/i });
    expect(within(submenu).getByRole("menuitem", { name: "Consultancy" })).toHaveAttribute(
      "href",
      "/services#consultancy",
    );
    expect(within(submenu).getByRole("menuitem", { name: "Designing" })).toHaveAttribute(
      "href",
      "/services#designing",
    );
    expect(within(submenu).getByRole("menuitem", { name: "Installation" })).toHaveAttribute(
      "href",
      "/services#installation",
    );
    expect(within(submenu).getByRole("menuitem", { name: "After Sales Services" })).toHaveAttribute(
      "href",
      "/services#after-sales",
    );

    expect(
      screen.getByRole("heading", { name: /Precision Engineering & Automated Steel Fabrication/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Industries We Equip/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Why Choose MEK Structural Engineering/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Manufacturing Unit" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Phone" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Email Desk" })).toBeInTheDocument();
    expect(screen.queryByText(/4844/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/011-/)).not.toBeInTheDocument();
  });

  it("renders the /services page with all 4 service sections", () => {
    const ServicesComponent = ServicesRoute.options.component!;
    render(<ServicesComponent />);

    expect(
      screen.getByRole("heading", { name: /Engineering & Turnkey Services/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Consultancy" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Designing" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Installation" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "After Sales Services" })).toBeInTheDocument();
  });

  it("renders the /gallery page with all 24 images, category filtering, and lightbox", () => {
    const GalleryComponent = GalleryRoute.options.component!;
    render(<GalleryComponent />);

    expect(screen.getByRole("heading", { name: "Project & Product Gallery" })).toBeInTheDocument();
    expect(screen.getByText(/Showing 24 of 24 items/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Warehouse Installations" }));
    expect(screen.getByText(/Showing 7 of 24 items/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "3D CAD & Engineering" }));
    expect(screen.getByText(/Showing 11 of 24 items/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Cabinets, Lockers & Tooling" }));
    expect(screen.getByText(/Showing 6 of 24 items/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    fireEvent.click(
      screen.getByRole("button", {
        name: /view Long Span Heavy-Duty Racking Installation in lightbox/i,
      }),
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders the /about page with banner, quality/infrastructure cards, and testimonials", () => {
    const AboutComponent = AboutRoute.options.component!;
    render(<AboutComponent />);

    expect(screen.getByRole("heading", { name: "About Us" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "QUALITY ASSURANCE" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "OUR INFRASTRUCTURE" })).toBeInTheDocument();
    expect(screen.getByText("Gurudyal Singh")).toBeInTheDocument();
    expect(screen.getByText("Sandeep Goal")).toBeInTheDocument();

    const certSection = screen.getByRole("region", { name: /ISO Certifications/i });
    expect(within(certSection).getByText("ISO 9001:2015")).toBeInTheDocument();
    expect(within(certSection).getByText("ISO 45001:2018")).toBeInTheDocument();
    expect(within(certSection).getByText("ISO 14001:2015")).toBeInTheDocument();

    fireEvent.click(
      within(certSection).getByRole("button", { name: /view ISO 9001:2015 certificate/i }),
    );
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText(/22DQJL39/i)).toBeInTheDocument();
  });

  it("renders the /products page with all 23 categories, group filters, and search", () => {
    const ProductsComponent = ProductsRoute.options.component!;
    render(<ProductsComponent />);

    expect(
      screen.getByRole("heading", { name: /Industrial Storage & Material Handling Catalog/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Showing 23 of 23 categories/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Material Handling & Cranes/i }));
    expect(screen.getByText(/Showing 3 of 23 categories/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /All/i }));
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Cable" } });
    expect(screen.getByText(/Showing 2 of 23 categories/i)).toBeInTheDocument();
  });

  it("renders the /contact page with contact cards, GMB map, share link, and enquiry form", () => {
    const ContactComponent = ContactRoute.options.component!;
    render(<ContactComponent />);

    expect(
      screen.getByRole("heading", { name: /Contact MEK Structural Engineering/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByTitle("MEK Structural Engineering Google Business Profile Map"),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /open google maps \/ gmb/i })).toHaveAttribute(
      "href",
      "https://share.google/u7HhVcKqAE0GNOQkU",
    );
    expect(
      screen.getByRole("button", { name: /prepare enquiry & quote request/i }),
    ).toBeInTheDocument();
  });

  it("exposes route head metadata without og:image", async () => {
    const headResult = await Route.options.head?.({} as never);
    const meta = headResult?.meta ?? [];
    expect(
      meta.some((m) =>
        Boolean(m && "title" in m && m.title?.includes("MEK Structural Engineering")),
      ),
    ).toBe(true);
    expect(meta.some((m) => Boolean(m && "property" in m && m.property === "og:image"))).toBe(
      false,
    );
  });
});
