import { useState, useMemo } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import BrandChart from "../components/BrandChart";
import AddProductModal from "../components/AddProductModal";
import Navbar from "../components/Navbar";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import type { Product } from "../api/products";

const PAGE_SIZE = 10;

const ProductsPage = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [brand, setBrand] = useState("");
  const [showChart, setShowChart] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { data, isLoading, isError, refetch } = useProducts({
    page,
    limit: PAGE_SIZE,
    search,
    category,
  });

  const sortedProducts = useMemo(() => {
    if (!data?.products) return [];
    let products = [...data.products];

    // Filters
    if (minPrice) products = products.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) products = products.filter((p) => p.price <= Number(maxPrice));
    if (brand) products = products.filter((p) =>
      p.brand?.toLowerCase().includes(brand.toLowerCase())
    );

    // Sort
    switch (sortBy) {
      case "newest":
        return products.sort(
          (a, b) =>
            new Date(b.meta.createdAt).getTime() -
            new Date(a.meta.createdAt).getTime()
        );
      case "oldest":
        return products.sort(
          (a, b) =>
            new Date(a.meta.createdAt).getTime() -
            new Date(b.meta.createdAt).getTime()
        );
      case "price-asc":
        return products.sort((a, b) => a.price - b.price);
      case "price-desc":
        return products.sort((a, b) => b.price - a.price);
      default:
        return products;
    }
  }, [data, sortBy, minPrice, maxPrice, brand]);

  const totalPages = Math.ceil((data?.total ?? 0) / PAGE_SIZE);

  const handleReset = () => {
    setSearch("");
    setCategory("");
    setSortBy("newest");
    setMinPrice("");
    setMaxPrice("");
    setBrand("");
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
            <p className="text-sm text-gray-400 mt-1">
              {data?.total ?? 0} products found
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowChart(!showChart)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors"
            >
              <span>📊</span>
              {showChart ? "Hide Chart" : "Brand Chart"}
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
            >
              <span>+</span> Add Product
            </button>
          </div>
        </div>

        {/* Chart */}
        {showChart && (
          <div className="mb-6">
            <BrandChart />
          </div>
        )}

        {/* Filters */}
        <ProductFilters
          search={search}
          category={category}
          sortBy={sortBy}
          minPrice={minPrice}
          maxPrice={maxPrice}
          brand={brand}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
          onSortChange={setSortBy}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onBrandChange={setBrand}
          onReset={handleReset}
        />

        {/* States */}
        {isLoading && <Spinner text="Fetching products..." />}
        {isError && (
          <ErrorState
            message="Failed to load products."
            onRetry={refetch}
          />
        )}

        {/* Grid */}
        {!isLoading && !isError && (
          <>
            {sortedProducts.length === 0 ? (
              <EmptyState message="No products match your search." />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {sortedProducts.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                  className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    const pageNum =
                      page <= 3
                        ? i + 1
                        : page >= totalPages - 2
                        ? totalPages - 4 + i
                        : page - 2 + i;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`w-9 h-9 text-sm font-medium rounded-xl transition-colors ${
                          page === pageNum
                            ? "bg-indigo-600 text-white"
                            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                  className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Product Modal */}
      {showModal && <AddProductModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default ProductsPage;