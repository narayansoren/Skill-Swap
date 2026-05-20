import SwapRequest from '../models/SwapRequest.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';
import {
  createSwapRequest,
  acceptRequest,
  rejectRequest,
  cancelRequest,
} from '../services/request.service.js';

const populateFields = [
  { path: 'senderId', select: 'name email avatar' },
  { path: 'receiverId', select: 'name email avatar' },
  { path: 'offeredSkillId', select: 'name' },
  { path: 'requestedSkillId', select: 'name' },
];

export const create = async (req, res, next) => {
  try {
    const request = await createSwapRequest({ ...req.body, senderId: req.user._id });
    const populated = await request.populate(populateFields);
    sendSuccess(res, 'Swap request sent', populated, null, 201);
  } catch (err) { next(err); }
};

export const getMine = async (req, res, next) => {
  try {
    const options = getPaginationOptions(req.query);
    const result = await SwapRequest.paginate(
      { $or: [{ senderId: req.user._id }, { receiverId: req.user._id }] },
      { ...options, populate: populateFields, sort: { createdAt: -1 } }
    );
    sendSuccess(res, 'Requests fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const getSent = async (req, res, next) => {
  try {
    const options = getPaginationOptions(req.query);
    const result = await SwapRequest.paginate(
      { senderId: req.user._id },
      { ...options, populate: populateFields, sort: { createdAt: -1 } }
    );
    sendSuccess(res, 'Sent requests fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const getReceived = async (req, res, next) => {
  try {
    const options = getPaginationOptions(req.query);
    const result = await SwapRequest.paginate(
      { receiverId: req.user._id },
      { ...options, populate: populateFields, sort: { createdAt: -1 } }
    );
    sendSuccess(res, 'Received requests fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const getById = async (req, res, next) => {
  try {
    const request = await SwapRequest.findById(req.params.id).populate(populateFields);
    if (!request) throw ApiError.notFound('Request not found');
    const isInvolved =
      request.senderId._id.toString() === req.user._id.toString() ||
      request.receiverId._id.toString() === req.user._id.toString();
    if (!isInvolved && req.user.role !== 'admin') throw ApiError.forbidden('Access denied');
    sendSuccess(res, 'Request fetched', request);
  } catch (err) { next(err); }
};

export const accept = async (req, res, next) => {
  try {
    const result = await acceptRequest(req.params.id, req.user._id);
    sendSuccess(res, 'Request accepted', result);
  } catch (err) { next(err); }
};

export const reject = async (req, res, next) => {
  try {
    const request = await rejectRequest(req.params.id, req.user._id);
    sendSuccess(res, 'Request rejected', request);
  } catch (err) { next(err); }
};

export const cancel = async (req, res, next) => {
  try {
    const request = await cancelRequest(req.params.id, req.user._id);
    sendSuccess(res, 'Request cancelled', request);
  } catch (err) { next(err); }
};

export const complete = async (req, res, next) => {
  try {
    // handled via session completion
    sendSuccess(res, 'Use session complete endpoint instead');
  } catch (err) { next(err); }
};
