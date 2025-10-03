const express = require("express");
const axios = require("axios");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/AsyncHandler");
const verifyjwt = require('../middlewares/auth.js');
const { compareSync } = require("bcrypt");
const orderProxyrouter = express.Router();
const getEnv = require('../config.js')

// forward GET all orders
orderProxyrouter.get("/", asyncHandler(async (req, res) => {
  try {
    console.log("here")
    
    const api = getEnv("API_URL")
    console.log(api)

    const response = await axios.get(`${api}/api/v1/orders`);
    console.log(response.data);
    return res
    .status(200)
    .json(new ApiResponse (200,response.data,"order placed"));

    
  } catch (error) {
    res.status(500).json({ success: false, message: "Order service not reachable" });
  }
}))

// forward POST create order
orderProxyrouter.post("/", verifyjwt , asyncHandler (async (req, res) => {
  try {
    const id = req.user._id
    const response = await axios.post("http://localhost:6000/api/v1/orders", req.body);
    console.log(response.data)
    return res
    .status(200)
    .json(new ApiResponse (200,response.data,"order placed"));
  } catch (error) {
    res.status(500).json({ success: false, message: "Order service not reachable" });
  }
}))

// // forward GET single order
// orderProxyrouter.get("/:id", async (req, res) => {
//   try {
//     const response = await axios.get(`http://localhost:6000/api/v1/orders/${req.params.id}`);
//     res.json(response.data);
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Order service not reachable" });
//   }
// });

module.exports = orderProxyrouter
