// ===============================================
// FREEINCOM ADMIN WITHDRAW CONTROLLER
// Production Ready
// ===============================================

const withdrawService = require("../services/withdraw.service");
const userWalletService = require("../services/userWallet.service");
const companyWalletService = require("../services/companyWallet.service");
const notificationService = require("../services/notification.service");
const adminLogService = require("../services/adminLog.service");

const {
  startMongoSession,
  commitSession,
  abortSession,
} = require("../utils/mongoSession");

// ===============================================
// Get Pending Withdraws
// ===============================================

const getPendingWithdraws = async (req, res) => {
  try {
    const withdraws =
      await withdrawService.getPendingWithdraws();

    return res.status(200).json({
      success: true,
      total: withdraws.length,
      withdraws,
    });
  } catch (error) {
    console.error(
      "Get Pending Withdraws Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Approve Withdraw
// ===============================================

const approveWithdraw = async (req, res) => {
  const session = await startMongoSession();

  try {
    const { id } = req.params;

    const withdraw =
      await withdrawService.findById(
        id,
        session
      );

    if (!withdraw) {
      throw new Error("Withdraw not found.");
    }

    if (withdraw.status !== "pending") {
      throw new Error(
        "Withdraw already processed."
      );
    }

    const updated =
      await withdrawService.updateStatus(
        id,
        "approved",
        "",
        session
      );

    await notificationService.createNotification(
      {
        user: withdraw.user,
        title: "Withdraw Approved",
        message:
          "Your withdraw request has been approved.",
        type: "withdraw",
      },
      session
    );

    await adminLogService.createLog(
      {
        admin: req.user._id,
        action: "APPROVE_WITHDRAW",
        targetUser: withdraw.user,
        description: `Approved withdraw ${withdraw._id}`,
      },
      session
    );

    await commitSession(session);

    return res.status(200).json({
      success: true,
      message: "Withdraw approved successfully.",
      withdraw: updated,
    });
  } catch (error) {
    await abortSession(session);

    console.error(
      "Approve Withdraw Error:",
      error.message
    );

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Reject Withdraw
// ===============================================

const rejectWithdraw = async (req, res) => {
  const session = await startMongoSession();

  try {
    const { id } = req.params;

    // Safe body handling
    const {
      adminNote = "",
    } = req.body || {};

    const withdraw =
      await withdrawService.findById(
        id,
        session
      );

    if (!withdraw) {
      throw new Error("Withdraw not found.");
    }

    if (withdraw.status !== "pending") {
      throw new Error(
        "Only pending withdraws can be rejected."
      );
    }

    // ===========================================
    // Unlock User Coins
    // ===========================================

    await userWalletService.unlockCoins(
      withdraw.user,
      withdraw.coins,
      session
    );

    // ===========================================
    // Update Withdraw Status
    // ===========================================

    const updated =
      await withdrawService.updateStatus(
        id,
        "rejected",
        adminNote,
        session
      );

    // ===========================================
    // User Notification
    // ===========================================

    await notificationService.createNotification(
      {
        user: withdraw.user,
        title: "Withdraw Rejected",
        message:
          adminNote ||
          "Your withdraw request has been rejected.",
        type: "withdraw",
      },
      session
    );

    // ===========================================
    // Admin Audit Log
    // ===========================================

    await adminLogService.createLog(
      {
        admin: req.user._id,
        action: "REJECT_WITHDRAW",
        targetUser: withdraw.user,
        description: `Rejected withdraw ${withdraw._id}`,
      },
      session
    );

    // ===========================================
    // Commit Transaction
    // ===========================================

    await commitSession(session);

    return res.status(200).json({
      success: true,
      message: "Withdraw rejected successfully.",
      withdraw: updated,
    });
  } catch (error) {
    await abortSession(session);

    console.error(
      "Reject Withdraw Error:",
      error.message
    );

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Pay Withdraw
// ===============================================

const payWithdraw = async (req, res) => {
  const session = await startMongoSession();

  try {
    const { id } = req.params;

    const withdraw =
      await withdrawService.findById(
        id,
        session
      );

    if (!withdraw) {
      throw new Error("Withdraw not found.");
    }

    if (withdraw.status !== "approved") {
      throw new Error(
        "Withdraw must be approved first."
      );
    }

    // ===========================================
    // Complete User Withdraw
    // ===========================================

    await userWalletService.completeWithdraw(
      withdraw.user,
      withdraw.coins,
      withdraw.usd,
      session
    );

    // ===========================================
    // Complete Company Withdraw
    // ===========================================

    await companyWalletService.completeWithdraw(
      withdraw.usd,
      session
    );

    // ===========================================
    // Update Withdraw Status
    // ===========================================

    const updated =
      await withdrawService.updateStatus(
        id,
        "paid",
        "",
        session
      );

    // ===========================================
    // User Notification
    // ===========================================

    await notificationService.createNotification(
      {
        user: withdraw.user,
        title: "Withdraw Paid",
        message:
          "Your payment has been sent successfully.",
        type: "withdraw",
      },
      session
    );

    // ===========================================
    // Admin Audit Log
    // ===========================================

    await adminLogService.createLog(
      {
        admin: req.user._id,
        action: "PAY_WITHDRAW",
        targetUser: withdraw.user,
        description: `Paid withdraw ${withdraw._id}`,
      },
      session
    );

    // ===========================================
    // Commit Transaction
    // ===========================================

    await commitSession(session);

    return res.status(200).json({
      success: true,
      message: "Withdraw paid successfully.",
      withdraw: updated,
    });
  } catch (error) {
    await abortSession(session);

    console.error(
      "Pay Withdraw Error:",
      error.message
    );

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================================
// Exports
// ===============================================

module.exports = {
  getPendingWithdraws,
  approveWithdraw,
  rejectWithdraw,
  payWithdraw,
};