
// ======================================
// FREEINCOM WALLET ROUTES
// ======================================

const express = require("express");
const router = express.Router();

const {
  getWallet,
} = require("../controllers/walletController");

const {
  protect,
} = require("../middleware/authMiddleware");

// ======================================
// Wallet Routes
// ======================================

// Get Wallet Information
router.get("/", protect, getWallet);

module.exports = router;

