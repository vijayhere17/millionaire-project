import React, { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";

const ProductCard = ({
  product,
  inWishlist,
  onAddToCart,
  onAddToWishlist,
  onClick,
  fallbackImg,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Get product image with proper URL
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return fallbackImg;
    if (imageUrl.startsWith("http")) return imageUrl;
    return `http://127.0.0.1:8000${imageUrl}`;
  };

  const productImage = getImageUrl(product.image_url);

  const handleCardClick = () => {
    if (onClick) onClick();
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart) onAddToCart(product);
  };

  const handleAddToWishlist = (e) => {
    e.stopPropagation();
    if (onAddToWishlist) onAddToWishlist(product);
  };

  return (
    <div
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={productImage}
          alt={product.name}
          className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = fallbackImg;
          }}
        />

        {/* Discount Badge */}
        {product.discount_percentage > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{product.discount_percentage}%
          </div>
        )}

        {/* Wishlist Icon */}
        <button
          onClick={handleAddToWishlist}
          className={`absolute top-2 right-2 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          } ${inWishlist ? "bg-red-50" : "hover:bg-red-50"}`}
        >
          <Heart
            className={`w-4 h-4 sm:w-5 sm:h-5 ${
              inWishlist ? "text-red-500 fill-current" : "text-red-500"
            }`}
          />
        </button>

        {/* Add to Cart Button */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-2 sm:p-4 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Add to Cart</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <h3 className="font-bold text-sm sm:text-lg text-gray-900 mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 mb-3 line-clamp-2">
          {product.description || "No description available"}
        </p>

        <div className="flex justify-between items-center">
          <div>
            {product.discount_percentage > 0 ? (
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-2xl font-bold text-gray-900">
                  ${product.discounted_price}
                </span>
                <span className="text-xs sm:text-sm text-gray-400 line-through">
                  ${product.price}
                </span>
              </div>
            ) : (
              <span className="text-lg sm:text-2xl font-bold text-gray-900">
                ${product.price}
              </span>
            )}
          </div>
          {product.category && (
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded hidden sm:inline">
              {product.category}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;