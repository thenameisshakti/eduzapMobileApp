const { default: mongoose } = require('mongoose');
const Order = require('../models/orders.js')

// const fetchAllOrder = async (req, res) => {
//   try {
//     // fetch all orders from DB
//     const orders = await Order.find();

//     if (!orders || orders.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No orders found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       count: orders.length,
//       orders,
//     });
//   } catch (error) {
//     console.error("Error fetching orders:", error.message);
//     return res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };


const createOrder = async (req, res) => {
  try {
    // console.log("we are here")

    // req.body.id = req.user._id
    const { order_created_at, order_amount, orderItems, status } = req.body;

    // ✅ userId comes from JWT middleware (verifyjwt)

    // ✅ Validation
    if (
      !order_created_at ||
      !order_amount ||
      !orderItems ||
      orderItems.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All fields are required: userId (from token), order_created_at, order_amount, orderItems, status",
      });
    }

    // ✅ Create new order in DB
    const newOrder = await Order.create({
      userId: req.body.id,
      order_created_at,
      order_amount,
      orderItems,
      status,
    });
    // console.log(newOrder)

    // ✅ Response
    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error("Error in createOrder:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error is this true",
      error: error.message,
    });
  }
};


// ✅ GET /api/v1/orders
const getOrders = async (req, res) => {
  try {
    console.log("📩 Incoming Query:", req.query);

    const { search, status, startDate, endDate } = req.query;
    const query = {};

 if (search) {
      const regex = new RegExp(search, "i");

      // If it's a valid ObjectId → exact match
      if (mongoose.Types.ObjectId.isValid(search)) {
        query.$or = [
          { _id: new mongoose.Types.ObjectId(search) },
          {
            $expr: {
              $regexMatch: {
                input: { $toString: "$_id" },
                regex: search,
                options: "i",
              },
            },
          },
        ];
      } else {
        // Partial match on string fields
        query.$or = [
          {
            $expr: {
              $regexMatch: {
                input: { $toString: "$_id" },
                regex: search,
                options: "i",
              },
            },
          },
          { "orderItems.title": { $regex: regex } },
          { status: { $regex: regex } },
        ];
      }
    }
    console.log('here')



    // 📦 Filter by status
    if (status && status !== "All") query.status = status;

    // 📅 Filter by date range
    if (startDate && endDate) {
      query.order_created_at = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const orders = await Order.find(query).sort({ order_created_at: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: { orders },
    });
  } catch (err) {
    console.error("❌ Backend error:", err.message);
    res.status(500).json({
      success: false,
      message: "Server error fetching orders",
      error: err.message,
    });
  }
};


module.exports = {
  // fetchAllOrder,
  createOrder,
getOrders
};
