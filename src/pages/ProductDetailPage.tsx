import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import Navbar from "../components/Navbar";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, isError, refetch } = useProduct(id!);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-6"
        >
          ← Back to Products
        </button>

        {isLoading && <Spinner text="Loading product..." />}
        {isError && (
          <ErrorState message="Failed to load product." onRetry={refetch} />
        )}

        {product && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Images */}
              <div className="bg-gray-50 p-8">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-72 object-contain rounded-2xl mb-4"
                />
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {product.images.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`${product.title} ${index + 1}`}
                      className="w-16 h-16 object-cover rounded-xl border-2 border-transparent hover:border-indigo-400 transition-all flex-shrink-0 cursor-pointer"
                    />
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="p-8">
                {/* Category & Brand */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full capitalize">
                    {product.category}
                  </span>
                  {product.brand && (
                    <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                      {product.brand}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {product.title}
                </h1>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Price & Rating */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-3xl font-bold text-indigo-600">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.discountPercentage > 0 && (
                      <span className="ml-2 text-sm text-red-500 font-medium">
                        -{Math.round(product.discountPercentage)}% off
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-xl">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm font-semibold text-gray-700">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Stock</p>
                    <p className="text-lg font-bold text-gray-900">
                      {product.stock}
                      <span className="text-xs font-normal text-gray-400 ml-1">units</span>
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Availability</p>
                    <p className={`text-sm font-semibold ${
                      product.availabilityStatus === "In Stock"
                        ? "text-green-600"
                        : product.availabilityStatus === "Low Stock"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}>
                      {product.availabilityStatus}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Created</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {new Date(product.meta.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Updated</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {new Date(product.meta.updatedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                {product.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductDetailPage;