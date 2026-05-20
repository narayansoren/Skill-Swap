import Session from '../models/Session.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';
import { completeSession } from '../services/session.service.js';

const populateFields = [
  { path: 'requestId', select: 'offeredSkillId requestedSkillId message' },
  { path: 'userAId', select: 'name email avatar' },
  { path: 'userBId', select: 'name email avatar' },
];

export const getMySessions = async (req, res, next) => {
  try {
    const options = getPaginationOptions(req.query);
    const result = await Session.paginate(
      { $or: [{ userAId: req.user._id }, { userBId: req.user._id }] },
      { ...options, populate: populateFields, sort: { createdAt: -1 } }
    );
    sendSuccess(res, 'Sessions fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const getSessionById = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id).populate(populateFields);
    if (!session) throw ApiError.notFound('Session not found');
    const isParticipant =
      session.userAId._id.toString() === req.user._id.toString() ||
      session.userBId._id.toString() === req.user._id.toString();
    if (!isParticipant && req.user.role !== 'admin') throw ApiError.forbidden('Access denied');
    sendSuccess(res, 'Session fetched', session);
  } catch (err) { next(err); }
};

export const updateSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) throw ApiError.notFound('Session not found');
    const isParticipant =
      session.userAId.toString() === req.user._id.toString() ||
      session.userBId.toString() === req.user._id.toString();
    if (!isParticipant) throw ApiError.forbidden('Access denied');
    if (session.status !== 'upcoming') throw ApiError.badRequest('Cannot update a completed or cancelled session');

    Object.assign(session, req.body);
    await session.save();
    sendSuccess(res, 'Session updated', session);
  } catch (err) { next(err); }
};

export const markComplete = async (req, res, next) => {
  try {
    const session = await completeSession(req.params.id, req.user._id);
    sendSuccess(res, 'Session marked as complete', session);
  } catch (err) { next(err); }
};

export const deleteSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) throw ApiError.notFound('Session not found');
    const isParticipant =
      session.userAId.toString() === req.user._id.toString() ||
      session.userBId.toString() === req.user._id.toString();
    if (!isParticipant && req.user.role !== 'admin') throw ApiError.forbidden('Access denied');
    await session.deleteOne();
    sendSuccess(res, 'Session deleted');
  } catch (err) { next(err); }
};
