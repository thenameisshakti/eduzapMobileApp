import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { PlusCircle, Home } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-50 w-full shadow-md">
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 px-6 py-4 flex justify-between items-center">
        {/* Left: Logo / Welcome */}
        <div
          onClick={() => navigate("/")}
          className="text-white text-2xl font-bold cursor-pointer flex items-center gap-2"
        >
          <Home size={24} />
          <span>Welcome</span>
        </div>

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
        </div>
      </div>
    </div>
  );
}

export default Navbar;
