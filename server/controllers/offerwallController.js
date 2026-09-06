// =====================================
// FREEINCOM OFFERWALL CONTROLLER
// Production-ready callback validation
// =====================================

const mongoose = require("mongoose");

const {
  processCallback,
} = require("../services/callbackProcessor.service");

const callback = async (req, res) => {
  try {
    const {
      userId,
      callbackId,
      offerwall,
      offerId,
      coins,
      companyUSD,
    } = req.body || {};

    // ---------------------------
    // Basic validation
    // ---------------------------

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required.",
      });
    }

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid userId.",
      });
    }

    if (
      typeof callbackId !== "string" ||
      !callbackId.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "callbackId is required.",
      });
    }

    if (callbackId.trim().length > 200) {
      return res.status(400).json({
        success: false,
        message: "callbackId is too long.",
      });
    }

    if (
      typeof offerwall !== "string" ||
      !offerwall.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "offerwall is required.",
      });
    }

    if (
      typeof offerId !== "string" ||
      !offerId.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "offerId is required.",
      });
    }

    // ---------------------------
    // Coins validation
    // ---------------------------

    const numericCoins = Number(coins);

    if (
      !Number.isFinite(numericCoins) ||
      numericCoins <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "coins must be a positive number.",
      });
    }

    // FreeIncom uses coins as whole units.
    if (!Number.isInteger(numericCoins)) {
      return res.status(400).json({
        success: false,
        message: "coins must be a whole number.",
      });
    }

    // ---------------------------
    // Company USD validation
    // ---------------------------

    const numericCompanyUSD = Number(companyUSD);

    if (
      !Number.isFinite(numericCompanyUSD) ||
      numericCompanyUSD <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "companyUSD must be a positive number.",
      });
    }

    // ---------------------------
    // Process callback
    // ---------------------------

    const transaction = await processCallback({
      userId,
      callbackId: callbackId.trim(),
      offerwall: offerwall.trim(),
      offerId: offerId.trim(),
      coins: numericCoins,
      companyUSD: numericCompanyUSD,
      callbackData: req.body,
      ipAddress: req.ip,
    });

    return res.status(200).json({
      success: true,
      message: "Callback processed successfully.",
      transaction,
    });

  } catch (error) {
    console.error("Offerwall Callback Error:", error);

    // Duplicate callback
    if (error.code === "CALLBACK_DUPLICATE") {
      return res.status(409).json({
        success: false,
        message: "Duplicate callback.",
      });
    }

    // User not found
    if (error.code === "USER_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Validation error
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid callback data.",
      });
    }

    // Unexpected server error
    return res.status(500).json({
      success: false,
      message: "Failed to process callback.",
    });
  }
};

module.exports = {
  callback,
};