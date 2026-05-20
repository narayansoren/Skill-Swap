import Session from '../models/Session.js';
import SwapRequest from '../models/SwapRequest.js';
import { ApiError } from '../utils/apiError.js';
import { createNotification } from './notification.service.js';
import { SESSION_STATUS, REQUEST_STATUS, NOTIFICATION_TYPES } from '../utils/constants.js';

export const completeSession = async (sessionId, userId) => {
  const session = await Session.findById(sessionId);
  if (!session) throw ApiError.notFound('Session not found');

  const isParticipant =
    session.userAId.toString() === userId.toString() ||
    session.userBId.toString() === userId.toString();
  if (!isParticipant) throw ApiError.forbidden('You are not part of this session');

  if (session.status !== SESSION_STATUS.UPCOMING)
    throw ApiError.badRequest('Session is already completed or cancelled');

  session.status = SESSION_STATUS.COMPLETED;
  session.completedAt = new Date();
  await session.save();

  // Mark the swap request as completed
  await SwapRequest.findByIdAndUpdate(session.requestId, {
    status: REQUEST_STATUS.COMPLETED,
  });

  // Notify both users to leave reviews
  const otherUserId =
    session.userAId.toString() === userId.toString()
      ? session.userBId
      : session.userAId;

  await createNotification({
    userId: otherUserId,
    type: NOTIFICATION_TYPES.SESSION,
    title: 'Session Completed!',
    message: 'Your session is complete. Leave a review to help others!',
    refId: session._id,
    refModel: 'Session',
  });

  return session;
};
