import User from '../models/User.js';
import SwapRequest from '../models/SwapRequest.js';
import Category from '../models/Category.js';
import Report from '../models/Report.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getAdminAnalytics } from '../services/analytics.service.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';

export const getAnalytics = async (req, res, next) => {
  try {
    const data = await getAdminAnalytics();
    sendSuccess(res, 'Analytics fetched', data);
  } catch (err) { next(err); }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const { search, isBlocked } = req.query;
    const options = getPaginationOptions(req.query);
    const filter = { role: { $ne: 'admin' } };
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
    if (isBlocked !== undefined) filter.isBlocked = isBlocked === 'true';

    const result = await User.paginate(filter, {
      ...options,
      select: '-password',
      sort: { createdAt: -1 },
    });
    sendSuccess(res, 'Users fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const blockUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: true },
      { new: true, select: '-password' }
    );
    if (!user) throw ApiError.notFound('User not found');
    sendSuccess(res, 'User blocked', user);
  } catch (err) { next(err); }
};

export const unblockUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: false },
      { new: true, select: '-password' }
    );
    if (!user) throw ApiError.notFound('User not found');
    sendSuccess(res, 'User unblocked', user);
  } catch (err) { next(err); }
};

export const getAllRequests = async (req, res, next) => {
  try {
    const { status } = req.query;
    const options = getPaginationOptions(req.query);
    const filter = {};
    if (status) filter.status = status;

    const result = await SwapRequest.paginate(filter, {
      ...options,
      populate: [
        { path: 'senderId', select: 'name email' },
        { path: 'receiverId', select: 'name email' },
        { path: 'offeredSkillId', select: 'name' },
        { path: 'requestedSkillId', select: 'name' },
      ],
      sort: { createdAt: -1 },
    });
    sendSuccess(res, 'Requests fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const getAdminReports = async (req, res, next) => {
  try {
    const { status } = req.query;
    const options = getPaginationOptions(req.query);
    const filter = {};
    if (status) filter.status = status;

    const result = await Report.paginate(filter, {
      ...options,
      populate: [
        { path: 'reportedBy', select: 'name email' },
        { path: 'reportedUser', select: 'name email avatar isBlocked' },
      ],
      sort: { createdAt: -1 },
    });
    sendSuccess(res, 'Reports fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const resolveReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status: 'resolved', adminNote: req.body.adminNote || '' },
      { new: true }
    );
    if (!report) throw ApiError.notFound('Report not found');
    sendSuccess(res, 'Report resolved', report);
  } catch (err) { next(err); }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    sendSuccess(res, 'Categories fetched', categories);
  } catch (err) { next(err); }
};

export const createCategory = async (req, res, next) => {
  try {
    const category = await Category.create(req.body);
    sendSuccess(res, 'Category created', category, null, 201);
  } catch (err) { next(err); }
};

export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!category) throw ApiError.notFound('Category not found');
    sendSuccess(res, 'Category updated', category);
  } catch (err) { next(err); }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) throw ApiError.notFound('Category not found');
    sendSuccess(res, 'Category deleted');
  } catch (err) { next(err); }
};
