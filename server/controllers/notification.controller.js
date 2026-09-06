// ===============================================
// FREEINCOM NOTIFICATION CONTROLLER
// ===============================================

const notificationService = require("../services/notification.service");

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

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};

// ===============================================
// Read One Notification
// ===============================================

const readNotification = async (req, res) => {

  try {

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

    return res.status(500).json({

      success: false,

      message: error.message,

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

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};

// ===============================================
// Delete Notification
// ===============================================

const deleteNotification = async (req, res) => {

  try {

    await notificationService.deleteNotification(

      req.params.id,

      req.user._id

    );

    return res.json({

      success: true,

      message: "Notification deleted.",

    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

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

  getNotifications,

  readNotification,

  readAllNotifications,

  deleteNotification,

  sendAnnouncement,

};