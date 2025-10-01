<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import Cards from "../components/Cards.jsx";
import Navbar from "../components/Navbar.jsx";
import { useLocation } from "react-router-dom";

function Home() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  // ✅ Run once on location change
  useEffect(() => {
    if (location.state?.user) {
      setUser(location.state.user);

      // also save in localStorage so it persists on refresh
      localStorage.setItem("user", JSON.stringify(location.state.user));
    } else {
      // if no state, check localStorage (user already logged in before)
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    }
  }, [location.state]);

  return (
    <>
      {/* ✅ Pass user down to Navbar */}
      <Navbar user={user} />
=======
import React from "react";
import Cards from "../components/Cards.jsx";
import Upper from "../components/Navbar.jsx";
function Home() {
  return (
    <>
      <Upper />
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
      <Cards />
    </>
  );
}

export default Home;
