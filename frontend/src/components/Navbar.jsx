import { useNavigate } from "react-router-dom";
import { PlusCircle, Home, LogIn, UserPlus, LogOut } from "lucide-react";
import { useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, dispatch } = useContext(AuthContext);

  // ✅ Logout (hit API + clear context)
  const handleLogout = async () => {
    try {
      console.log(user)
      await axios.post("/api/v1/users/logout", {}, { withCredentials: true }); 
      dispatch({ type: "LOGOUT" }); 
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full shadow-md">
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 px-6 py-4 flex justify-between items-center">
        
        {/* Left: Logo / Home */}
        <div
          onClick={() => navigate("/")}
          className="text-white text-2xl font-bold cursor-pointer flex items-center gap-2"
        >
          <Home size={24} />
          <span>Welcome</span>
        </div>

        {/* Right: Buttons */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* Create button (only if logged in) */}
              <button
                onClick={() => navigate("/create")}
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition"
              >
                <PlusCircle size={18} />
                Create
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition"
              >
                <LogIn size={18} />
                Login
              </button>

              {/* Sign Up */}
              <button
                onClick={() => navigate("/signup")}
                className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition"
              >
                <UserPlus size={18} />
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
