import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();
  const cart = useCart();

  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Show message like: "Please login to continue"
  useEffect(() => {
    if (location.state?.message) {
      setMessage({ type: "error", text: location.state.message });
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await api.post("/login", form);
      // Use AuthContext to set login state so other contexts (cart) update
      auth.login(res.data.token, res.data.user);

      // If CartContext exposes a merge helper, call it to sync guest cart immediately
      if (cart && cart.mergeLocalCartToServer) {
        await cart.mergeLocalCartToServer();
      }

      setMessage({ type: "success", text: "Login successful! Redirecting..." });

      setTimeout(() => {
        navigate("/");
      }, 1200);

    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Invalid email or password",
      });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-black">Millionaire Vault</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back! Please login to continue.</p>
        </div>

        {/* Error / Success Message */}
        {message.text && (
          <div
            className={`p-3 rounded-lg text-sm mb-4 text-center ${
              message.type === "error"
                ? "bg-red-100 text-red-700 border border-red-300"
                : "bg-green-100 text-green-700 border border-green-300"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
          </div>

          {/* Password Field with Eye Icon */}
          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            
            <div className="relative">
              <input
                name="password"
                type={showPass ? "text" : "password"}
                required
                placeholder="Enter password"
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none"
              />

              <span
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-3.5 cursor-pointer text-gray-600 text-xl"
              >
                {showPass ? <IoEyeOffOutline /> : <IoEyeOutline />}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg text-sm font-semibold hover:bg-gray-900 transition disabled:bg-gray-500"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          New to our platform?{" "}
          <Link to="/signup" className="text-black font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
