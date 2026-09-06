
// ======================================
// FREEINCOM WALLET CONTROLLER
// ======================================

const User = require("../models/User");

// ======================================
// Get Wallet Information
// ======================================

const getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const wallet = {
      coinBalance: user.coinBalance,
      pendingCoins: user.pendingCoins,
      lockedCoins: user.lockedCoins,
      paidUSD: user.paidUSD,

      totalEarnedCoins: user.totalEarnedCoins,
      totalWithdrawUSD: user.totalWithdrawUSD,

      estimatedUSD: Number((user.coinBalance / 1000).toFixed(2)),
    };

    res.status(200).json({
      success: true,
      wallet,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getWallet,
};

