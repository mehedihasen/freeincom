// ===============================================
// FREEINCOM ADMIN DASHBOARD CONTROLLER
// ===============================================

const User = require("../models/User");
const Withdraw = require("../models/Withdraw");
const CompanyWallet = require("../models/CompanyWallet");

const getDashboard = async (req, res) => {

  try {

    const totalUsers =
      await User.countDocuments({
        role: "user",
      });

    const activeUsers =
      await User.countDocuments({
        role: "user",
        status: "active",
      });

    const pendingWithdraws =
      await Withdraw.countDocuments({
        status: "pending",
      });

    const approvedWithdraws =
      await Withdraw.countDocuments({
        status: "approved",
      });

    const paidWithdraws =
      await Withdraw.countDocuments({
        status: "paid",
      });

    const company =
      await CompanyWallet.findOne();

    return res.json({

      success: true,

      dashboard: {

        users: {
          total: totalUsers,
          active: activeUsers,
        },

        withdraws: {
          pending: pendingWithdraws,
          approved: approvedWithdraws,
          paid: paidWithdraws,
        },

        company: {

          totalCoins: company.totalCoins,

          totalUserCoins: company.totalUserCoins,

          totalRevenueUSD: company.totalUSD,

          totalPaidUSD: company.totalPaidUSD,

          totalProfitUSD: company.totalProfitUSD,

          totalTransactions: company.totalTransactions,

        },

      },

    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};

module.exports = {
  getDashboard,
};