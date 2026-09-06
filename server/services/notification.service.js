// ===============================================
// FREEINCOM NOTIFICATION SERVICE
// Production Ready
// ===============================================

const Notification = require("../models/Notification");
const User = require("../models/User");

// ===============================================
// Create Notification
// ===============================================

const createNotification = async (
  data,
  session = null
) => {

  const docs = await Notification.create(
    [data],
    session ? { session } : {}
  );

  return docs[0];

};

// ===============================================
// Get User Notifications
// ===============================================

const getUserNotifications = async (
  userId
) => {

  return await Notification.find({

    user: userId,

  })
    .sort({
      createdAt: -1,
    });

};

// ===============================================
// Get Unread Count
// ===============================================

const getUnreadCount = async (
  userId
) => {

  return await Notification.countDocuments({

    user: userId,

    isRead: false,

  });

};

// ===============================================
// Read Notification
// ===============================================

const markAsRead = async (
  id,
  userId
) => {

  return await Notification.findOneAndUpdate(

    {
      _id: id,
      user: userId,
    },

    {
      isRead: true,
    },

    {
      new: true,
    }

  );

};

// ===============================================
// Read All Notifications
// ===============================================

const markAllAsRead = async (
  userId
) => {

  return await Notification.updateMany(

    {
      user: userId,
      isRead: false,
    },

    {
      isRead: true,
    }

  );

};

// ===============================================
// Delete Notification
// ===============================================

const deleteNotification = async (
  id,
  userId
) => {

  return await Notification.findOneAndDelete({

    _id: id,

    user: userId,

  });

};

// ===============================================
// Broadcast
// ===============================================

const broadcastNotification = async (

  title,

  message,

  type = "admin",

  session = null

) => {

  const users = await User.find({}, "_id");

  if (users.length === 0) {
    return [];
  }

  const docs = users.map((user) => ({

    user: user._id,

    title,

    message,

    type,

  }));

  return await Notification.insertMany(

    docs,

    session
      ? { session }
      : {}

  );

};

// ===============================================
// Exports
// ===============================================

module.exports = {

  createNotification,

  getUserNotifications,

  getUnreadCount,

  markAsRead,

  markAllAsRead,

  deleteNotification,

  broadcastNotification,

};