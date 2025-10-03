import React from "react";
import ReactDOM from "react-dom/client";
import Appp from "./Appp.jsx";
import { AuthContextProvider } from "./context/AuthContext.jsx";
import './index.css'

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthContextProvider>

      <Appp />
    </AuthContextProvider>
 
  </React.StrictMode>
);
