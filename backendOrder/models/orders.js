const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"User", 
    },
    order_created_at: {
      type: Date,
      required: true,
      default: Date.now,
    },
    order_amount: {
      type: Number,
      required: true,
      min: 0,
    },
    orderItems: [
      {
        title: {
          type: String,
          required: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ["Fulfilled", 'Pickup Awaited', "Delivered", "Cancelled"],
      default: "fullfilled",
    },
  },
  {timestamps: true}
);

const Order = mongoose.model("Order", orderSchema);
module.exports = Order
