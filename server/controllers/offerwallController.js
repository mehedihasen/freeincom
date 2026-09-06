
// ===============================================
// FREEINCOM OFFERWALL CONTROLLER
// ===============================================

const {
  processCallback,
} = require("../services/callbackProcessor.service");

// ===============================================
// Generic Offerwall Callback
// ===============================================

const callback = async (req, res) => {
  try {
    const {
      userId,
      callbackId,
      offerwall,
      offerId,
      coins,
      companyUSD,
    } = req.body;

    const transaction = await processCallback({
      userId,
      callbackId,
      offerwall,
      offerId,
      coins,
      companyUSD,
      callbackData: req.body,
      ipAddress: req.ip,
    });

    return res.status(200).json({
      success: true,
      message: "Callback processed successfully.",
      transaction,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  callback,
};

