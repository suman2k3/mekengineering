import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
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

import IndexComponent from "@/routes/index";
import AboutComponent from "@/routes/about";
import BlogComponent from "@/routes/blog";
import ContactComponent from "@/routes/contact";
import GalleryComponent from "@/routes/gallery";
import ProductsComponent from "@/routes/products/index";
import ServicesComponent from "@/routes/services";

describe("MEK Industrial Storage Homepage", () => {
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

  it("filters MEK storage products by category tab and expands from 6 to all 16 via dropdown button", () => {
    render(<IndexComponent />);

    // Initially only 6 products are shown on the homepage
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(6);

    // Clicking the dropdown toggle near the filter reveals all 16 products
    const toggleAllBtn = screen.getByRole("button", { name: /view all \(16\)/i });
    expect(toggleAllBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggleAllBtn);
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(16);

    fireEvent.click(screen.getByRole("tab", { name: "Racking & Mezzanines" }));
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(7);

    fireEvent.click(screen.getByRole("tab", { name: "High-Density & Specialized" }));
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(5);

    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    fireEvent.click(screen.getByRole("button", { name: /show top 6/i }));
    expect(screen.getAllByRole("button", { name: /enquire now/i })).toHaveLength(6);
  }, 15000);

  it("opens product enquiry modal with pre-selected product and shows honest frontend-only feedback", () => {
    render(<IndexComponent />);

    const palletRackingCard = screen
      .getByRole("link", { name: "Selective Pallet Racking" })
      .closest("article");
    expect(palletRackingCard).not.toBeNull();

    const enquireBtn = within(palletRackingCard!).getByRole("button", { name: /enquire now/i });
    fireEvent.click(enquireBtn);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Request Engineering Quote")).toBeInTheDocument();

    const select = within(dialog).getByLabelText(
      /storage system of interest/i,
    ) as HTMLSelectElement;
    expect(select.value).toBe("Selective Pallet Racking");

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

    expect(within(dialog).getByRole("status")).toHaveTextContent(/Enquiry Ready to Send/i);
    expect(within(dialog).getByRole("status")).toHaveTextContent(/\+91 98107 31193/i);
    expect(within(dialog).getByRole("status")).toHaveTextContent("Anita Verma");
    expect(within(dialog).getByRole("status")).toHaveTextContent("Selective Pallet Racking");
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

  it("renders the Our Clients sliding marquee with the full client roster", () => {
    render(<IndexComponent />);

    const clientsSection = screen.getByRole("region", { name: "Our Clients" });
    expect(
      within(clientsSection).getByText(
        /powering storage infrastructure for leading fmcg, automotive, retail & defence organizations/i,
      ),
    ).toBeInTheDocument();

    const expectedClients = [
      "Maruti Suzuki",
      "Mahindra",
      "Mitsubishi",
      "Honda",
      "Tata Motors",
      "Yokohama",
      "JCB",
      "Daikin",
      "Blue Star",
      "Legrand",
      "Panasonic",
      "Haldiram's",
      "Bikanervala",
      "Larsen & Toubro",
      "IFFCO",
      "Fabindia",
      "Voltas",
      "Tata Projects",
      "CPWD",
      "Indian Air Force",
      "GAIL",
      "DRDO",
      "IndianOil",
      "Engineers India Limited",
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
        /MEK Structural Engineering Pvt\. Ltd\. has emerged as one of the renowned brands/i,
      ),
    ).toBeInTheDocument();
    expect(
      within(aboutSection).getByAltText(/High-bay industrial warehouse pallet racking aisle/i),
    ).toHaveAttribute("src", "/images/about-warehouse-racks.jpg");
    expect(
      within(aboutSection).getByAltText(/Industrial warehouse storage facility with forklifts/i),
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
    expect(within(productsMenu).getAllByRole("menuitem")).toHaveLength(16);
    expect(
      within(productsMenu).getByRole("menuitem", { name: "Selective Pallet Racking" }),
    ).toBeInTheDocument();
    expect(
      within(productsMenu).getByRole("menuitem", { name: "Long Span Racking" }),
    ).toBeInTheDocument();
    expect(
      within(productsMenu).getByRole("menuitem", { name: "Worker Lockers" }),
    ).toBeInTheDocument();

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

  it("renders the /products page with all 16 categories, group filters, and search", () => {
    render(<ProductsComponent />);

    expect(
      screen.getByRole("heading", { name: /Industrial Storage & Racking Catalog/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Showing 16 of 16 categories/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Bins, Pallets, Lockers & Cable Trays/i }));
    expect(screen.getByText(/Showing 4 of 16 categories/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /^All/i }));
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Long Span Racking" } });
    expect(screen.getByText(/Showing 1 of 16 categories/i)).toBeInTheDocument();
    expect(screen.getByText("Heavy Duty Racking")).toBeInTheDocument();
    expect(screen.getByText("Medium Duty Rack")).toBeInTheDocument();
    expect(screen.getByText("Light Duty Rack")).toBeInTheDocument();
  });

  it("renders the /contact page with contact cards, GMB map, share link, and enquiry form", () => {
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

  it("renders the /blog page with all 3 blog posts, topic filters, and article reader modal", () => {
    render(<BlogComponent />);

    expect(
      screen.getByRole("heading", { name: /Storage & Warehousing Blog/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Showing 3 of 3 articles/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Racking Systems" }));
    expect(screen.getByText(/Showing 1 of 3 articles/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    const readButtons = screen.getAllByRole("button", { name: /read full article/i });
    expect(readButtons).toHaveLength(3);

    fireEvent.click(readButtons[0]!);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText(/Key Takeaways/i)).toBeInTheDocument();
  });

  it("sets document title on homepage mount", () => {
    render(<IndexComponent />);
    expect(document.title).toContain("MEK Structural Engineering");
  });
});
