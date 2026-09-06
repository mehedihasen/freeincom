// ===============================================
// FREEINCOM TRANSACTION SERVICE
// Production Version (Session Support)
// ===============================================

const Transaction = require("../models/Transaction");

// ===============================================
// Create Transaction
// ===============================================

const createTransaction = async (data, session = null) => {

  const docs = await Transaction.create(
    [data],
    session ? { session } : {}
  );

  return docs[0];

};

// ===============================================
// Find By Callback ID
// ===============================================

const findByCallbackId = async (callbackId) => {

  return await Transaction.findOne({
    callbackId,
  });

};

// ===============================================
// User Transactions
// ===============================================

const getUserTransactions = async (userId) => {

  return await Transaction.find({
    user: userId,
  }).sort({
    createdAt: -1,
  });

};

// ===============================================
// Update Status
// ===============================================

const updateStatus = async (
  id,
  status,
  session = null
) => {

  return await Transaction.findByIdAndUpdate(
    id,
    { status },
    {
      new: true,
      ...(session && { session }),
    }
  );

};

module.exports = {
  createTransaction,
  findByCallbackId,
  getUserTransactions,
  updateStatus,
};