// ===============================================
// FREEINCOM WITHDRAW ROUTES
// ===============================================

const express = require("express");
const router = express.Router();

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  createWithdraw,
  getHistory,
} = require("../controllers/withdraw.controller");

// ===============================================
// Create Withdraw Request
// POST /api/withdraw/request
// ===============================================

router.post(
  "/request",
  protect,
  createWithdraw
);

// ===============================================
// User Withdraw History
// GET /api/withdraw/history
// ===============================================

router.get(
  "/history",
  protect,
  getHistory
);

module.exports = router;