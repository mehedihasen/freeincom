// ===============================================
// FREEINCOM SITE SETTING ROUTES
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

const {

  getSettings,

  updateSettings,

  toggleMaintenance,

  toggleRegistration,

  toggleWithdraw,

  toggleOfferwall,

} = require("../controllers/setting.controller");

// ===============================================
// Get Settings
// ===============================================

router.get(
  "/settings",
  protect,
  adminOnly,
  getSettings
);

// ===============================================
// Update Settings
// ===============================================

router.patch(
  "/settings",
  protect,
  adminOnly,
  updateSettings
);

// ===============================================
// Maintenance Mode
// ===============================================

router.patch(
  "/settings/maintenance",
  protect,
  adminOnly,
  toggleMaintenance
);

// ===============================================
// Registration
// ===============================================

router.patch(
  "/settings/registration",
  protect,
  adminOnly,
  toggleRegistration
);

// ===============================================
// Withdraw
// ===============================================

router.patch(
  "/settings/withdraw",
  protect,
  adminOnly,
  toggleWithdraw
);

// ===============================================
// Offerwall
// ===============================================

router.patch(
  "/settings/offerwall",
  protect,
  adminOnly,
  toggleOfferwall
);

module.exports = router;