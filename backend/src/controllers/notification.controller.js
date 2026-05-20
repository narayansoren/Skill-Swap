import Notification from '../models/Notification.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';

export const getNotifications = async (req, res, next) => {
  try {
    const options = getPaginationOptions(req.query);
    const result = await Notification.paginate(
      { userId: req.user._id },
      { ...options, sort: { createdAt: -1 } }
    );
    const unreadCount = await Notification.countDocuments({
      userId: req.user._id,
      isRead: false,
    });
    sendSuccess(res, 'Notifications fetched', result.docs, {
      ...buildPaginationMeta(result),
      unreadCount,
    });
  } catch (err) { next(err); }
};

export const markRead = async (req, res, next) => {
  try {
    const n = await Notification.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { isRead: true },
      { new: true }
    );
    if (!n) throw ApiError.notFound('Notification not found');
    sendSuccess(res, 'Notification marked as read', n);
  } catch (err) { next(err); }
};

export const markAllRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ userId: req.user._id, isRead: false }, { isRead: true });
    sendSuccess(res, 'All notifications marked as read');
  } catch (err) { next(err); }
};

export const deleteNotification = async (req, res, next) => {
  try {
    const n = await Notification.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!n) throw ApiError.notFound('Notification not found');
    sendSuccess(res, 'Notification deleted');
  } catch (err) { next(err); }
};
