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

    // Validation
    if (
      !Number.isInteger(coins) ||
      coins < 1000
    ) {
      throw new Error(
        "Minimum withdraw is 1000 coins."
      );
    }

    if (!method || !walletAddress) {
      throw new Error(
        "Payment method and wallet address are required."
      );
    }

    // Find User
    const user = await User.findById(userId)
      .session(session);

    if (!user) {
      throw new Error("User not found.");
    }

    // Pending Check
    const pending =
      await withdrawService.findPendingByUser(
        userId
      );

    if (pending) {
      throw new Error(
        "You already have a pending withdraw request."
      );
    }

    // Balance Check
    if (user.coinBalance < coins) {
      throw new Error(
        "Insufficient balance."
      );
    }

    // Lock Coins
    await userWalletService.lockCoins(
      user._id,
      coins,
      session
    );

    // Convert Coins
    const usd =
      userWalletService.coinsToUSD(
        coins
      );

    // Create Withdraw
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

    await commitSession(session);

    return res.status(201).json({

      success: true,

      message:
        "Withdraw request submitted successfully.",

      withdraw,

    });

  } catch (error) {

    await abortSession(session);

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