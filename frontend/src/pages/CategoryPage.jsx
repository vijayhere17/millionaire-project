import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const fallbackImg = "https://placehold.co/600x600?text=No+Image";

const CategoryPage = () => {
  const { slug } = useParams(); // category slug from URL
  const navigate = useNavigate();

  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, cartItems } = useCart(); // useCart context
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Fetch category and its products
  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/category-products/${slug}`);
        if (res.data.success) {
          setCategory(res.data.data.category);
          setProducts(res.data.data.products);
        } else {
          setCategory(null);
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching category products:", error);
        setCategory(null);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [slug]);

  // Handle clicking on a product card
  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`); // use product ID in URL
  };

  // Handle add to cart
  const handleAddToCart = (product) => {
    addToCart(product);
    // Optionally: you can trigger a toast or popup here
  };

  // Handle wishlist toggle
  const handleWishlistToggle = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-xl font-semibold">
        Loading Products...
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Category Title */}
      <h2 className="text-4xl font-bold mb-4 capitalize">
        {category?.name || "Category"}
      </h2>

      {products.length === 0 ? (
        <p className="text-gray-600 text-lg">
          No products found in this category.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={{
                ...product,
                discounted_price: product.discount_price || product.price,
                category: product.category_name || category?.name,
              }}
              fallbackImg={fallbackImg}
              inWishlist={isInWishlist(product.id)}
              onAddToCart={() => handleAddToCart(product)}
              onAddToWishlist={() => handleWishlistToggle(product)}
              onClick={() => handleProductClick(product)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
