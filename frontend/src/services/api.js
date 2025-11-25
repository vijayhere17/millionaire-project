// ============================================
// File: src/services/api.js
// ============================================

import axios from "axios";

// Base URL for Laravel backend API
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Attach Authorization header for every request if token present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Debugging: log whether Authorization header is attached during development
    if (import.meta.env.DEV) {
      try {
        // eslint-disable-next-line no-console
        console.debug(
          "api.request",
          config.method,
          config.url,
          "hasAuth:",
          !!token
        );
      } catch (e) {}
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---------------------------------------------
// HOMEPAGE API
// ---------------------------------------------
export const homepageAPI = {
  getAll: async () => {
    const res = await api.get("/homepage");
    return res.data;
  },
  getCategories: async () => {
    const res = await api.get("/homepage/categories");
    return res.data;
  },
  getTopDeals: async () => {
    const res = await api.get("/homepage/top-deals");
    return res.data;
  },
  getTopSelling: async () => {
    const res = await api.get("/homepage/top-selling");
    return res.data;
  },
  getBanners: async () => {
    const res = await api.get("/homepage/banners");
    return res.data;
  },
};

// ---------------------------------------------
// PRODUCT API
// ---------------------------------------------
export const productAPI = {
  getAll: async () => {
    const res = await api.get("/products");
    return res.data;
  },
  getById: async (id) => {
    const res = await api.get(`/products/${id}`);
    return res.data;
  },
  getByCategory: async (categoryId) => {
    const res = await api.get(`/products/category/${categoryId}`);
    return res.data;
  },
};

// ---------------------------------------------
// CART API (DATABASE BACKED/PERSISTENT)
// ---------------------------------------------
export const cartAPI = {
  // Get cart for logged-in user (from backend DB)
  get: async () => {
    const res = await api.get("/cart");
    return res.data;
  },

  // Add item to cart (backend expects {product_id, quantity})
  add: async (productId, quantity = 1) => {
    const res = await api.post("/cart/add", {
      product_id: productId,
      quantity,
    });
    return res.data;
  },

  // Update cart item quantity (backend expects {product_id, quantity})
  update: async (productId, quantity) => {
    const res = await api.post("/cart/update", {
      product_id: productId,
      quantity,
    });
    return res.data;
  },

  // Remove cart item by product ID
  remove: async (productId) => {
    const res = await api.delete(`/cart/remove/${productId}`);
    return res.data;
  },

  // Clear all cart items (add this route in backend if needed)
  clear: async () => {
    const res = await api.delete("/cart/clear");
    return res.data;
  },
};

export const authAPI = {
  getProfile: async () => {
    const res = await api.get("/profile"); // backend /profile route
    return res.data;
  },
  updateProfile: async (payload) => {
    const res = await api.put("/profile", payload);
    // Backend returns { message, user }
    // Normalize to return the user object for callers like ProfilePage
    return res.data.user || res.data;
  },
};

export const orderAPI = {
  // Get all orders for logged-in user
  getUserOrders: async () => {
    const res = await api.get("/orders/my-orders"); // backend route
    return res.data; // should return array of orders with items
  },

  // Get single order details by order ID (optional)
  getOrderById: async (orderId) => {
    const res = await api.get(`/orders/${orderId}`);
    return res.data;
  },
};

// ---------------------------------------------
// CATEGORY API
// ---------------------------------------------
export const categoryAPI = {
  // Get single category details
  getCategory: async (slug) => {
    try {
      const res = await api.get(`/categories/${slug}`);
      return res.data;
    } catch (error) {
      console.error("Error fetching category:", error);
      throw error;
    }
  },

  // Get products of a specific category
  getCategoryProducts: async (slug) => {
    try {
      const res = await api.get(`/categories/${slug}/products`);
      return res.data;
    } catch (error) {
      console.error("Error fetching category products:", error);
      throw error;
    }
  },
};

export default api;
