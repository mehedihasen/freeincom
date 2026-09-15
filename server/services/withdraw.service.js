// ===============================================
// FREEINCOM WITHDRAW SERVICE
// Production Ready Business Logic
// ===============================================

const Withdraw = require("../models/Withdraw");

// ===============================================
// Create Withdraw Request
// ===============================================

const createWithdraw = async (
  data,
  session = null
) => {
  const docs = await Withdraw.create(
    [data],
    session ? { session } : {}
  );

  return docs[0];
};

// ===============================================
// Get User Withdraw History
// ===============================================

const getUserWithdraws = async (
  userId
) => {
  return await Withdraw.find({
    user: userId,
  }).sort({
    createdAt: -1,
  });
};

// ===============================================
// Find Pending Withdraw By User
// ===============================================

const findPendingByUser = async (
  userId
) => {
  return await Withdraw.findOne({
    user: userId,
    status: "pending",
  });
};

// ===============================================
// Get Pending Withdraws
// ===============================================

const getPendingWithdraws = async () => {
  return await Withdraw.find({
    status: "pending",
  })
    .populate(
      "user",
      "name email"
    )
    .sort({
      createdAt: -1,
    });
};

// ===============================================
// Find Withdraw By ID
// Supports MongoDB Session
// ===============================================

const findById = async (
  id,
  session = null
) => {
  const query = Withdraw.findById(id);

  if (session) {
    query.session(session);
  }

  return await query;
};

// ===============================================
// Update Withdraw Status
// ===============================================

const updateStatus = async (
  id,
  status,
  adminNote = "",
  session = null
) => {
  return await Withdraw.findByIdAndUpdate(
    id,
    {
      status,
      adminNote,
      paidAt:
        status === "paid"
          ? new Date()
          : null,
    },
    {
      new: true,
      session,
    }
  );
};

// ===============================================
// Exports
// ===============================================

module.exports = {
  createWithdraw,
  getUserWithdraws,
  findPendingByUser,
  getPendingWithdraws,
  findById,
  updateStatus,
};