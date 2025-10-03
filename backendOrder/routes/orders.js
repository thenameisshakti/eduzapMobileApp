const { Router } = require("express");
const { createOrder, fetchAllOrder } = require("../controllers/orders");



const orderRoute = Router();

orderRoute.route('/').get(fetchAllOrder)
orderRoute.route('/').post(createOrder)

module.exports = orderRoute;
