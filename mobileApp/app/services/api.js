import axios from "axios";
import { ORIGIN } from "@env";

const api = axios.create({
  baseURL: ORIGIN, 
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
