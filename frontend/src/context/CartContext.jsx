import React, { createContext, useState, useContext, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { cartAPI } from "../services/api";

// Small inline SVG data URI placeholder to avoid external network requests
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="100%" height="100%" fill="%23e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23909ca8" font-family="Arial, Helvetica, sans-serif" font-size="24">Product</text></svg>'
  );

// Normalize image paths coming from backend. Handles:
// - full URLs (http/https) => returned as-is
// - protocol-relative URLs (//host/path) => force https
// - relative paths (/images/...) or (images/...) => prefix with VITE_API_URL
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

// Create cart context
const CartContext = createContext();

// Custom hook for cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { isLoggedIn } = useAuth();

  // Load cart from localStorage on mount (for guests)
  useEffect(() => {
    const savedCart = localStorage.getItem("cart_items");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Merge local cart with server cart when user logs in
  useEffect(() => {
    const syncLocalToServer = async () => {
      try {
        // Get guest cart from localStorage
        const savedCartStr = localStorage.getItem("cart_items");
        const savedCart = savedCartStr ? JSON.parse(savedCartStr) : [];

        // Get server cart for current user
        const serverCart = await cartAPI.get();
        if (import.meta.env.DEV) {
          // eslint-disable-next-line no-console
          console.debug("cart.sync: serverCart raw:", serverCart);
        }

        // Build map for quick merge: product_id -> qty
        const serverMap = {};
        serverCart.forEach((ci) => {
          const pid = ci.product_id || (ci.product && ci.product.id);
          if (pid) {
            serverMap[pid] = ci.quantity;
          }
        });

        // Merge guest items into server cart (sum quantities)
        for (const item of savedCart) {
          const productId = item.id;
          const localQty = item.qty || 1;
          const existingQty = serverMap[productId] || 0;
          const newQty = existingQty + localQty;

          if (existingQty > 0) {
            await cartAPI.update(productId, newQty);
          } else {
            await cartAPI.add(productId, localQty);
          }
        }

        // Clear guest cart after merge
        if (savedCart.length > 0) {
          localStorage.removeItem("cart_items");
        }

        // Fetch latest server cart and set local state
        const finalServerCart = await cartAPI.get();
        if (import.meta.env.DEV) {
          // eslint-disable-next-line no-console
          console.debug("cart.sync: finalServerCart raw:", finalServerCart);
        }
        const mapped = finalServerCart.map((ci) => {
          const p = ci.product || {};
          const imageUrl = normalizeImage(p.image_url);

          return {
            id: p.id,
            name: p.name,
            price: parseFloat(p.discounted_price || p.price || 0),
            img: imageUrl,
            qty: ci.quantity,
            size: "Medium",
            color: "Default",
          };
        });

        setCartItems(mapped);
      } catch (err) {
        console.error("Error syncing cart with server:", err);
      }
    };

    if (isLoggedIn) {
      syncLocalToServer();
    }
  }, [isLoggedIn]);

  // Expose a callable merge function so callers (e.g. Login) can trigger merge
  const mergeLocalCartToServer = async () => {
    try {
      // Get guest cart from localStorage
      const savedCartStr = localStorage.getItem("cart_items");
      const savedCart = savedCartStr ? JSON.parse(savedCartStr) : [];

      // If no guest items, just fetch server cart and update state
      if (!savedCart || savedCart.length === 0) {
        const finalServerCart = await cartAPI.get();
        if (import.meta.env.DEV) {
          // eslint-disable-next-line no-console
          console.debug("cart.merge: finalServerCart raw:", finalServerCart);
        }
        const mapped = finalServerCart.map((ci) => {
          const p = ci.product || {};
          const imageUrl = normalizeImage(p.image_url);

          return {
            id: p.id,
            name: p.name,
            price: parseFloat(p.discounted_price || p.price || 0),
            img: imageUrl,
            qty: ci.quantity,
            size: "Medium",
            color: "Default",
          };
        });

        setCartItems(mapped);
        return;
      }

      // Build map for quick merge: product_id -> qty
      const serverCart = await cartAPI.get();
      const serverMap = {};
      serverCart.forEach((ci) => {
        const pid = ci.product_id || (ci.product && ci.product.id);
        if (pid) {
          serverMap[pid] = ci.quantity;
        }
      });

      // Merge guest items into server cart (sum quantities)
      for (const item of savedCart) {
        const productId = item.id;
        const localQty = item.qty || 1;
        const existingQty = serverMap[productId] || 0;
        const newQty = existingQty + localQty;

        if (existingQty > 0) {
          await cartAPI.update(productId, newQty);
        } else {
          await cartAPI.add(productId, localQty);
        }
      }

      // Clear guest cart after merge
      localStorage.removeItem("cart_items");

      // Fetch latest server cart and set local state
      const finalServerCart = await cartAPI.get();
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.debug(
          "cart.merge helper: finalServerCart raw:",
          finalServerCart
        );
      }
      const mapped = finalServerCart.map((ci) => {
        const p = ci.product || {};
        const imageUrl = normalizeImage(p.image_url);

        return {
          id: p.id,
          name: p.name,
          price: parseFloat(p.discounted_price || p.price || 0),
          img: imageUrl,
          qty: ci.quantity,
          size: "Medium",
          color: "Default",
        };
      });

      setCartItems(mapped);
    } catch (err) {
      console.error("Error merging local cart to server:", err);
    }
  };

  // Save cart to localStorage whenever it changes (for guests)
  useEffect(() => {
    // Only persist cart to localStorage for guest users (not logged in).
    if (!isLoggedIn) {
      localStorage.setItem("cart_items", JSON.stringify(cartItems));
    }
  }, [cartItems, isLoggedIn]);

  // Add item to cart
  const addToCart = async (product) => {
    if (isLoggedIn) {
      try {
        await cartAPI.add(product.id, 1);
        const serverCart = await cartAPI.get();
        const mapped = serverCart.map((ci) => {
          const p = ci.product || {};
          const imageUrl = normalizeImage(p.image_url);

          return {
            id: p.id,
            name: p.name,
            price: parseFloat(p.discounted_price || p.price || 0),
            img: imageUrl,
            qty: ci.quantity,
            size: "Medium",
            color: "Default",
          };
        });

        if (import.meta.env.DEV) {
          // eslint-disable-next-line no-console
          console.debug("cart.mapped:", mapped);
        }
        setCartItems(mapped);
      } catch (err) {
        console.error("Error adding to server cart:", err);
      }
      return;
    }

    // Guest cart logic
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) => item.id === product.id
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].qty += 1;
        return updatedItems;
      } else {
        let imageUrl = product.image_url;
        if (imageUrl && !imageUrl.startsWith("http")) {
          imageUrl = `http://127.0.0.1:8000${imageUrl}`;
        }

        const newItem = {
          id: product.id,
          name: product.name,
          price: parseFloat(product.discounted_price || product.price),
          img: normalizeImage(product.image_url),
          qty: 1,
          size: "Medium",
          color: "Default",
        };
        return [...prevItems, newItem];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = async (id) => {
    if (isLoggedIn) {
      try {
        await cartAPI.remove(id);
        const serverCart = await cartAPI.get();
        const mapped = serverCart.map((ci) => {
          const p = ci.product || {};
          const imageUrl = normalizeImage(p.image_url);
          return {
            id: p.id,
            name: p.name,
            price: parseFloat(p.discounted_price || p.price || 0),
            img: imageUrl,
            qty: ci.quantity,
            size: "Medium",
            color: "Default",
          };
        });

        setCartItems(mapped);
      } catch (err) {
        console.error("Error removing cart item on server:", err);
      }
      return;
    }

    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Update item quantity
  const updateQuantity = async (id, type) => {
    if (isLoggedIn) {
      try {
        const current = cartItems.find((it) => it.id === id)?.qty || 1;
        const qty = type === "inc" ? current + 1 : Math.max(1, current - 1);
        await cartAPI.update(id, qty);
        const serverCart = await cartAPI.get();
        const mapped = serverCart.map((ci) => {
          const p = ci.product || {};
          const imageUrl = normalizeImage(p.image_url);
          return {
            id: p.id,
            name: p.name,
            price: parseFloat(p.discounted_price || p.price || 0),
            img: imageUrl,
            qty: ci.quantity,
            size: "Medium",
            color: "Default",
          };
        });

        setCartItems(mapped);
      } catch (err) {
        console.error("Error updating server cart quantity:", err);
      }
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1),
            }
          : item
      )
    );
  };

  // Clear entire cart
  const clearCart = async () => {
    if (isLoggedIn) {
      try {
        // Use backend API to clear server-side cart if available
        if (cartAPI.clear) {
          await cartAPI.clear();
        }
      } catch (err) {
        console.error("Error clearing server cart:", err);
      }
    }

    setCartItems([]);
    localStorage.removeItem("cart_items");
  };

  // Get cart total cost
  const getCartTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  // Get cart item count
  const getCartCount = () =>
    cartItems.reduce((count, item) => count + item.qty, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    mergeLocalCartToServer,
    getCartTotal,
    getCartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
