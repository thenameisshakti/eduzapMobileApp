import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext.jsx";
import './App.jsx'
import Home from "./pages/Home.jsx";
import Create from "./pages/Create.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

function Appp() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Protect Create */}
        <Route
          path="/create"
          element={user ? <Create /> : <Navigate to="/login" replace />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Appp;
