import React, { useEffect, useState } from "react";
import Cards from "../components/Cards.jsx";
import Navbar from "../components/Navbar.jsx";
import { useLocation } from "react-router-dom";

function Home() {
  


  return (
    <>
      {/* ✅ Pass user down to Navbar */}
      <Navbar  />
      <Cards />
      
    </>
  );
}

export default Home;
