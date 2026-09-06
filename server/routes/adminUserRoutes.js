// ===============================================
// FREEINCOM ADMIN USER ROUTES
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
  getAllUsers,
  getUserById,
  blockUser,
  unblockUser,
  deleteUser,
  addCoins,
  removeCoins,
  changeRole,
} = require("../controllers/adminUser.controller");

// ===============================================
// Get All Users
// ===============================================

router.get(
  "/users",
  protect,
  adminOnly,
  getAllUsers
);

// ===============================================
// Get Single User
// ===============================================

router.get(
  "/users/:id",
  protect,
  adminOnly,
  getUserById
);

// ===============================================
// Block User
// ===============================================

router.patch(
  "/users/:id/block",
  protect,
  adminOnly,
  blockUser
);

// ===============================================
// Unblock User
// ===============================================

router.patch(
  "/users/:id/unblock",
  protect,
  adminOnly,
  unblockUser
);

// ===============================================
// Delete User
// ===============================================

router.delete(
  "/users/:id",
  protect,
  adminOnly,
  deleteUser
);

// ===============================================
// Add Coins
// ===============================================

router.patch(
  "/users/:id/add-coins",
  protect,
  adminOnly,
  addCoins
);

// ===============================================
// Remove Coins
// ===============================================

router.patch(
  "/users/:id/remove-coins",
  protect,
  adminOnly,
  removeCoins
);

module.exports = router;


// ===============================================
// Change User Role
// ===============================================

router.patch(
  "/users/:id/role",
  protect,
  adminOnly,
  changeRole
);