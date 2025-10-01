import Home from "./pages/Home.jsx";
import Create from "./pages/Create.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
<<<<<<< HEAD
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
=======
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be

function Appp() {
    

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
<<<<<<< HEAD
        <Route path="/login" element ={<Login/>}/>
        <Route path = "/signup" element={<Signup/>}/>
=======
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default Appp;
