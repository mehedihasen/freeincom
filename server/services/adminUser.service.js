// ===============================================
// FREEINCOM ADMIN USER SERVICE
// Production Ready Business Logic
// ===============================================

const User = require("../models/User");

// ===============================================
// Get All Users
// ===============================================

const getAllUsers = async () => {

  return await User.find({})
    .select("-password")
    .sort({
      createdAt: -1,
    });

};

// ===============================================
// Get Single User
// ===============================================

const getUserById = async (id) => {

  return await User.findById(id)
    .select("-password");

};

// ===============================================
// Block User
// ===============================================

const blockUser = async (id) => {

  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found.");
  }

  user.status = "blocked";

  await user.save();

  return user;

};

// ===============================================
// Unblock User
// ===============================================

const unblockUser = async (id) => {

  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found.");
  }

  user.status = "active";

  await user.save();

  return user;

};

// ===============================================
// Delete User
// ===============================================

const deleteUser = async (id) => {

  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found.");
  }

  await user.deleteOne();

  return true;

};

// ===============================================
// Add Coins
// ===============================================

const addCoins = async (id, coins) => {

  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found.");
  }

  const amount = Number(coins);

  if (!amount || amount <= 0) {
    throw new Error("Invalid coin amount.");
  }

  user.coinBalance += amount;
  user.totalEarnedCoins += amount;

  await user.save();

  return user;

};

// ===============================================
// Remove Coins
// ===============================================

const removeCoins = async (id, coins) => {

  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found.");
  }

  const amount = Number(coins);

  if (!amount || amount <= 0) {
    throw new Error("Invalid coin amount.");
  }

  if (user.coinBalance < amount) {
    throw new Error("Insufficient balance.");
  }

  user.coinBalance -= amount;

  await user.save();

  return user;

};


// ===============================================
// Change User Role
// ===============================================

const changeRole = async (id, role) => {

  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found.");
  }

  if (!["user", "admin"].includes(role)) {
    throw new Error("Invalid role.");
  }

  user.role = role;

  await user.save();

  return user;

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
  getAllUsers,
  getUserById,
  blockUser,
  unblockUser,
  deleteUser,
  addCoins,
  removeCoins,
  changeRole,

};