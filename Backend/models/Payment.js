
const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
      unique: true, 
    },

    amount: {
      type: Number,
      required: true,
    },

    method: {
      type: String,
      enum: ["upi", "netbanking", "card", "wallet", "cash"],
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending", 
    },

    transactionId: {
      type: String, 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);