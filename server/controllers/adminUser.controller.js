const mongoose = require("mongoose");
const User = require("../models/User");
const userWalletService = require("../services/userWallet.service");

// ===============================================
// Validate User ID
// ===============================================

const validateUserId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({
      success: false,
      message: "Invalid user ID.",
    });

    return false;
  }

  return true;
};

// ===============================================
// Get All Users
// ===============================================

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return res.json({
      success: true,
      total: users.length,
      users,
    });
  } catch (error) {
    console.error("Get All Users Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get users.",
    });
  }
};

// ===============================================
// Get User By ID
// ===============================================

const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!validateUserId(userId, res)) {
      return;
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get User By ID Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get user.",
    });
  }
};

// ===============================================
// Block User
// ===============================================

const blockUser = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!validateUserId(userId, res)) {
      return;
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { status: "blocked" },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.json({
      success: true,
      message: "User blocked successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Block User Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to block user.",
    });
  }
};

// ===============================================
// Unblock User
// ===============================================

const unblockUser = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!validateUserId(userId, res)) {
      return;
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { status: "active" },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.json({
      success: true,
      message: "User unblocked successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Unblock User Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to unblock user.",
    });
  }
};

// ===============================================
// Delete User
// ===============================================

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!validateUserId(userId, res)) {
      return;
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    await user.deleteOne();

    return res.json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.error("Delete User Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete user.",
    });
  }
};

// ===============================================
// Add Coins
// ===============================================

const addCoins = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!validateUserId(userId, res)) {
      return;
    }

    const { coins } = req.body || {};
    const numericCoins = Number(coins);

    if (!Number.isFinite(numericCoins) || numericCoins <= 0) {
      return res.status(400).json({
        success: false,
        message: "Coins must be a positive number.",
      });
    }

    await userWalletService.addCoins(userId, numericCoins);

    const updatedUser = await User.findById(userId).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.json({
      success: true,
      message: "Coins added successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Add Coins Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to add coins.",
    });
  }
};

// ===============================================
// Remove Coins
// ===============================================

const removeCoins = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!validateUserId(userId, res)) {
      return;
    }

    const { coins } = req.body || {};
    const numericCoins = Number(coins);

    if (!Number.isFinite(numericCoins) || numericCoins <= 0) {
      return res.status(400).json({
        success: false,
        message: "Coins must be a positive number.",
      });
    }

    await userWalletService.removeCoins(userId, numericCoins);

    const updatedUser = await User.findById(userId).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.json({
      success: true,
      message: "Coins removed successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Remove Coins Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to remove coins.",
    });
  }
};

// ===============================================
// Change User Role
// ===============================================

const changeRole = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!validateUserId(userId, res)) {
      return;
    }

    const { role } = req.body || {};

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role.",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.json({
      success: true,
      message: "Role updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Change Role Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update role.",
    });
  }
};

// ===============================================
// Export
// ===============================================

module.exports = {
  getAllUsers,
  getUserById,
  blockUser,
  unblockUser,
  deleteUser,
  addCoins,
  removeCoins,
  changeRole,
};