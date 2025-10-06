const { Router } = require("express");
const {
  createOrder,
//   fetchAllOrder,
  fetchOrderById,
  getOrders
} = require("../controllers/orders");

const orderRoute = Router();

// orderRoute.route('/').get(fetchAllOrder)
orderRoute.route('/').get(getOrders)
orderRoute.route("/").post(createOrder);
// orderRoute.route("/:id").get(fetchOrderById);


module.exports = orderRoute;
