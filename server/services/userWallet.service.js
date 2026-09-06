// ===============================================
// FREEINCOM USER WALLET SERVICE
// Production Version (Session Support)
// ===============================================

const User = require("../models/User");

// ===============================================
// Get User Wallet
// ===============================================

const getWallet = async (userId, session = null) => {

  return await User.findById(userId)
    .select("-password")
    .session(session);

};

// ===============================================
// Add Coins
// ===============================================

const addCoins = async (
  userId,
  coins,
  session = null
) => {

  const user = await User.findById(userId).session(session);

  if (!user) {
    throw new Error("User not found.");
  }

  user.coinBalance += coins;
  user.totalEarnedCoins += coins;

  await user.save(
    session ? { session } : {}
  );

  return user;

};

// ===============================================
// Remove Coins
// ===============================================

const removeCoins = async (
  userId,
  coins,
  session = null
) => {

  const user = await User.findById(userId).session(session);

  if (!user) {
    throw new Error("User not found.");
  }

  if (user.coinBalance < coins) {
    throw new Error("Insufficient coins.");
  }

  user.coinBalance -= coins;

  await user.save(
    session ? { session } : {}
  );

  return user;

};

// ===============================================
// Lock Coins
// ===============================================

const lockCoins = async (
  userId,
  coins,
  session = null
) => {

  const user = await User.findById(userId).session(session);

  if (!user) {
    throw new Error("User not found.");
  }

  if (user.coinBalance < coins) {
    throw new Error("Insufficient coins.");
  }

  user.coinBalance -= coins;
  user.lockedCoins += coins;

  await user.save(
    session ? { session } : {}
  );

  return user;

};

// ===============================================
// Unlock Coins
// ===============================================

const unlockCoins = async (
  userId,
  coins,
  session = null
) => {

  const user = await User.findById(userId).session(session);

  if (!user) {
    throw new Error("User not found.");
  }

  if (user.lockedCoins < coins) {
    throw new Error("Locked coins are insufficient.");
  }

  user.lockedCoins -= coins;
  user.coinBalance += coins;

  await user.save(
    session ? { session } : {}
  );

  return user;

};

// ===============================================
// Complete Withdraw
// ===============================================

const completeWithdraw = async (
  userId,
  coins,
  usd,
  session = null
) => {

  const user = await User.findById(userId).session(session);

  if (!user) {
    throw new Error("User not found.");
  }

  if (user.lockedCoins < coins) {
    throw new Error("Locked coins are insufficient.");
  }

  user.lockedCoins -= coins;
  user.paidUSD += usd;
  user.totalWithdrawUSD += usd;

  await user.save(
    session ? { session } : {}
  );

  return user;

};

// ===============================================
// Coins To USD
// ===============================================

const coinsToUSD = (coins) => {
  return Number((coins / 1000).toFixed(2));
};

// ===============================================
// Exports
// ===============================================

module.exports = {
  getWallet,
  addCoins,
  removeCoins,
  lockCoins,
  unlockCoins,
  completeWithdraw,
  coinsToUSD,
};