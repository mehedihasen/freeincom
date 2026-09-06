// =====================================
// FREEINCOM CALLBACK PROCESSOR
// Production-ready atomic callback flow
// =====================================

const CallbackLog = require("../models/CallbackLog");
const User = require("../models/User");

const transactionService = require("./transaction.service");
const companyWalletService = require("./companyWallet.service");
const userWalletService = require("./userWallet.service");

const {
  startMongoSession,
  commitSession,
  abortSession,
} = require("../utils/mongoSession");

// -------------------------------------
// Process Offerwall Callback
// -------------------------------------

const processCallback = async ({
  userId,
  callbackId,
  offerwall,
  offerId,
  coins,
  companyUSD,
  callbackData,
  ipAddress,
}) => {
  const session = await startMongoSession();

  try {
    // =================================
    // 1. Duplicate Check
    // =================================

    const duplicate =
      await transactionService.findByCallbackId(
        callbackId,
        session
      );

    if (duplicate) {
      const error = new Error("Duplicate callback.");
      error.code = "CALLBACK_DUPLICATE";
      throw error;
    }

    // =================================
    // 2. Find User
    // =================================

    const user = await User.findById(userId)
      .session(session);

    if (!user) {
      const error = new Error("User not found.");
      error.code = "USER_NOT_FOUND";
      throw error;
    }

    // =================================
    // 3. Create Transaction
    // =================================

    let transaction;

    try {
      transaction =
        await transactionService.createTransaction(
          {
            user: user._id,
            offerwall,
            offerId,
            callbackId,
            coins,
            companyUSD,
            callbackData,
            ipAddress,
            status: "completed",
          },
          session
        );

    } catch (error) {
      // MongoDB unique index race protection
      if (error.code === 11000) {
        const duplicateError = new Error(
          "Duplicate callback."
        );

        duplicateError.code =
          "CALLBACK_DUPLICATE";

        throw duplicateError;
      }

      throw error;
    }

    // =================================
    // 4. Add Company Wallet Coins/USD
    // =================================

    await companyWalletService.addCoins(
      coins,
      companyUSD,
      session
    );

    // =================================
    // 5. Update Company User Coins
    // =================================

    await companyWalletService.giveUserCoins(
      coins,
      session
    );

    // =================================
    // 6. Add Coins To User Wallet
    // =================================

    await userWalletService.addCoins(
      user._id,
      coins,
      session
    );

    // =================================
    // 7. Create Callback Log
    // =================================

    await CallbackLog.create(
      [
        {
          offerwall,
          transactionId: callbackId,
          userId: user._id,
          coins,
          payoutUSD: companyUSD,
          status: "success",
        },
      ],
      {
        session,
      }
    );

    // =================================
    // 8. Commit Everything
    // =================================

    await commitSession(session);

    return transaction;

  } catch (error) {
    // ---------------------------------
    // Rollback everything
    // ---------------------------------

    try {
      await abortSession(session);
    } catch (abortError) {
      console.error(
        "Callback transaction abort error:",
        abortError
      );
    }

    throw error;
  }
};

module.exports = {
  processCallback,
};