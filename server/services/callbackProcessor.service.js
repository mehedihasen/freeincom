// ===============================================
// FREEINCOM CALLBACK PROCESSOR SERVICE
// Production Version (Atomic Transaction)
// ===============================================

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

// ===============================================
// Process Offerwall Callback
// ===============================================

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

    // -----------------------------------
    // Duplicate Check
    // -----------------------------------

    const duplicate =
      await transactionService.findByCallbackId(callbackId);

    if (duplicate) {
      throw new Error("Duplicate callback.");
    }

    // -----------------------------------
    // Find User
    // -----------------------------------

    console.log("=================================");
console.log("Received userId:", userId);

const user = await User.findById(userId);

console.log("User Found:", user);
console.log("=================================");

if (!user) {
  throw new Error("User not found.");
}


    

    // -----------------------------------
    // Create Transaction
    // -----------------------------------

    const transaction =
      await transactionService.createTransaction({

        user: user._id,

        offerwall,

        offerId,

        callbackId,

        coins,

        companyUSD,

        callbackData,

        ipAddress,

        status: "completed",

      }, session);

    // -----------------------------------
    // Company Wallet
    // -----------------------------------

    await companyWalletService.addCoins(
      coins,
      companyUSD,
      session
    );

    await companyWalletService.giveUserCoins(
      coins,
      session
    );

    // -----------------------------------
    // User Wallet
    // -----------------------------------

    await userWalletService.addCoins(
      user._id,
      coins,
      session
    );

    // -----------------------------------
    // Callback Log
    // -----------------------------------

    await CallbackLog.create([{

      offerwall,

      transactionId: callbackId,

      userId: user._id,

      coins,

      payoutUSD: companyUSD,

      status: "success",

    }], {
      session,
    });

    // -----------------------------------
    // Commit
    // -----------------------------------

    await commitSession(session);

    return transaction;

  } catch (error) {

    await abortSession(session);

    throw error;

  }

};

module.exports = {
  processCallback,
};