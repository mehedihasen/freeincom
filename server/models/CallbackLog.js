
// ===============================================
// FREEINCOM CALLBACK LOG MODEL
// Prevent Duplicate Offerwall Callbacks
// ===============================================

const mongoose = require("mongoose");

const callbackLogSchema = new mongoose.Schema(
  {
    // Offerwall Name
    offerwall: {
      type: String,
      required: true,
      index: true,
    },

    // Unique Callback / Transaction ID
    transactionId: {
      type: String,
      required: true,
      unique: true,
    },

    // User ID
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Coins Awarded
    coins: {
      type: Number,
      default: 0,
    },

    // Company Revenue
    payoutUSD: {
      type: Number,
      default: 0,
    },

    // Callback Status
    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "success",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CallbackLog", callbackLogSchema);

