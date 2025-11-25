import React, { useState, useEffect } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import bags from "../assets/bags.jpg";
import blazer from "../assets/blazer.jpg";
import jeans from "../assets/jeans.jpg";
import perfume1 from "../assets/perfume1.jpg";
import shoes from "../assets/shoes.jpg";
import watch from "../assets/watch.jpg";
import final from "../assets/final.webp";
import img1 from "../assets/img1.jpg";
import ProductCard from "../components/ProductCard";
import TopCategories from "../components/TopCategories.jsx";

const HomePage = () => {
  // State for categories and products
  const [categories, setCategories] = useState([]);
  const [topDeals, setTopDeals] = useState([]);
  const [topSelling, setTopSelling] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Get cart functions from context
  const { addToCart, getCartCount } = useCart();

  // Get wishlist functions from context
  const { addToWishlist, isInWishlist } = useWishlist();

  // Navigation hook for routing
  const navigate = useNavigate();

  // Check authentication status
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    setIsLoggedIn(!!token);
  }, []);

  // Fetch data from backend
  useEffect(() => {
    fetchHomepageData();
  }, []);

  const fetchHomepageData = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:8000/api/homepage");
      const data = await response.json();

      if (data.success) {
        // Map static images to categories if backend doesn't provide images
        const categoryImages = {
          Blazer: blazer,
          Shoes: shoes,
          Jeans: jeans,
          Watches: watch,
          Perfumes: perfume1,
          Bags: bags,
        };

        const categoriesWithImages = (data.data.categories || []).map(
          (cat) => ({
            ...cat,
            image: cat.image || categoryImages[cat.name] || img1,
            subtitle: cat.subtitle || getCategorySubtitle(cat.name),
          })
        );

        setCategories(categoriesWithImages);
        setTopDeals(data.data.topDeals || []);
        setTopSelling(data.data.topSelling || []);
      } else {
        setError("Failed to load data");
      }
    } catch (err) {
      console.error("Error fetching homepage data:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get category subtitles
  const getCategorySubtitle = (categoryName) => {
    const subtitles = {
      Blazer: "Men's",
      Shoes: "Footware",
      Jeans: "Cloths",
      Watches: "Wear",
      Perfumes: "Fragrances",
      Bags: "Bag",
    };
    return subtitles[categoryName] || "Category";
  };

  const handleCategoryClick = (categoryName) => {
    // Navigate to products page with category filter
    navigate(
      `/products?category=${encodeURIComponent(categoryName.toLowerCase())}`
    );
  };

  const handleAddToCart = (product) => {
    if (!isLoggedIn) {
      alert("Please login first to add items to cart!");
      window.location.href = "/login";
      return;
    }
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  const handleAddToWishlist = (product) => {
    if (!isLoggedIn) {
      alert("Please login first to add items to wishlist!");
      window.location.href = "/login";
      return;
    }
    if (isInWishlist(product.id)) {
      alert(`${product.name} is already in your wishlist!`);
      return;
    }
    addToWishlist(product);
    alert(`${product.name} added to wishlist!`);
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-black mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold text-red-600 mb-4">
            Error: {error}
          </p>
          <button
            onClick={fetchHomepageData}
            className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <section className="py-4 sm:py-6">
        <div className="flex justify-center">
          <div className="w-full max-w-7xl rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={final}
              alt="Offer Banner"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Top Categories Component */}
      <TopCategories
        categories={categories}
        onCategoryClick={handleCategoryClick}
      />

      {/* Top Deals */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Top Deals</h2>
            <p className="text-gray-600">
              Don't miss out on these amazing deals and discounts
            </p>
          </div>
        </div>

        {topDeals.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No top deals available
          </p>
        ) : (
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
            {topDeals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inWishlist={isInWishlist(product.id)}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                onClick={() => navigate(`/product/${product.id}`)}
                fallbackImg={img1}
              />
            ))}
          </div>
        )}
      </section>

      {/* Top Selling */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Top Selling
            </h2>
            <p className="text-gray-600">
              Customer favorites - our best selling products
            </p>
          </div>
        </div>

        {topSelling.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No top selling products available
          </p>
        ) : (
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
            {topSelling.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inWishlist={isInWishlist(product.id)}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                onClick={() => navigate(`/product/${product.id}`)}
                fallbackImg={img1}
              />
            ))}
          </div>
        )}
      </section>

      {/* Featured Banners */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sofa Banner */}
          <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="flex flex-col md:flex-row items-center p-8 md:p-12 min-h-[300px]">
              <div className="flex-1 mb-6 md:mb-0 md:pr-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                  Our Favourite & Best Selling
                  <br />
                  Blazers.
                </h3>
                <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Shop Now
                </button>
              </div>
              <div className="w-full md:w-1/2">
                <img
                  src={blazer}
                  alt="blazers"
                  className="w-full h-56 object-cover rounded-xl shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Bedroom Banner */}
          <div className="bg-gray-900 text-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="flex flex-col md:flex-row items-center p-8 md:p-12 min-h-[300px]">
              <div className="flex-1 mb-6 md:mb-0 md:pr-8">
                <h3 className="text-3xl font-bold mb-6 leading-tight">
                  Premium & Exclusive
                  <br />
                  Perfumes.
                </h3>
                <button className="bg-white text-black px-8 py-3 rounded-lg hover:bg-gray-200 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Shop Now
                </button>
              </div>
              <div className="w-full md:w-1/2">
                <img
                  src={perfume1}
                  alt="Perfumes"
                  className="w-full h-56 object-cover rounded-xl shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
