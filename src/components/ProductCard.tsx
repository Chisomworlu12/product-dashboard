import { useNavigate } from "react-router-dom";
import type { Product } from "../api/products";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/product/${product.id}`)}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all duration-200 cursor-pointer group overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-48 bg-gray-50 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Category badge */}
        <span className="absolute top-2 left-2 bg-white text-indigo-600 text-xs font-semibold px-2 py-1 rounded-full shadow-sm capitalize">
          {product.category}
        </span>
        {/* Discount badge */}
        {product.discountPercentage > 0 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {product.title}
        </h3>
        <p className="text-gray-400 text-xs mt-1 line-clamp-1">
          {product.brand ?? "No brand"}
        </p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-indigo-600 font-bold text-base">
            ${product.price.toFixed(2)}
          </span>

          <div className="flex items-center gap-1">
            <span className="text-yellow-400 text-xs">★</span>
            <span className="text-gray-600 text-xs font-medium">
              {product.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Stock */}
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Stock</span>
            <span>{product.stock} units</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full ${
                product.stock > 50
                  ? "bg-green-400"
                  : product.stock > 20
                  ? "bg-yellow-400"
                  : "bg-red-400"
              }`}
              style={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;