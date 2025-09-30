import Home from "./pages/Home.jsx";
import Create from "./pages/Create.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function Appp() {
    

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default Appp;
