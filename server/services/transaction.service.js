// =====================================
// FREEINCOM TRANSACTION SERVICE
// =====================================

const Transaction = require("../models/Transaction");

// -------------------------------------
// Create Transaction
// -------------------------------------

const createTransaction = async (data, session = null) => {
  const docs = await Transaction.create(
    [data],
    session ? { session } : {}
  );

  return docs[0];
};

// -------------------------------------
// Find Transaction By Callback ID
// -------------------------------------

const findByCallbackId = async (
  callbackId,
  session = null
) => {
  return await Transaction.findOne({
    callbackId,
  }).session(session);
};

// -------------------------------------
// Get User Transactions
// -------------------------------------

const getUserTransactions = async (userId) => {
  return await Transaction.find({
    user: userId,
  }).sort({
    createdAt: -1,
  });
};

// -------------------------------------
// Update Transaction Status
// -------------------------------------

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