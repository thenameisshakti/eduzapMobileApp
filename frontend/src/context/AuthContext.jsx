// src/context/AuthContext.jsx
import { createContext, useReducer, useEffect } from "react";

// 🔹 Initial state
const INITIAL_STATE = {
  user: JSON.parse(localStorage.getItem("user")) || null,
};

// 🔹 Create Context
export const AuthContext = createContext(INITIAL_STATE);

// 🔹 Reducer
const AuthReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { user: action.payload };
    case "LOGOUT":
      return { user: null };
    default:
      return state;
  }
};

// 🔹 Provider
export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, INITIAL_STATE);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(state.user));
  }, [state.user]);

  return (
    <AuthContext.Provider value={{ user: state.user, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
