import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, Home } from "lucide-react";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // validate form
  const validateForm = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = "Username is required";
    if (!form.password.trim()) newErrors.password = "Password is required";
    return newErrors;
  };

  // submit login form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      // 🔹 API call to your backend login
      const { data } = await axios.post(
        "/api/v1/users/login", // ✅ adjust if your backend uses different route
        form,
        { withCredentials: true } // include cookies (access + refresh tokens)
      );

      // Save logged-in user (without password) in localStorage
      localStorage.setItem("user", JSON.stringify(data.data));

      // Redirect to home page
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      if (error.response?.data?.message) {
        alert("Login failed ❌: " + error.response.data.message);
      } else {
        alert("Something went wrong!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col items-center p-6">
      {/* Top bar */}
      <div className="w-full flex justify-end max-w-2xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow transition-colors"
        >
          <Home size={18} /> Home
        </button>
      </div>

      {/* Login card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md mt-10 p-8 bg-white rounded-2xl shadow-xl"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username */}
          <div className="relative">
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className={`peer w-full border-b-2 ${
                errors.username
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-blue-600"
              } outline-none p-3 bg-transparent text-gray-800 placeholder-transparent`}
              placeholder="Username"
            />
            <label className="absolute left-3 top-2 text-gray-500 text-sm peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">
              Username
            </label>
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className={`peer w-full border-b-2 ${
                errors.password
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-blue-600"
              } outline-none p-3 bg-transparent text-gray-800 placeholder-transparent`}
              placeholder="Password"
            />
            <label className="absolute left-3 top-2 text-gray-500 text-sm peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">
              Password
            </label>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Submit */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all"
          >
            {loading ? "Logging In..." : "Login"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default Login;
