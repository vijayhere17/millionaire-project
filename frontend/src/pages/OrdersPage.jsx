import React, { useEffect, useState } from "react";
import { authAPI, orderAPI } from "../services/api";

// Example images for orders (replace with real product images)
import imgPlaceholder from "../assets/img1.jpg";

export default function OrdersPage() {
  const [userName, setUserName] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch user profile
    authAPI
      .getProfile()
      .then((res) => setUserName(res.name))
      .catch((err) => console.log(err));

    // Fetch user's orders
    orderAPI
      .getUserOrders()
      .then((res) => setOrders(res)) // Expecting array of orders
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-medium">
        Loading your orders...
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen px-2 md:px-10 py-8">
      {/* Profile Header */}
      <div className="flex items-center gap-2 md:gap-6 mb-6 md:mb-8">
        <div>
          <div className="text-gray-400 text-sm font-normal">Good Morning</div>
          <div className="text-[2rem] sm:text-2xl lg:text-3xl font-semibold -mt-2 mb-2">
            {userName || "User"}
          </div>
        </div>
      </div>

      {/* Orders Section */}
      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <h2 className="text-3xl font-semibold">You have no orders yet</h2>
          <p className="mt-2 text-gray-500">
            Start shopping to see your orders here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-5 md:gap-8">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-2xl shadow py-8 px-5 md:px-10"
            >
              {/* Order Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                <div>
                  <div className="text-sm text-gray-500 font-medium mb-1">
                    Order ID
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold">{order.order_id}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="bg-gray-100 text-gray-600 text-xs rounded-full px-3 py-1">
                      📍 {order.address || "No address provided"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full font-semibold">
                    Estimated Arrival: {order.estimated_arrival || "TBD"}
                  </span>
                  <span
                    className={`px-5 py-1 text-sm rounded-full font-medium flex items-center gap-2 ${
                      order.status === "on_delivery"
                        ? "bg-red-200 text-red-600"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {order.status === "on_delivery" ? (
                      <span className="w-2 h-2 bg-red-600 rounded-full inline-block"></span>
                    ) : null}
                    {order.status.replace("_", " ")}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="divide-y divide-gray-100">
                {order.items && order.items.length > 0 ? (
                  order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 items-center py-4"
                    >
                      <img
                        src={item.product_image || imgPlaceholder}
                        alt={item.product_name || "Product"}
                        className="w-24 h-24 object-contain rounded-xl bg-gray-50 flex-shrink-0"
                      />
                      <div className="pl-2">
                        <div className="font-bold text-lg">
                          {item.product_name || "Product Name"}
                        </div>
                        <div className="text-gray-800 font-bold text-base">
                          Rs. {item.price}{" "}
                          <span className="text-gray-500 font-normal text-sm ml-1">
                            x{item.quantity}
                          </span>
                        </div>
                        <div className="text-gray-500 text-sm">
                          {item.size || ""}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    No items in this order yet.
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
