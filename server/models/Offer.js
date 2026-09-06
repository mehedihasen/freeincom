
// ===============================================
// FREEINCOM OFFER MODEL
// Offerwall Offer Database
// ===============================================

const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema(
  {
    // Offerwall Name
    offerwall: {
      type: String,
      required: true,
      index: true,
    },

    // Company Offer ID
    offerId: {
      type: String,
      required: true,
      unique: true,
    },

    // Offer Title
    title: {
      type: String,
      required: true,
    },

    // User Reward
    rewardCoins: {
      type: Number,
      default: 0,
    },

    // Company Revenue
    payoutUSD: {
      type: Number,
      default: 0,
    },

    // Country
    countries: {
      type: [String],
      default: [],
    },

    // Device
    devices: {
      type: [String],
      default: [],
    },

    // Category
    category: {
      type: String,
      default: "Offer",
    },

    // Active
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Offer", offerSchema);

