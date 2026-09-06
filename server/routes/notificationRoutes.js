// ===============================================
// FREEINCOM NOTIFICATION ROUTES
// ===============================================

const express = require("express");
const router = express.Router();

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  adminOnly,
} = require("../middleware/adminMiddleware");

const {

  getNotifications,

  readNotification,

  readAllNotifications,

  deleteNotification,

  sendAnnouncement,

} = require("../controllers/notification.controller");

// ===============================================
// User Notifications
// ===============================================

// Get My Notifications
router.get(
  "/notifications",
  protect,
  getNotifications
);

// Read One
router.patch(
  "/notifications/:id/read",
  protect,
  readNotification
);

// Read All
router.patch(
  "/notifications/read-all",
  protect,
  readAllNotifications
);

// Delete
router.delete(
  "/notifications/:id",
  protect,
  deleteNotification
);

// ===============================================
// Admin Broadcast
// ===============================================

router.post(
  "/admin/announcement",
  protect,
  adminOnly,
  sendAnnouncement
);

module.exports = router;