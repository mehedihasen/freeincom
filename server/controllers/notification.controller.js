// ===============================================
// FREEINCOM NOTIFICATION CONTROLLER
// ===============================================

const mongoose = require("mongoose");
const notificationService = require("../services/notification.service");

// ===============================================
// ObjectId Validation Helper
// ===============================================

const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// ===============================================
// Get My Notifications
// ===============================================

const getNotifications = async (req, res) => {
  try {
    const notifications =
      await notificationService.getUserNotifications(
        req.user._id
      );

    const unread =
      await notificationService.getUnreadCount(
        req.user._id
      );

    return res.json({
      success: true,
      unread,
      total: notifications.length,
      notifications,
    });

  } catch (error) {
    console.error("Get Notifications Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get notifications.",
    });
  }
};

// ===============================================
// Read One Notification
// ===============================================

const readNotification = async (req, res) => {
  try {

    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid notification ID.",
      });
    }

    const notification =
      await notificationService.markAsRead(
        req.params.id,
        req.user._id
      );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found.",
      });
    }

    return res.json({
      success: true,
      notification,
    });

  } catch (error) {
    console.error("Read Notification Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to read notification.",
    });
  }
};

// ===============================================
// Read All Notifications
// ===============================================

const readAllNotifications = async (req, res) => {
  try {
    await notificationService.markAllAsRead(
      req.user._id
    );

    return res.json({
      success: true,
      message: "All notifications marked as read.",
    });

  } catch (error) {
    console.error("Read All Notifications Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to mark notifications as read.",
    });
  }
};

// ===============================================
// Delete Notification
// ===============================================

const deleteNotification = async (req, res) => {
  try {

    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid notification ID.",
      });
    }

    const notification =
      await notificationService.deleteNotification(
        req.params.id,
        req.user._id
      );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found.",
      });
    }

    return res.json({
      success: true,
      message: "Notification deleted.",
    });

  } catch (error) {
    console.error("Delete Notification Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete notification.",
    });
  }
};

// ===============================================
// Admin Announcement
// ===============================================

const sendAnnouncement = async (req, res) => {
  try {

    const {
      title,
      message,
    } = req.body;

    if (!title || !message) {
      return res.status(400).json({
        success: false,
        message: "Title and message are required.",
      });
    }

    await notificationService.broadcastNotification(
      title,
      message,
      "admin"
    );

    return res.json({
      success: true,
      message: "Announcement sent successfully.",
    });

  } catch (error) {
    console.error("Send Announcement Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to send announcement.",
    });
  }
};

// ===============================================
// Exports
// ===============================================

module.exports = {
  getNotifications,
  readNotification,
  readAllNotifications,
  deleteNotification,
  sendAnnouncement,
};
