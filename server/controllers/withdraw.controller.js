const User = require("../models/User");

const withdrawService = require("../services/withdraw.service");
const userWalletService = require("../services/userWallet.service");
const settingService = require("../services/setting.service");

const {
  startMongoSession,
  commitSession,
  abortSession,
} = require("../utils/mongoSession");

// ===============================================
// Create Withdraw
// ===============================================

const createWithdraw = async (req, res) => {
  const session = await startMongoSession();

  try {
    const { coins, method, walletAddress } = req.body || {};
    const userId = req.user._id;

    // ===========================================
    // Get Current Site Settings
    // ===========================================

    const settings = await settingService.getSettings();

    // ===========================================
    // Withdraw Enabled Check
    // ===========================================

    if (settings.withdrawEnabled === false) {
      throw new Error("Withdraw is currently disabled.");
    }

    // ===========================================
    // Validate Coins
    // ===========================================

    if (!Number.isInteger(coins) || coins <= 0) {
      throw new Error("Coins must be a positive whole number.");
    }

    // ===========================================
    // Dynamic Minimum Withdraw
    // ===========================================

    const minimumWithdraw = Number(settings.minimumWithdraw);

    if (
      !Number.isFinite(minimumWithdraw) ||
      minimumWithdraw <= 0
    ) {
      throw new Error("Withdraw settings are invalid.");
    }

    if (coins < minimumWithdraw) {
      throw new Error(
        `Minimum withdraw is ${minimumWithdraw} coins.`
      );
    }

    // ===========================================
    // Payment Details
    // ===========================================

    if (
      typeof method !== "string" ||
      !method.trim() ||
      typeof walletAddress !== "string" ||
      !walletAddress.trim()
    ) {
      throw new Error(
        "Payment method and wallet address are required."
      );
    }

    // ===========================================
    // Find User
    // ===========================================

    const user = await User.findById(userId).session(session);

    if (!user) {
      throw new Error("User not found.");
    }

    // ===========================================
    // Pending Withdraw Check
    // ===========================================

    const pending =
      await withdrawService.findPendingByUser(userId);

    if (pending) {
      throw new Error(
        "You already have a pending withdraw request."
      );
    }

    // ===========================================
    // Balance Check
    // ===========================================

    if (user.coinBalance < coins) {
      throw new Error("Insufficient balance.");
    }

    // ===========================================
    // Lock Coins
    // ===========================================

    await userWalletService.lockCoins(
      user._id,
      coins,
      session
    );

    // ===========================================
    // Convert Coins → USD
    // ===========================================

    const usd =
      userWalletService.coinsToUSD(coins);

    // ===========================================
    // Create Withdraw
    // ===========================================

    const withdraw =
      await withdrawService.createWithdraw(
        {
          user: user._id,
          coins,
          usd,
          method: method.trim(),
          walletAddress: walletAddress.trim(),
        },
        session
      );

    // ===========================================
    // Commit Transaction
    // ===========================================

    await commitSession(session);

    return res.status(201).json({
      success: true,
      message:
        "Withdraw request submitted successfully.",
      withdraw,
    });

  } catch (error) {

    await abortSession(session);

    console.error(
      "Withdraw Error:",
      error.message
    );

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Get Withdraw History
// ===============================================

const getHistory = async (req, res) => {
  try {
    const history =
      await withdrawService.getUserWithdraws(
        req.user._id
      );

    return res.status(200).json({
      success: true,
      total: history.length,
      history,
    });

  } catch (error) {

    console.error(
      "Withdraw History Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Failed to get withdraw history.",
    });
  }
};

// ===============================================
// Exports
// ===============================================

module.exports = {
  createWithdraw,
  getHistory,
};