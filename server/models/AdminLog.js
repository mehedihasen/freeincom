// ===============================================
// FREEINCOM ADMIN LOG MODEL
// ===============================================

const mongoose = require("mongoose");

const adminLogSchema = new mongoose.Schema({

  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },

  action: {
    type: String,
    required: true,
  },

  targetUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  },

  targetWithdraw: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Withdraw",
    default: null,
  },

  description: {
    type: String,
    default: "",
  },

  ip: {
    type: String,
    default: "",
  },

  userAgent: {
    type: String,
    default: "",
  },

}, {
  timestamps: true,
});

module.exports = mongoose.model(
  "AdminLog",
  adminLogSchema
);