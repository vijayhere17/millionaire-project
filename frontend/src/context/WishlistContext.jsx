import React, { createContext, useState, useContext, useEffect } from "react";

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within WishlistProvider");
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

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
    try {
      base = base.replace(/\/api\/?$/, "");
    } catch (e) {}
    return base + (img.startsWith("/") ? img : "/" + img);
  };

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem("wishlist_items");
    if (savedWishlist) {
      try {
        const parsed = JSON.parse(savedWishlist);
        // Normalize image_url for older saved items
        const normalized = parsed.map((it) => ({
          ...it,
          image_url: normalizeImage(it.image_url),
        }));
        setWishlistItems(normalized);
      } catch (e) {
        setWishlistItems(JSON.parse(savedWishlist));
      }
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wishlist_items", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Add item to wishlist
  const addToWishlist = (product) => {
    setWishlistItems((prevItems) => {
      // Check if item already exists in wishlist
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        // Item already in wishlist, don't add again
        return prevItems;
      } else {
        // Build resilient fields from product returned by backend or UI
        const rawImage =
          product.image_url ?? product.thumbnail ?? product.image ?? null;
        const rawPrice = product.price ?? product.price_in_cents ?? 0;
        const rawDiscounted =
          product.discounted_price ?? product.discount_price ?? null;
        const discount_percentage =
          product.discount_percentage ??
          (rawDiscounted && rawPrice
            ? Math.round(((rawPrice - rawDiscounted) / rawPrice) * 100)
            : 0);

        const newItem = {
          id: product.id,
          name: product.name || product.title || "",
          price: parseFloat(rawPrice) || 0,
          discounted_price:
            parseFloat(rawDiscounted ?? rawPrice) || parseFloat(rawPrice) || 0,
          discount_percentage: discount_percentage || 0,
          image_url: normalizeImage(rawImage),
          description: product.description || "",
          category: product.category || "",
        };
        return [...prevItems, newItem];
      }
    });
  };

  // Remove item from wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Check if item is in wishlist
  const isInWishlist = (id) => {
    return wishlistItems.some((item) => item.id === id);
  };

  // Clear entire wishlist
  const clearWishlist = () => {
    setWishlistItems([]);
    localStorage.removeItem("wishlist_items");
  };

  // Get wishlist item count
  const getWishlistCount = () => {
    return wishlistItems.length;
  };

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
    getWishlistCount,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
