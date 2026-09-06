// ===============================================
// FREEINCOM ADMIN WITHDRAW ROUTES
// Production Ready
// ===============================================

const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  adminOnly,
} = require("../middleware/adminMiddleware");

const validateObjectId = require("../middleware/validateObjectId");

const {
  getPendingWithdraws,
  approveWithdraw,
  payWithdraw,
  rejectWithdraw,
} = require("../controllers/adminWithdraw.controller");

// ===============================================
// Pending Withdraw List
// GET /api/admin/withdraws
// ===============================================

router.get(
  "/withdraws",
  protect,
  adminOnly,
  getPendingWithdraws
);

// ===============================================
// Approve Withdraw
// PATCH /api/admin/withdraws/:id/approve
// ===============================================

router.patch(
  "/withdraws/:id/approve",
  protect,
  adminOnly,
  validateObjectId,
  approveWithdraw
);

// ===============================================
// Pay Withdraw
// PATCH /api/admin/withdraws/:id/pay
// ===============================================

router.patch(
  "/withdraws/:id/pay",
  protect,
  adminOnly,
  validateObjectId,
  payWithdraw
);

// ===============================================
// Reject Withdraw
// PATCH /api/admin/withdraws/:id/reject
// ===============================================

router.patch(
  "/withdraws/:id/reject",
  protect,
  adminOnly,
  validateObjectId,
  rejectWithdraw
);

// ===============================================
// Export
// ===============================================

module.exports = router;