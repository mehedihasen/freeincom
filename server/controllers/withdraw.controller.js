// ===============================================
// FREEINCOM WITHDRAW CONTROLLER
// Production Ready
// ===============================================

const User = require("../models/User");

const withdrawService = require("../services/withdraw.service");
const userWalletService = require("../services/userWallet.service");

const {
  startMongoSession,
  commitSession,
  abortSession,
} = require("../utils/mongoSession");

// ===============================================
// Create Withdraw Request
// ===============================================

const createWithdraw = async (req, res) => {

  const session = await startMongoSession();

  try {

    const {
      coins,
      method,
      walletAddress,
    } = req.body;

    const userId = req.user._id;

    // ===========================================
    // Validation
    // Minimum Withdraw = 250 Coins
    // ===========================================

    if (
      !Number.isInteger(coins) ||
      coins < 250
    ) {
      throw new Error(
        "Minimum withdraw is 250 coins."
      );
    }

    // ===========================================
    // Payment Validation
    // ===========================================

    if (!method || !walletAddress) {
      throw new Error(
        "Payment method and wallet address are required."
      );
    }

    // ===========================================
    // Find User
    // ===========================================

    const user = await User.findById(userId)
      .session(session);

    if (!user) {
      throw new Error("User not found.");
    }

    // ===========================================
    // DEBUG LOG
    // ===========================================

    console.log(
      "================================="
    );

    console.log(
      "Withdraw User ID:",
      user._id.toString()
    );

    console.log(
      "Withdraw Email:",
      user.email
    );

    console.log(
      "Withdraw Balance:",
      user.coinBalance
    );

    console.log(
      "Requested Coins:",
      coins
    );

    console.log(
      "================================="
    );

    // ===========================================
    // Pending Check
    // ===========================================

    const pending =
      await withdrawService.findPendingByUser(
        userId
      );

    if (pending) {
      throw new Error(
        "You already have a pending withdraw request."
      );
    }

    // ===========================================
    // Balance Check
    // ===========================================

    if (user.coinBalance < coins) {
      throw new Error(
        "Insufficient balance."
      );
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
    // Convert Coins To USD
    // ===========================================

    const usd =
      userWalletService.coinsToUSD(
        coins
      );

    // ===========================================
    // Create Withdraw
    // ===========================================

    const withdraw =
      await withdrawService.createWithdraw(
        {
          user: user._id,
          coins,
          usd,
          method,
          walletAddress,
        },
        session
      );

    // ===========================================
    // Commit Transaction
    // ===========================================

    await commitSession(session);

    // ===========================================
    // Success Response
    // ===========================================

    return res.status(201).json({

      success: true,

      message:
        "Withdraw request submitted successfully.",

      withdraw,

    });

  } catch (error) {

    // ===========================================
    // Rollback Transaction
    // ===========================================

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
// Withdraw History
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

      message: error.message,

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