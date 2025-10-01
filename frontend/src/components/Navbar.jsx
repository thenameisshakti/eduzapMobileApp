import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
<<<<<<< HEAD
import { PlusCircle, Home, LogIn, UserPlus, LogOut } from "lucide-react"; 
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // 🔹 Check if user is saved in localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 🔹 Logout clears user
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };
=======
import { PlusCircle, Home } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be

  return (
    <div className="sticky top-0 z-50 w-full shadow-md">
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 px-6 py-4 flex justify-between items-center">
<<<<<<< HEAD
        {/* Logo */}
=======
        {/* Left: Logo / Welcome */}
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
        <div
          onClick={() => navigate("/")}
          className="text-white text-2xl font-bold cursor-pointer flex items-center gap-2"
        >
          <Home size={24} />
          <span>Welcome</span>
        </div>

<<<<<<< HEAD
        {/* Right side buttons */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* Create button only for logged-in users */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/create")}
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow"
              >
                <PlusCircle size={18} />
                Create
              </motion.button>

              {/* Logout */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow"
              >
                <LogOut size={18} />
                Logout
              </motion.button>
            </>
          ) : (
            <>
              {/* Login */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow"
              >
                <LogIn size={18} />
                Login
              </motion.button>

              {/* Sign Up */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/signup")}
                className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-semibold px-4 py-2 rounded-lg shadow"
              >
                <UserPlus size={18} />
                Sign Up
              </motion.button>
            </>
          )}
=======
        {/* Right: Buttons */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/create")}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow"
          >
            <PlusCircle size={18} />
            Create
          </motion.button>
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
        </div>
      </div>
    </div>
  );
}

export default Navbar;
