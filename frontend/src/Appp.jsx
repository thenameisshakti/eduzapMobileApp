import Home from "./pages/Home.jsx";
import Create from "./pages/Create.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

function Appp() {
    

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/login" element ={<Login/>}/>
        <Route path = "/signup" element={<Signup/>}/>
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default Appp;
