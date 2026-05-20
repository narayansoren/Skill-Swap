import SwapRequest from '../models/SwapRequest.js';
import Session from '../models/Session.js';
import { ApiError } from '../utils/apiError.js';
import { createNotification } from './notification.service.js';
import { REQUEST_STATUS, NOTIFICATION_TYPES } from '../utils/constants.js';

export const createSwapRequest = async ({ senderId, receiverId, offeredSkillId, requestedSkillId, message }) => {
  // Prevent self-request
  if (senderId.toString() === receiverId.toString()) {
    throw ApiError.badRequest('You cannot send a swap request to yourself');
  }

  // Prevent duplicate pending request
  const existing = await SwapRequest.findOne({
    senderId,
    receiverId,
    status: REQUEST_STATUS.PENDING,
  });
  if (existing) throw ApiError.conflict('A pending request already exists with this user');

  const request = await SwapRequest.create({
    senderId,
    receiverId,
    offeredSkillId,
    requestedSkillId,
    message,
  });

  // Notify receiver
  await createNotification({
    userId: receiverId,
    type: NOTIFICATION_TYPES.REQUEST,
    title: 'New Skill Swap Request',
    message: 'Someone wants to swap skills with you!',
    refId: request._id,
    refModel: 'SwapRequest',
  });

  return request;
};

export const acceptRequest = async (requestId, userId) => {
  const request = await SwapRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Request not found');
  if (request.receiverId.toString() !== userId.toString())
    throw ApiError.forbidden('Not authorized to accept this request');
  if (request.status !== REQUEST_STATUS.PENDING)
    throw ApiError.badRequest(`Cannot accept a request with status: ${request.status}`);

  request.status = REQUEST_STATUS.ACCEPTED;
  await request.save();

  // Create session
  const session = await Session.create({
    requestId: request._id,
    userAId: request.senderId,
    userBId: request.receiverId,
  });

  // Notify sender
  await createNotification({
    userId: request.senderId,
    type: NOTIFICATION_TYPES.ACCEPT,
    title: 'Swap Request Accepted!',
    message: 'Your skill swap request has been accepted. Schedule a session!',
    refId: session._id,
    refModel: 'Session',
  });

  return { request, session };
};

export const rejectRequest = async (requestId, userId) => {
  const request = await SwapRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Request not found');
  if (request.receiverId.toString() !== userId.toString())
    throw ApiError.forbidden('Not authorized to reject this request');
  if (request.status !== REQUEST_STATUS.PENDING)
    throw ApiError.badRequest(`Cannot reject a request with status: ${request.status}`);

  request.status = REQUEST_STATUS.REJECTED;
  await request.save();

  await createNotification({
    userId: request.senderId,
    type: NOTIFICATION_TYPES.REJECT,
    title: 'Swap Request Declined',
    message: 'Your swap request was declined. Try connecting with others!',
    refId: request._id,
    refModel: 'SwapRequest',
  });

  return request;
};

export const cancelRequest = async (requestId, userId) => {
  const request = await SwapRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Request not found');
  if (request.senderId.toString() !== userId.toString())
    throw ApiError.forbidden('Only the sender can cancel a request');
  if (request.status !== REQUEST_STATUS.PENDING)
    throw ApiError.badRequest(`Cannot cancel a request with status: ${request.status}`);

  request.status = REQUEST_STATUS.CANCELLED;
  await request.save();
  return request;
};
