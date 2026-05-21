import type { ChangeEvent } from "react";
import { useCategories } from "../hooks/useProducts";

interface Props {
  search: string;
  category: string;
  sortBy: string;
  minPrice: string;
  maxPrice: string;
  brand: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onBrandChange: (value: string) => void;
  onReset: () => void;
}

const ProductFilters = ({
  search,
  category,
  sortBy,
  minPrice,
  maxPrice,
  brand,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onMinPriceChange,
  onMaxPriceChange,
  onBrandChange,
  onReset,
}: Props) => {
  const { data: categories } = useCategories();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="flex-1">
            <label htmlFor="search" className="sr-only">
              Search products
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                🔍
              </span>
              <input
                id="search"
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  onSearchChange(e.target.value)
                }
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="sm:w-44">
            <label htmlFor="category" className="sr-only">
              Filter by category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                onCategoryChange(e.target.value)
              }
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              <option value="">All Categories</option>
              {categories?.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="sm:w-44">
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                onSortChange(e.target.value)
              }
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Reset */}
          <button
            onClick={onReset}
            className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
          >
            Reset
          </button>
        </div>

        {/* Second row — Price & Brand */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="minPrice" className="sr-only">
              Minimum price
            </label>
            <input
              id="minPrice"
              type="number"
              placeholder="Min price ($)"
              value={minPrice}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onMinPriceChange(e.target.value)
              }
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="maxPrice" className="sr-only">
              Maximum price
            </label>
            <input
              id="maxPrice"
              type="number"
              placeholder="Max price ($)"
              value={maxPrice}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onMaxPriceChange(e.target.value)
              }
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="brand" className="sr-only">
              Filter by brand
            </label>
            <input
              id="brand"
              type="text"
              placeholder="Filter by brand..."
              value={brand}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onBrandChange(e.target.value)
              }
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;