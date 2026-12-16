import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";

function renderAtRoute(path: string) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("App routing", () => {
  it("renders a page for / instead of falling back to not found", () => {
    renderAtRoute("/");
    expect(screen.queryByText(/Page not found/i)).not.toBeInTheDocument();
  });

  it("renders a page for /about instead of falling back to not found", () => {
    renderAtRoute("/about");
    expect(screen.queryByText(/Page not found/i)).not.toBeInTheDocument();
  });

  it("renders a page for /gallery instead of falling back to not found", () => {
    renderAtRoute("/gallery");
    expect(screen.queryByText(/Page not found/i)).not.toBeInTheDocument();
  });

  it("renders a page for /services instead of falling back to not found", () => {
    renderAtRoute("/services");
    expect(screen.queryByText(/Page not found/i)).not.toBeInTheDocument();
  });

  it("renders a page for /contact instead of falling back to not found", () => {
    renderAtRoute("/contact");
    expect(screen.queryByText(/Page not found/i)).not.toBeInTheDocument();
  });

  it("renders /blog instead of falling back to not found", () => {
    renderAtRoute("/blog");
    expect(screen.queryByText(/Page not found/i)).not.toBeInTheDocument();
  });

  it("renders /products and /products/selective-pallet-racking", async () => {
    const { unmount } = renderAtRoute("/products");
    expect(screen.queryByText(/Page not found/i)).not.toBeInTheDocument();
    unmount();

    renderAtRoute("/products/selective-pallet-racking");
    expect(screen.queryByText(/Product category not found/i)).not.toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: /Selective Pallet Racking/i }),
    ).toBeInTheDocument();
  });
});
