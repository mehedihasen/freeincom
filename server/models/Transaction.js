
// ===============================================
// FREEINCOM TRANSACTION MODEL
// Production Ready
// ===============================================

const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    // User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Offerwall Company
    offerwall: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    // Company Offer ID
    offerId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    // Callback ID (Duplicate Protection)
    callbackId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // Coins Earned
    coins: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    // Company Revenue (USD)
    companyUSD: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    // Transaction Status
    status: {
      type: String,
      enum: [
        "pending",
        "completed",
        "rejected",
      ],
      default: "pending",
      index: true,
    },

    // Duplicate Callback Flag
    isDuplicate: {
      type: Boolean,
      default: false,
      index: true,
    },

    // User IP
    ipAddress: {
      type: String,
      default: "",
    },

    // Raw Callback Data
    callbackData: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// ===============================================
// Indexes
// ===============================================

// User transactions sorted by newest first
transactionSchema.index({
  user: 1,
  createdAt: -1,
});

// Offerwall + Offer ID lookup
transactionSchema.index({
  offerwall: 1,
  offerId: 1,
});

// ===============================================
// Export Model
// ===============================================

module.exports = mongoose.model(
  "Transaction",
  transactionSchema
);