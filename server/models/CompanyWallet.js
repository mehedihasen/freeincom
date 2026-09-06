
// ===============================================
// FREEINCOM COMPANY WALLET MODEL
// Master Company Financial Wallet
// ===============================================

const mongoose = require("mongoose");

const companyWalletSchema = new mongoose.Schema(
  {
    // Total Company Coins
    totalCoins: {
      type: Number,
      default: 0,
    },

    // Total Company USD Earned
    totalUSD: {
      type: Number,
      default: 0,
    },

    // Total Coins Given To Users
    totalUserCoins: {
      type: Number,
      default: 0,
    },

    // Total USD Paid To Users
    totalPaidUSD: {
      type: Number,
      default: 0,
    },

    // Company Profit
    totalProfitUSD: {
      type: Number,
      default: 0,
    },

    // Total Transactions
    totalTransactions: {
      type: Number,
      default: 0,
    },

    // Active Status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "CompanyWallet",
  companyWalletSchema
);

