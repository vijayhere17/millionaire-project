import React, { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "../context/CartContext";

// Inline SVG placeholder to avoid external DNS lookups
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="100%" height="100%" fill="%23e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23909ca8" font-family="Arial, Helvetica, sans-serif" font-size="24">Product</text></svg>'
  );

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [wallet, setWallet] = useState("");

  const subtotal = getCartTotal();
  const discount = Math.round(subtotal * 0.2);
  const total = subtotal - discount;

  const applyCoupon = () => {
    if (!coupon.trim()) {
      alert("Please enter a coupon code!");
      return;
    }
    setAppliedCoupon(coupon.trim());
    alert(`Coupon "${coupon.trim()}" applied!`);
    setCoupon("");
  };

  const handleCheckoutClick = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setShowCheckout(true);
  };

  const submitCheckout = () => {
    if (!wallet.trim()) {
      alert("Please enter your wallet address!");
      return;
    }
    // Here you proceed with the checkout logic
    alert(`Proceeding to payment with wallet: ${wallet}`);
    // window.location.href = "/checkout";
  };

  return (
    <div className="bg-gray-50 min-h-screen px-4 py-10 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">YOUR CART</h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
          <button
            onClick={() => (window.location.href = "/")}
            className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => {
              // Normalize image src to avoid protocol-relative or invalid hosts
              let imageSrc = item.img;
              if (!imageSrc) {
                imageSrc = PLACEHOLDER_IMAGE;
              } else if (imageSrc.startsWith("//")) {
                // protocol-relative, force https
                imageSrc = "https:" + imageSrc;
              } else if (!imageSrc.startsWith("http")) {
                // relative path, prefix with API base
                const base =
                  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
                imageSrc =
                  base + (imageSrc.startsWith("/") ? imageSrc : `/${imageSrc}`);
              }

              if (import.meta.env.DEV) {
                // eslint-disable-next-line no-console
                console.debug(
                  "Cart image src:",
                  imageSrc,
                  "original:",
                  item.img
                );
              }

              return (
                <div
                  key={item.id}
                  className="flex justify-between p-4 bg-white shadow rounded-lg"
                >
                  <div className="flex gap-4">
                    <img
                      src={imageSrc}
                      alt={item.name}
                      className="w-28 h-28 rounded-lg object-cover bg-gray-100"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = PLACEHOLDER_IMAGE;
                      }}
                    />

                    <div className="flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-gray-500 text-sm">
                          Size: {item.size}
                        </p>
                        <p className="text-gray-500 text-sm">
                          Color: {item.color}
                        </p>
                      </div>

                      <p className="font-bold text-lg">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <button onClick={() => removeFromCart(item.id)}>
                      <X
                        size={20}
                        className="text-red-500 hover:text-red-700"
                      />
                    </button>

                    <div className="flex items-center gap-3 border rounded-full px-3 py-1">
                      <button onClick={() => updateQuantity(item.id, "dec")}>
                        <Minus size={18} />
                      </button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQuantity(item.id, "inc")}>
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Order Summary or Checkout */}
          <div className="p-6 shadow rounded-lg bg-white">
            {showCheckout ? (
              <>
                <h3 className="font-semibold text-lg mb-2">Payment Details</h3>
                <label className="block mb-1 text-sm font-medium">
                  Enter Wallet Address
                </label>
                <input
                  type="text"
                  placeholder="Enter Wallet Address"
                  value={wallet}
                  onChange={(e) => setWallet(e.target.value)}
                  className="w-full border rounded-lg px-4 py-2 mb-6 bg-gray-100"
                />
                <button
                  onClick={submitCheckout}
                  className="w-full bg-black text-white py-3 rounded-full flex justify-center items-center gap-2 text-base font-semibold hover:bg-gray-900 transition-colors"
                >
                  Go to Checkout →
                </button>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-red-500">
                    <span>Discount (-20%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span className="text-green-600">Free Delivery</span>
                  </div>
                  <hr className="my-3" />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                {/* Coupon Apply Section */}
                <div className="mt-6">
                  <h2 className="text-lg font-medium mb-2">Apply Coupon</h2>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Enter coupon code"
                      className="flex-1 border border-gray-300 rounded-l-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    />
                    <button
                      onClick={applyCoupon}
                      className="bg-black text-white px-6 py-3 rounded-r-md hover:bg-gray-900 transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedCoupon && (
                    <p className="text-green-600 mt-2 text-sm">
                      Coupon <strong>{appliedCoupon}</strong> applied!
                    </p>
                  )}
                </div>
                {/* Checkout Button (triggers wallet entry) */}
                <button
                  onClick={handleCheckoutClick}
                  className="w-full mt-6 bg-black text-white py-3 rounded-full flex justify-center items-center gap-2 hover:bg-gray-900 transition-colors"
                >
                  Go to Checkout →
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
