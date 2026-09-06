// =====================================
// FREEINCOM CALLBACK LOG MODEL
// =====================================

const mongoose = require("mongoose");

const callbackLogSchema = new mongoose.Schema(
  {
    offerwall: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      index: true,
    },

    transactionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 200,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    coins: {
      type: Number,
      required: true,
      min: 1,
    },

    payoutUSD: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "success",
        "failed",
      ],
      default: "success",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model(
  "CallbackLog",
  callbackLogSchema
);