import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import ProductsPage from "../pages/ProductsPage";
import { AuthContext } from "../context/AuthContextDef";

// Mock the API
vi.mock("../api/products", () => ({
  fetchProducts: vi.fn().mockResolvedValue({
    products: [
      {
        id: 1,
        title: "iPhone 9",
        description: "An apple mobile which is nothing like apple",
        price: 549,
        brand: "Apple",
        category: "smartphones",
        rating: 4.69,
        stock: 94,
        thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",
        images: [],
        tags: ["smartphones"],
        availabilityStatus: "In Stock",
        discountPercentage: 12.96,
        meta: {
          createdAt: "2024-05-23T08:56:21.618Z",
          updatedAt: "2024-05-23T08:56:21.618Z",
        },
      },
      {
        id: 2,
        title: "Samsung Galaxy",
        description: "A samsung phone",
        price: 299,
        brand: "Samsung",
        category: "smartphones",
        rating: 4.2,
        stock: 10,
        thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",
        images: [],
        tags: ["smartphones"],
        availabilityStatus: "Low Stock",
        discountPercentage: 5,
        meta: {
          createdAt: "2024-01-01T08:56:21.618Z",
          updatedAt: "2024-01-01T08:56:21.618Z",
        },
      },
    ],
    total: 2,
    skip: 0,
    limit: 10,
  }),
  fetchCategories: vi.fn().mockResolvedValue([
    { slug: "smartphones", name: "Smartphones", url: "" },
  ]),
  fetchAllProducts: vi.fn().mockResolvedValue({ products: [], total: 0 }),
  addProduct: vi.fn().mockResolvedValue({
    id: 3,
    title: "New Product",
    description: "A new product",
    price: 100,
    brand: "Test",
    category: "test",
    rating: 4.0,
    stock: 50,
    thumbnail: "",
    images: [],
    tags: [],
    availabilityStatus: "In Stock",
    discountPercentage: 0,
    meta: {
      createdAt: "2024-05-23T08:56:21.618Z",
      updatedAt: "2024-05-23T08:56:21.618Z",
    },
  }),
}));

const mockUser = {
  user: { username: "admin", token: "fake-token" },
  login: vi.fn(),
  logout: vi.fn(),
  isAuthenticated: true,
};

const renderWithProviders = (ui: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        <AuthContext.Provider value={mockUser}>
          {ui}
        </AuthContext.Provider>
      </QueryClientProvider>
    </MemoryRouter>
  );
};

describe("ProductsPage", () => {
  it("renders the products list", async () => {
    renderWithProviders(<ProductsPage />);

    await waitFor(() => {
      expect(screen.getByText("iPhone 9")).toBeInTheDocument();
      expect(screen.getByText("Samsung Galaxy")).toBeInTheDocument();
    });
  });

  it("filters products by search", async () => {
    renderWithProviders(<ProductsPage />);
    const user = userEvent.setup();

    await waitFor(() => {
      expect(screen.getByText("iPhone 9")).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText("Search products...");
    await user.type(searchInput, "Samsung");

    await waitFor(() => {
      expect(screen.getByText("Samsung Galaxy")).toBeInTheDocument();
    });
  });

  it("shows empty state when no products match", async () => {
    renderWithProviders(<ProductsPage />);
    const user = userEvent.setup();

    await waitFor(() => {
      expect(screen.getByText("iPhone 9")).toBeInTheDocument();
    });

    const brandInput = screen.getByPlaceholderText("Filter by brand...");
    await user.type(brandInput, "xyznotfound");

    await waitFor(() => {
      expect(
        screen.getByText("No products match your search.")
      ).toBeInTheDocument();
    });
  });

  it("shows add product modal when button is clicked", async () => {
    renderWithProviders(<ProductsPage />);
    const user = userEvent.setup();

    await waitFor(() => {
      expect(screen.getByText("iPhone 9")).toBeInTheDocument();
    });

    const addButton = screen.getByRole("button", { name: /add product/i });
    await user.click(addButton);

    expect(screen.getByText("Add New Product")).toBeInTheDocument();
  });

  it("resets filters when reset button is clicked", async () => {
    renderWithProviders(<ProductsPage />);
    const user = userEvent.setup();

    await waitFor(() => {
      expect(screen.getByText("iPhone 9")).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText("Search products...");
    await user.type(searchInput, "Samsung");

    const resetButton = screen.getByText("Reset");
    await user.click(resetButton);

    expect(searchInput).toHaveValue("");
  });
});