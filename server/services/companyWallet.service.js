// ===============================================
// FREEINCOM COMPANY WALLET SERVICE
// Production Version (Session Support)
// ===============================================

const CompanyWallet = require("../models/CompanyWallet");

// ===============================================
// Get Wallet
// ===============================================

const getWallet = async (session = null) => {

  let wallet = await CompanyWallet.findOne().session(session);

  if (!wallet) {

    const docs = await CompanyWallet.create(
      [{}],
      session ? { session } : {}
    );

    wallet = docs[0];

  }

  return wallet;

};

// ===============================================
// Add Company Coins
// ===============================================

const addCoins = async (
  coins,
  usd = 0,
  session = null
) => {

  const wallet = await getWallet(session);

  wallet.totalCoins += coins;
  wallet.totalUSD += usd;
  wallet.totalTransactions += 1;

  await wallet.save(session ? { session } : {});

  return wallet;

};

// ===============================================
// Give User Coins
// ===============================================

const giveUserCoins = async (
  coins,
  session = null
) => {

  const wallet = await getWallet(session);

  wallet.totalUserCoins += coins;

  await wallet.save(session ? { session } : {});

  return wallet;

};

// ===============================================
// Pay User USD
// ===============================================

const payUserUSD = async (
  usd,
  session = null
) => {

  const wallet = await getWallet(session);

  wallet.totalPaidUSD += usd;

  wallet.totalProfitUSD =
    wallet.totalUSD - wallet.totalPaidUSD;

  await wallet.save(session ? { session } : {});

  return wallet;

};

// ===============================================
// Complete Withdraw Payment
// ===============================================

const completeWithdraw = async (
  usd,
  session = null
) => {

  const wallet = await getWallet(session);

  wallet.totalPaidUSD += usd;

  wallet.totalProfitUSD =
    wallet.totalUSD - wallet.totalPaidUSD;

  await wallet.save(session ? { session } : {});

  return wallet;

};

// ===============================================
// Exports
// ===============================================

module.exports = {
  getWallet,
  addCoins,
  giveUserCoins,
  payUserUSD,
  completeWithdraw,
};