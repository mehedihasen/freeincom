// ===============================================
// FREEINCOM ADMIN LOG SERVICE
// Production Ready
// ===============================================

const AdminLog = require("../models/AdminLog");

// ===============================================
// Create Admin Log
// ===============================================

const createLog = async (
  data,
  session = null
) => {

  const docs = await AdminLog.create(
    [data],
    session ? { session } : {}
  );

  return docs[0];

};

// ===============================================
// Get All Logs
// ===============================================

const getLogs = async () => {

  return await AdminLog.find()
    .populate("admin", "name email")
    .populate("targetUser", "name email")
    .sort({
      createdAt: -1,
    });

};

// ===============================================
// Get Logs By Admin
// ===============================================

const getLogsByAdmin = async (
  adminId
) => {

  return await AdminLog.find({
    admin: adminId,
  })
    .populate("targetUser", "name email")
    .sort({
      createdAt: -1,
    });

};

// ===============================================
// Get Logs By User
// ===============================================

const getLogsByUser = async (
  userId
) => {

  return await AdminLog.find({
    targetUser: userId,
  })
    .populate("admin", "name email")
    .sort({
      createdAt: -1,
    });

};

// ===============================================
// Export
// ===============================================

module.exports = {

  createLog,

  getLogs,

  getLogsByAdmin,

  getLogsByUser,

};