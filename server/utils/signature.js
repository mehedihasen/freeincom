// ===============================================
// FREEINCOM SIGNATURE UTILITY
// Verify Offerwall Callback Signature
// ===============================================

const crypto = require("crypto");

// ===============================================
// Generate SHA256 Signature
// ===============================================

const generateSignature = (payload, secret) => {
  return crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
};

// ===============================================
// Verify Signature
// ===============================================

const verifySignature = (
  payload,
  receivedSignature,
  secret
) => {

  const expectedSignature =
    generateSignature(payload, secret);

  return expectedSignature === receivedSignature;

};

module.exports = {
  generateSignature,
  verifySignature,
};