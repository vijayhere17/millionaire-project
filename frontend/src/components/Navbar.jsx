import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import logo from "../assets/mv-logo.png";
import axios from "axios";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { ChevronRight, X as XIcon } from "lucide-react";

/* ---------------- ICONS ---------------- */
const Menu = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const X = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const User = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

const Heart = ({ className }) => (
  <svg
    className={className}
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
);

const ShoppingCart = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

const ChevronDown = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

const Star = ({ className }) => (
  <svg
    className={className}
    fill="currentColor"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
    />
  </svg>
);

const Search = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const UserCircle = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const Package = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
    />
  </svg>
);

const Logout = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
    />
  </svg>
);

/* ---------------- NAVBAR ---------------- */
export default function Navbar() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const [userName, setUserName] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownTimer, setDropdownTimer] = useState(null);

  const { getCartCount } = useCart();
  const cartCount = getCartCount();
  const { user } = useAuth();
  const isLoggedIn = !!localStorage.getItem("auth_token");

  // Only 6 categories as you specified
  const categories = [
    {
      id: 1,
      name: "Bags & Luggage",
      items: ["Trolley Bag", "Laptop Bag", "Bags"],
    },
    {
      id: 2,
      name: "Clothing",
      items: ["T-Shirts", "Hoodie", "Blazer", "Jeans"],
    },
    {
      id: 3,
      name: "Footwear",
      items: ["Shoes"],
    },
    {
      id: 4,
      name: "Accessories",
      items: ["Watches", "Goggles"],
    },
    {
      id: 5,
      name: "Personal Care",
      items: ["Perfumes"],
    },
    {
      id: 6,
      name: "Home/Travel Essentials",
      items: ["Blanket"],
    },
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      if (!isLoggedIn) return;
      try {
        const res = await api.get("/profile");
        setUserName(res.data.name);
      } catch (err) {
        console.error("Failed to fetch user profile", err);
        localStorage.removeItem("auth_token");
        setUserName(null);
      }
    };
    fetchProfile();
  }, [isLoggedIn]);

  const protect = (path) => {
    if (!isLoggedIn) return navigate("/login");
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_name");
    window.location.reload();
  };

  const handleMouseEnter = () => {
    if (dropdownTimer) {
      clearTimeout(dropdownTimer);
      setDropdownTimer(null);
    }
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    const timer = setTimeout(() => {
      setDropdownOpen(false);
    }, 300);
    setDropdownTimer(timer);
  };

  // Hover handlers for categories
  const handleCategoriesMouseEnter = () => {
    setCategoriesOpen(true);
  };

  const handleCategoriesMouseLeave = () => {
    setCategoriesOpen(false);
  };

  return (
    <>
      <nav className="bg-white border-gray-200 shadow-md sticky top-0 z-50">
        {/* TOP NAVBAR */}
        <div className="border-b border-gray-200">
          <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-24">
              {/* Mobile Menu */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-700"
              >
                {mobileMenuOpen ? (
                  <X className="w-7 h-7" />
                ) : (
                  <Menu className="w-8 h-8" />
                )}
              </button>

              {/* Logo */}
              <Link to="/">
                <img
                  src={logo}
                  alt="Millionaire Vault"
                  className="h-14 w-auto cursor-pointer hover:opacity-90 transition-opacity"
                />
              </Link>

              {/* Desktop Search */}
              <div className="hidden lg:flex items-center ml-8 w-150">
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-full shadow-sm hover:shadow-md transition-shadow">
                  <button className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-r border-gray-300 hover:bg-gray-100 transition-colors">
                    <span className="text-sm font-medium text-gray-700">
                      All Categories
                    </span>
                    <ChevronDown className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    placeholder="Search for products..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="flex-1 px-4 py-3 text-sm font-medium focus:outline-none"
                  />
                  <button className="px-8 py-3 bg-black text-white hover:bg-gray-800 font-medium transition-colors">
                    Search
                  </button>
                </div>
              </div>

              {/* Mobile Search */}
              <button
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                className="lg:hidden p-2 text-gray-700"
              >
                <Search className="w-7 h-7" />
              </button>

              {/* RIGHT ICONS */}
              <div className="flex items-center gap-5">
                {!isLoggedIn ? (
                  <button
                    onClick={() => navigate("/login")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors"
                  >
                    <User className="w-6 h-6" />
                    <span className="hidden lg:inline">Login Account</span>
                  </button>
                ) : (
                  <div
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button className="flex items-center gap-2 text-sm font-medium hover:text-amber-600 transition-colors">
                      <User className="w-6 h-6" />
                      <span className="hidden lg:inline">
                        {user?.name || "My Account"}
                      </span>
                      <ChevronDown className="w-5 h-5 hidden lg:block" />
                    </button>

                    {dropdownOpen && (
                      <div
                        className="absolute right-0 mt-2 w-56 bg-white shadow-xl border border-gray-200 rounded-lg py-2 z-50"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-semibold text-gray-900">
                            Welcome
                          </p>
                          <p className="text-sm text-gray-600 truncate">
                            {userName || "User"}
                          </p>
                        </div>

                        <div className="py-2">
                          <button
                            onClick={() => {
                              protect("/profile");
                              setDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors"
                          >
                            <UserCircle className="w-5 h-5" />
                            My Profile
                          </button>

                          <button
                            onClick={() => {
                              protect("/orders");
                              setDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors"
                          >
                            <Package className="w-5 h-5" />
                            Orders History
                          </button>
                        </div>

                        <div className="border-t border-gray-100"></div>

                        <div className="py-2">
                          <button
                            onClick={() => {
                              handleLogout();
                              setDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                          >
                            <Logout className="w-5 h-5" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={() => protect("/wishlist")}
                  className="hover:text-amber-600 transition-colors p-1"
                >
                  <Heart className="w-6 h-6" />
                </button>

                <button
                  onClick={() => protect("/cart")}
                  className="hover:text-amber-600 relative transition-colors p-1"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* MOBILE SEARCH BOX */}
            {mobileSearchOpen && (
              <div className="lg:hidden pb-4">
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden shadow-sm">
                  <input
                    type="text"
                    placeholder="Search for products..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="flex-1 px-4 py-3 text-sm font-medium focus:outline-none"
                  />
                  <button className="px-5 py-3 bg-black text-white hover:bg-gray-800">
                    <Search className="w-7 h-7" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM MENU */}
        <div className="hidden lg:block bg-white border-b border-gray-200">
          <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-start h-14 gap-10">
              {/* HOVER-TRIGGERED BROWSE BUTTON */}
              <div
                onMouseEnter={handleCategoriesMouseEnter}
                onMouseLeave={handleCategoriesMouseLeave}
                className="relative"
              >
                <button className="flex items-center gap-3 text-gray-700 hover:text-amber-600 whitespace-nowrap transition-colors">
                  <Menu className="w-8 h-8" />
                  <span className="text-sm font-semibold">
                    Browse All Categories
                  </span>
                  <ChevronRight
                    className={`w-5 h-5 transition-transform duration-300 ${
                      categoriesOpen ? "rotate-90" : ""
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between h-12 w-full px-4">
                <div className="flex items-center gap-10">
                  <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
                    Home <ChevronDown className="w-5 h-5" />
                  </button>
                  <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
                    Shop <ChevronDown className="w-5 h-5" />
                  </button>
                  <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
                    Product <ChevronDown className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-amber-600 ml-auto">
                  <Star className="w-5 h-5 fill-current animate-pulse" />
                  <span className="text-sm font-semibold">
                    Sale $20 off your first order.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* HOVER-ACTIVATED SIDEBAR WITH SCROLLING */}
      <div
        onMouseEnter={handleCategoriesMouseEnter}
        onMouseLeave={handleCategoriesMouseLeave}
        className={`fixed top-[180px] left-0 max-h-[calc(100vh-180px)] w-[380px] bg-white shadow-2xl border-r border-gray-200 z-40 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          categoriesOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#d1d5db #f9fafb",
        }}
      >
        {/* Categories List - Simple & Clean */}
        <div className="px-6 py-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="mb-5 pb-5 border-b border-gray-200 last:border-b-0"
            >
              {/* Category Title - Black color to match your theme */}
              <h3 className="text-base font-bold text-gray-900 mb-3">
                {category.name}
              </h3>

              {/* Items List - Gray text with amber hover */}
              <ul className="space-y-2">
                {category.items.map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => {
                        const slug = category.name
                          .toLowerCase()
                          .replace(/&/g, "and") // optional: replace & with "and"
                          .replace(/[\s/]+/g, "-"); // replace spaces and slashes with dash
                        navigate(`/category/${slug}`);
                        setCategoriesOpen(false);
                      }}
                      className="text-sm text-gray-600 hover:text-amber-600 transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Custom scrollbar styles */}
        <style>{`
          div::-webkit-scrollbar {
            width: 6px;
          }
          div::-webkit-scrollbar-track {
            background: #f9fafb;
          }
          div::-webkit-scrollbar-thumb {
            background: #d1d5db;
            border-radius: 3px;
          }
          div::-webkit-scrollbar-thumb:hover {
            background: #9ca3af;
          }
        `}</style>
      </div>

      {/* Mobile Categories Panel */}
      <div
        className={`lg:hidden bg-white border-b border-gray-200 shadow-lg overflow-hidden transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Categories</h3>
          <div className="space-y-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="pb-4 border-b border-gray-200 last:border-b-0"
              >
                <h4 className="font-bold text-gray-900 mb-2">
                  {category.name}
                </h4>
                <ul className="space-y-1.5 ml-3">
                  {category.items.map((item, index) => (
                    <li key={index}>
                      <button
                        onClick={() => {
                          const slug = category.name
                            .toLowerCase()
                            .replace(/&/g, "and")
                            .replace(/[\s/]+/g, "-");
                          navigate(`/category/${slug}`);

                          setMobileMenuOpen(false);
                        }}
                        className="text-sm text-gray-600 hover:text-amber-600"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
