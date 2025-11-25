import React from "react";
import { X, ShoppingCart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

// Inline placeholder to avoid external DNS dependency
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='%23e5e7eb'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23909ca8' font-family='Arial, Helvetica, sans-serif' font-size='24'>Product</text></svg>"
  );

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    // Add to cart
    addToCart(product);
    // Remove from wishlist
    removeFromWishlist(product.id);
    alert(`${product.name} moved to cart!`);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="bg-gray-50 min-h-screen px-4 py-10 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">My Wishlist</h2>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-sm">
          <div className="mb-6">
            <svg
              className="w-24 h-24 mx-auto text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <p className="text-xl text-gray-600 mb-4">Your wishlist is empty</p>
          <p className="text-gray-500 mb-6">
            Add items you love to your wishlist and shop them later!
          </p>
          <button
            onClick={() => (window.location.href = "/")}
            className="px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="mb-4 text-gray-600">
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1 ? "item" : "items"} in your wishlist
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group relative"
              >
                {/* Remove Button */}
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-md hover:bg-red-50 transition-colors"
                >
                  <X size={18} className="text-red-500" />
                </button>

                {/* Product Image */}
                <div className="relative overflow-hidden bg-gray-100 h-64">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = PLACEHOLDER_IMAGE;
                    }}
                  />

                  {/* Discount Badge */}
                  {item.discount_percentage > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      -{item.discount_percentage}%
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                    {item.description || "No description available"}
                  </p>

                  {/* Price */}
                  <div className="mb-4">
                    {(() => {
                      const price = Number(item.price || 0);
                      const discounted = Number(item.discounted_price ?? price);
                      if ((item.discount_percentage || 0) > 0) {
                        return (
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-gray-900">
                              ${discounted.toFixed(2)}
                            </span>
                            <span className="text-sm text-gray-400 line-through">
                              ${price.toFixed(2)}
                            </span>
                          </div>
                        );
                      }
                      return (
                        <span className="text-2xl font-bold text-gray-900">
                          ${price.toFixed(2)}
                        </span>
                      );
                    })()}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={() => handleMoveToCart(item)}
                      className="w-full bg-black text-white py-2.5 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={18} />
                      Move to Cart
                    </button>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full bg-white border-2 border-black text-black py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Clear All Button */}
          {wishlistItems.length > 0 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to clear your entire wishlist?"
                    )
                  ) {
                    wishlistItems.forEach((item) =>
                      removeFromWishlist(item.id)
                    );
                  }
                }}
                className="px-6 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                Clear Wishlist
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default WishlistPage;
