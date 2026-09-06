// ===============================================
// FREEINCOM USER MODEL
// Production Ready User Schema
// ===============================================

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ---------------------------------
    // Basic Information
    // ---------------------------------
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      default: "",
    },

    // ---------------------------------
    // Account Role
    // ---------------------------------
    role: {
      type: String,
      enum: ["user", "admin", "super_admin"],
      default: "user",
    },

    // ---------------------------------
    // Account Status
    // ---------------------------------
    status: {
      type: String,
      enum: ["active", "blocked", "suspended"],
      default: "active",
    },

    // ---------------------------------
    // Wallet
    // ---------------------------------
    coinBalance: {
      type: Number,
      default: 0,
    },

    pendingCoins: {
      type: Number,
      default: 0,
    },

    lockedCoins: {
      type: Number,
      default: 0,
    },

    paidUSD: {
      type: Number,
      default: 0,
    },

    totalEarnedCoins: {
      type: Number,
      default: 0,
    },

    totalWithdrawUSD: {
      type: Number,
      default: 0,
    },

    // ---------------------------------
    // Referral
    // ---------------------------------
    referralCode: {
      type: String,
      unique: true,
      sparse: true,
    },

    referredBy: {
      type: String,
      default: null,
    },

    totalReferrals: {
      type: Number,
      default: 0,
    },

    // ---------------------------------
    // Account Security
    // ---------------------------------
    walletStatus: {
      type: String,
      enum: ["active", "hold"],
      default: "active",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    lastIP: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }

);





module.exports = mongoose.model("User", userSchema);