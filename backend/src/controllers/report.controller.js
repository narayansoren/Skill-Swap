import Report from '../models/Report.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';

export const createReport = async (req, res, next) => {
  try {
    const { reportedUser, reportType, description } = req.body;
    if (reportedUser === req.user._id.toString())
      throw ApiError.badRequest('Cannot report yourself');
    const report = await Report.create({
      reportedBy: req.user._id,
      reportedUser,
      reportType,
      description,
    });
    sendSuccess(res, 'Report submitted', report, null, 201);
  } catch (err) { next(err); }
};

export const getMyReports = async (req, res, next) => {
  try {
    const reports = await Report.find({ reportedBy: req.user._id })
      .populate('reportedUser', 'name email avatar')
      .sort({ createdAt: -1 });
    sendSuccess(res, 'Reports fetched', reports);
  } catch (err) { next(err); }
};

export const getAllReports = async (req, res, next) => {
  try {
    const options = getPaginationOptions(req.query);
    const result = await Report.paginate({}, {
      ...options,
      populate: [
        { path: 'reportedBy', select: 'name email' },
        { path: 'reportedUser', select: 'name email' },
      ],
      sort: { createdAt: -1 },
    });
    sendSuccess(res, 'Reports fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const updateReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!report) throw ApiError.notFound('Report not found');
    sendSuccess(res, 'Report updated', report);
  } catch (err) { next(err); }
};

export const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);
    if (!report) throw ApiError.notFound('Report not found');
    sendSuccess(res, 'Report deleted');
  } catch (err) { next(err); }
};
