import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Star, Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='%23e5e7eb'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23909ca8' font-family='Arial, Helvetica, sans-serif' font-size='24'>Product</text></svg>"
  );

const normalizeImage = (img) => {
  if (!img) return PLACEHOLDER_IMAGE;
  if (img.startsWith("http://") || img.startsWith("https://")) return img;
  if (img.startsWith("//")) return "https:" + img;
  let base = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
  // If the provided API URL includes the `/api` segment (common), strip it
  // when composing public asset URLs (which are served from the app root).
  try {
    base = base.replace(/\/api\/?$/, "");
  } catch (e) {}
  return base + (img.startsWith("/") ? img : "/" + img);
};

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const isLoggedIn = !!localStorage.getItem("auth_token");

  // Fetch product details
  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://127.0.0.1:8000/api/products/${id}`);
      const data = await response.json();

      if (data.success) {
        setProduct(data.data.product);
        setRelatedProducts(data.data.relatedProducts || []);

        // Set default selections
        if (data.data.product.colors && data.data.product.colors.length > 0) {
          setSelectedColor(data.data.product.colors[0]);
        }
        if (data.data.product.sizes && data.data.product.sizes.length > 0) {
          setSelectedSize(data.data.product.sizes[0]);
        }
      } else {
        setError("Product not found");
      }
    } catch (err) {
      setError("Failed to load product");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    const productImages = product.images || [product.image_url];
    const currentImage = productImages[selectedImage] || product.image_url;

    const finalImage = currentImage?.startsWith("http")
      ? currentImage
      : `http://127.0.0.1:8000${currentImage}`;

    const cartItem = {
      ...product,
      selectedColor,
      selectedSize,
      quantity,
      selectedImage: finalImage,
    };

    addToCart(cartItem);
    alert(`${product.name} added to cart!`);
  };

  const handleAddToWishlist = () => {
    if (!isLoggedIn) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    if (isInWishlist(product.id)) {
      alert("Already in wishlist!");
      return;
    }

    addToWishlist(product);
    alert(`${product.name} added to wishlist!`);
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-semibold">Loading...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-semibold text-red-600 mb-4">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-black text-white rounded-lg"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const productImages = product.images || [product.image_url];
  const currentImage = productImages[selectedImage] || product.image_url;

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Images */}
          <div>
            {/* Main Image */}
            <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
              <img
                src={normalizeImage(currentImage)}
                alt={product.name}
                className="w-full h-[500px] object-cover"
                onError={(e) => {
                  e.target.src = PLACEHOLDER_IMAGE;
                }}
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`bg-gray-100 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-black"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={normalizeImage(img)}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-24 object-cover"
                    onError={(e) => {
                      e.target.src = PLACEHOLDER_IMAGE;
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= (product.rating || 4)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating || 4.5}/5
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              {product.discount_percentage > 0 ? (
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold">
                    ${product.discounted_price}
                  </span>
                  <span className="text-xl text-gray-400 line-through">
                    ${product.price}
                  </span>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                    -{product.discount_percentage}%
                  </span>
                </div>
              ) : (
                <span className="text-4xl font-bold">${product.price}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Select Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Select Colors</h3>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 ${
                        selectedColor === color
                          ? "border-black"
                          : "border-gray-300"
                      }`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Choose Size */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Choose Size</h3>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-2 rounded-lg border-2 font-medium transition-colors ${
                        selectedSize === size
                          ? "bg-black text-white border-black"
                          : "bg-gray-100 text-gray-700 border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex gap-4 mb-6">
              {/* Quantity */}
              <div className="flex items-center gap-4 bg-gray-100 rounded-full px-6 py-3">
                <button onClick={decrementQuantity}>
                  <Minus className="w-5 h-5" />
                </button>
                <span className="font-semibold w-8 text-center">
                  {quantity}
                </span>
                <button onClick={incrementQuantity}>
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>

              {/* Wishlist */}
              <button
                onClick={handleAddToWishlist}
                className={`p-3 rounded-full border-2 transition-colors ${
                  isInWishlist(product.id)
                    ? "bg-red-50 border-red-500"
                    : "border-gray-300 hover:border-red-500"
                }`}
              >
                <Heart
                  className={`w-6 h-6 ${
                    isInWishlist(product.id)
                      ? "text-red-500 fill-current"
                      : "text-gray-700"
                  }`}
                />
              </button>
            </div>

            {/* Product Details */}
            {product.details && (
              <div className="border-t pt-6">
                <h3 className="font-bold text-lg mb-4">Product Details</h3>
                <ul className="space-y-2 text-gray-600">
                  {product.details.map((detail, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden"
                >
                  <div className="h-64 bg-gray-100">
                    <img
                      src={normalizeImage(item.image_url)}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = PLACEHOLDER_IMAGE;
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2 line-clamp-1">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">
                        ${item.discounted_price || item.price}
                      </span>
                      <button className="text-sm text-blue-600 hover:underline">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailsPage;
