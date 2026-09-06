// ===============================================
// FREEINCOM ADMIN USER CONTROLLER
// Production Ready
// ===============================================

const User = require("../models/User");
const userWalletService = require("../services/userWallet.service");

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
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Get User By ID
// ===============================================

const getUserById = async (req, res) => {
  try {

    const user = await User.findById(req.params.id)
      .select("-password");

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
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Block User
// ===============================================

const blockUser = async (req, res) => {
  try {

    await User.findByIdAndUpdate(
      req.params.id,
      { status: "blocked" }
    );

    const updatedUser = await User.findById(req.params.id)
      .select("-password");

    return res.json({
      success: true,
      message: "User blocked successfully.",
      user: updatedUser,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Unblock User
// ===============================================

const unblockUser = async (req, res) => {
  try {

    await User.findByIdAndUpdate(
      req.params.id,
      { status: "active" }
    );

    const updatedUser = await User.findById(req.params.id)
      .select("-password");

    return res.json({
      success: true,
      message: "User unblocked successfully.",
      user: updatedUser,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Delete User
// ===============================================

const deleteUser = async (req, res) => {
  try {

    const user = await User.findById(req.params.id);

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
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Add Coins
// ===============================================

const addCoins = async (req, res) => {
  try {

    const { coins } = req.body;

    await userWalletService.addCoins(
      req.params.id,
      Number(coins)
    );

    const updatedUser = await User.findById(req.params.id)
      .select("-password");

    return res.json({
      success: true,
      message: "Coins added successfully.",
      user: updatedUser,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Remove Coins
// ===============================================

const removeCoins = async (req, res) => {
  try {

    const { coins } = req.body;

    await userWalletService.removeCoins(
      req.params.id,
      Number(coins)
    );

    const updatedUser = await User.findById(req.params.id)
      .select("-password");

    return res.json({
      success: true,
      message: "Coins removed successfully.",
      user: updatedUser,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Change User Role
// ===============================================

const changeRole = async (req, res) => {
  try {

    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role.",
      });
    }

    await User.findByIdAndUpdate(
      req.params.id,
      { role }
    );

    const updatedUser = await User.findById(req.params.id)
      .select("-password");

    return res.json({
      success: true,
      message: "Role updated successfully.",
      user: updatedUser,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Exports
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