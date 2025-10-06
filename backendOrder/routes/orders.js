const { Router } = require("express");
const {
  createOrder,
  fetchOrderById,
  getOrders,
} = require("../controllers/orders");

const orderRoute = Router();

orderRoute.route("/").get(getOrders);
orderRoute.route("/").post(createOrder);

module.exports = orderRoute;
