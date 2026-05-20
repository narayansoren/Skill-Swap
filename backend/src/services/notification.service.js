import Notification from '../models/Notification.js';

// Global socket.io instance (set in server.js)
let _io = null;
export const setIO = (io) => { _io = io; };

/**
 * Create a notification and optionally emit via Socket.io
 */
export const createNotification = async ({ userId, type, title, message, refId = null, refModel = null }) => {
  const notification = await Notification.create({
    userId,
    type,
    title,
    message,
    refId,
    refModel,
  });

  // Emit real-time event if socket is available
  if (_io) {
    _io.to(userId.toString()).emit('notification', {
      _id: notification._id,
      type,
      title,
      message,
      isRead: false,
      createdAt: notification.createdAt,
    });
  }

  return notification;
};
