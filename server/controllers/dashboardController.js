// ======================================
// FREEINCOM DASHBOARD CONTROLLER
// ======================================

const User = require("../models/User");

// ======================================
// Get Dashboard
// ======================================

const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,

      dashboard: {
        id: user._id,

        name: user.name,

        email: user.email,

        country: user.country,

        role: user.role,

        status: user.status,

        coinBalance: user.coinBalance,

        lockedCoins: user.lockedCoins,

        paidUSD: user.paidUSD,

        referralCode: user.referralCode,

        isVerified: user.isVerified,

        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};